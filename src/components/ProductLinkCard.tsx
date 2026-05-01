import type { ClothingItem } from '../types';

interface ProductLinkCardProps {
  item: ClothingItem;
  compact?: boolean;
}

export function ProductLinkCard({ item, compact = false }: ProductLinkCardProps) {
  return (
    <article
      className={`rounded-[20px] border border-[rgba(75,34,184,0.13)] bg-white overflow-hidden ${
        compact ? 'flex items-center gap-3 p-3' : ''
      }`}
    >
      <img
        src={item.image}
        alt={item.title}
        className={compact ? 'w-[84px] h-[104px] object-cover rounded-[16px] shrink-0' : 'w-full h-[220px] object-cover'}
      />
      <div className={compact ? 'min-w-0 flex-1' : 'p-4'}>
        <p className="text-[#4b22b8] text-[11px] font-bold tracking-widest uppercase mb-1">
          {item.style}
        </p>
        <h3 className="font-serif text-[20px] font-bold text-[#2d2d2d] mb-1">
          {item.title}
        </h3>
        <p className="text-[#4b22b8] text-[22px] font-bold mb-1">
          ${item.price.toFixed(2)}
        </p>
        <p className="text-[#7f768f] text-[12px] mb-3">
          {item.source}
        </p>
        <p className="text-[#7f768f] text-[13px] leading-relaxed mb-4">
          {item.description}
        </p>
        <a
          href={item.ctaUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center justify-center rounded-full px-5 py-3 text-[12px] font-bold tracking-[0.07em] uppercase text-white no-underline"
          style={{ background: 'linear-gradient(135deg, #4b22b8, #6b3fd4)' }}
        >
          Buy This Piece
        </a>
      </div>
    </article>
  );
}
