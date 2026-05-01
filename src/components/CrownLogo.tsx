interface CrownLogoProps {
  size?: number;
}

export function CrownLogo({ size = 28 }: CrownLogoProps) {
  return (
    <img
      src="/kween.svg"
      alt="Kween"
      width={size}
      height={Math.round(size * 0.61)}
      style={{ width: size, height: 'auto' }}
    />
  );
}
