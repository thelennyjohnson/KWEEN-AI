const defaultStyleTags = [
  { label: 'Corporate', emoji: '💼' },
  { label: 'Traditional', emoji: '🪡' },
  { label: 'Fitness', emoji: '🏋️' },
  { label: 'Dinner', emoji: '🍷' },
  { label: 'Casual', emoji: '☕' },
  { label: 'Cosplay', emoji: '🎭' },
  { label: 'Night Wear', emoji: '🌙' },
];

interface StyleCarouselProps {
  selectedStyle: string;
  onSelect: (style: string) => void;
}

export function StyleCarousel({ selectedStyle, onSelect }: StyleCarouselProps) {
  const styleTags = defaultStyleTags;
  const doubled = [...styleTags, ...styleTags];

  return (
    <div className="overflow-hidden">
      <div className="carousel-track">
        {doubled.map((tag, index) => (
          <button
            key={`${tag.label}-${index}`}
            type="button"
            onClick={() => onSelect(tag.label)}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-full border text-xs font-medium whitespace-nowrap transition-all
              ${tag.label === selectedStyle && index < styleTags.length
                ? 'bg-[#4b22b8] text-white border-[#4b22b8]'
                : 'bg-white text-[#2d2d2d] border-[rgba(75,34,184,0.13)] hover:text-[#4b22b8] hover:border-[#4b22b8]'
              }`}
          >
            <span>{tag.emoji}</span>
            {tag.label}
          </button>
        ))}
      </div>
    </div>
  );
}
