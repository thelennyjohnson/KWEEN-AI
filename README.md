# KWEEN Virtual Try-On Lab

This app now runs with:

- A local mock database in `server/data/mock-db.json` for models, clothes, and gallery seed data.
- A small Express API in `server/index.js`.
- Google Vertex AI Virtual Try-On integration using the GA model `virtual-try-on-001`.

## Setup

1. Copy `.env.example` to `.env`.
2. Fill in `VERTEX_PROJECT_ID`.
3. Set `GOOGLE_APPLICATION_CREDENTIALS` to your service account JSON path.
4. Run `npm install`.
5. Run `npm run dev`.

## Editable test data

Update mock records here:

- `server/data/mock-db.json`

Replace the placeholder model and clothing image URLs with your own image URLs when you're ready to test real try-ons.

Notes:

- The server now calls `publishers/google/models/virtual-try-on-001`.
- Best results come from a clear person photo and a single garment product image on a clean background.
