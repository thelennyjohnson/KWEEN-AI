import express from 'express';
import dotenv from 'dotenv';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createSign } from 'node:crypto';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_PATH = path.join(__dirname, 'data', 'mock-db.json');
const PORT = Number(process.env.PORT || 8787);

function getVertexConfig() {
  return {
    project: process.env.VERTEX_PROJECT_ID || process.env.GOOGLE_CLOUD_PROJECT || process.env.GCLOUD_PROJECT || '',
    location: process.env.VERTEX_LOCATION || 'us-central1',
    model: process.env.VERTEX_TRY_ON_MODEL || 'virtual-try-on-001',
    storageUri: process.env.VERTEX_STORAGE_URI || '',
  };
}

async function loadMockDb() {
  const raw = await readFile(DATA_PATH, 'utf8');
  return JSON.parse(raw);
}

function buildVertexStatus() {
  const config = getVertexConfig();
  return {
    configured: Boolean(config.project),
    project: config.project || 'missing',
    location: config.location,
    model: config.model,
    authenticationHint:
      'Set GOOGLE_APPLICATION_CREDENTIALS or GOOGLE_SERVICE_ACCOUNT_JSON for Vertex Virtual Try-On.',
  };
}

async function loadServiceAccountCredentials() {
  if (process.env.GOOGLE_SERVICE_ACCOUNT_JSON) {
    return JSON.parse(process.env.GOOGLE_SERVICE_ACCOUNT_JSON);
  }
  if (process.env.GOOGLE_APPLICATION_CREDENTIALS) {
    const raw = await readFile(process.env.GOOGLE_APPLICATION_CREDENTIALS, 'utf8');
    return JSON.parse(raw);
  }
  throw new Error('Set GOOGLE_APPLICATION_CREDENTIALS or GOOGLE_SERVICE_ACCOUNT_JSON before calling Vertex.');
}

function toBase64Url(value) {
  return Buffer.from(value)
    .toString('base64')
    .replace(/=/g, '')
    .replace(/\+/g, '-')
    .replace(/\//g, '_');
}

async function getAccessToken() {
  const credentials = await loadServiceAccountCredentials();
  if (!credentials?.client_email || !credentials?.private_key) {
    throw new Error('The configured service account JSON is missing client_email or private_key.');
  }

  const now = Math.floor(Date.now() / 1000);
  const tokenUri = credentials.token_uri || 'https://oauth2.googleapis.com/token';
  const header = toBase64Url(JSON.stringify({ alg: 'RS256', typ: 'JWT' }));
  const claimSet = toBase64Url(
    JSON.stringify({
      iss: credentials.client_email,
      scope: 'https://www.googleapis.com/auth/cloud-platform',
      aud: tokenUri,
      exp: now + 3600,
      iat: now,
    })
  );
  const unsignedToken = `${header}.${claimSet}`;
  const signature = createSign('RSA-SHA256');
  signature.update(unsignedToken);
  signature.end();

  const signedJwt = `${unsignedToken}.${signature
    .sign(credentials.private_key, 'base64')
    .replace(/=/g, '')
    .replace(/\+/g, '-')
    .replace(/\//g, '_')}`;

  const tokenResponse = await fetch(tokenUri, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
      assertion: signedJwt,
    }),
  });

  if (!tokenResponse.ok) {
    throw new Error(`Failed to obtain a Google access token: ${await tokenResponse.text()}`);
  }

  const tokenData = await tokenResponse.json();
  if (!tokenData.access_token) {
    throw new Error('Google access token response did not include access_token.');
  }

  return tokenData.access_token;
}

function parseDataUrl(value) {
  const match = /^data:(.+);base64,(.+)$/.exec(value);
  if (!match) return null;
  return {
    mimeType: match[1],
    imageBytes: match[2],
  };
}

function guessMimeType(url) {
  if (url.endsWith('.png')) return 'image/png';
  if (url.endsWith('.webp')) return 'image/webp';
  return 'image/jpeg';
}

async function imageFromSource(source) {
  const dataUrl = parseDataUrl(source);
  if (dataUrl) return dataUrl;

  const response = await fetch(source);
  if (!response.ok) {
    throw new Error(`Unable to fetch image source: ${response.status} ${response.statusText}`);
  }

  const mimeType = (response.headers.get('content-type') || guessMimeType(source)).split(';')[0];
  const bytes = Buffer.from(await response.arrayBuffer()).toString('base64');
  return {
    mimeType,
    imageBytes: bytes,
  };
}

function findById(items, id) {
  return items.find((item) => item.id === id) || null;
}

function extractGeneratedImage(response) {
  const prediction = response?.predictions?.[0];
  if (!prediction?.bytesBase64Encoded) return null;
  return {
    mimeType: prediction.mimeType || 'image/png',
    imageBytes: prediction.bytesBase64Encoded,
  };
}

const app = express();
app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,POST,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') {
    return res.sendStatus(204);
  }
  next();
});
app.use(express.json({ limit: '20mb' }));

app.get('/api/mock-db', async (_req, res) => {
  const data = await loadMockDb();
  res.json({
    data,
    vertex: buildVertexStatus(),
  });
});

app.get('/api/vertex/status', (_req, res) => {
  res.json(buildVertexStatus());
});

app.post('/api/try-on', async (req, res) => {
  try {
    const db = await loadMockDb();
    const { modelId, clothingId, personImageUrl, productImageUrl } = req.body ?? {};

    const model = modelId ? findById(db.models, modelId) : null;
    const clothing = clothingId ? findById(db.clothes, clothingId) : null;

    const personSource = personImageUrl || model?.image;
    const productSource = productImageUrl || clothing?.image;

    if (!personSource || !productSource) {
      return res.status(400).json({
        error: 'Both a person image and a clothing image are required.',
      });
    }

    const [personImage, productImage] = await Promise.all([
      imageFromSource(personSource),
      imageFromSource(productSource),
    ]);

    const vertexConfig = getVertexConfig();
    if (!vertexConfig.project) {
      throw new Error('Set VERTEX_PROJECT_ID or GOOGLE_CLOUD_PROJECT in .env before calling Vertex.');
    }

    const accessToken = await getAccessToken();
    const endpoint = `https://${vertexConfig.location}-aiplatform.googleapis.com/v1/projects/${vertexConfig.project}/locations/${vertexConfig.location}/publishers/google/models/${vertexConfig.model}:predict`;

    const requestBody = {
      instances: [
        {
          personImage: {
            image: {
              bytesBase64Encoded: personImage.imageBytes,
            },
          },
          productImages: [
            {
              image: {
                bytesBase64Encoded: productImage.imageBytes,
              },
            },
          ],
        },
      ],
      parameters: {
        sampleCount: 1,
      },
    };

    if (vertexConfig.storageUri) {
      requestBody.parameters.storageUri = vertexConfig.storageUri;
    }

    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'application/json; charset=utf-8',
      },
      body: JSON.stringify(requestBody),
    });

    const responseBody = await response.json();
    if (!response.ok) {
      throw new Error(responseBody?.error?.message || 'Vertex Virtual Try-On failed.');
    }

    const generatedImage = extractGeneratedImage(responseBody);
    if (!generatedImage?.imageBytes) {
      throw new Error('Vertex Virtual Try-On returned no image output. Try a clearer person photo and a cleaner product image.');
    }

    res.json({
      resultImage: `data:${generatedImage.mimeType};base64,${generatedImage.imageBytes}`,
      modelName: model?.name || 'Uploaded model',
      clothingTitle: clothing?.title || 'Selected clothing',
      provider: 'Google Vertex AI Virtual Try-On',
      modelVersion: vertexConfig.model,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown Vertex error';
    res.status(500).json({ error: message });
  }
});

app.listen(PORT, () => {
  console.log(`KWEEN test API running on http://localhost:${PORT}`);
});
