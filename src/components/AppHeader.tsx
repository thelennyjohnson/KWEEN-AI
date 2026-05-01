import { ChevronLeft } from 'lucide-react';
import { CrownLogo } from './CrownLogo';

interface AppHeaderProps {
  onBack?: () => void;
  backLabel?: string;
  rightLabel?: string;
  onRight?: () => void;
}

export function AppHeader({ onBack, backLabel = 'Back', rightLabel, onRight }: AppHeaderProps) {
  return (
    <header
      className="flex items-center justify-center min-h-[70px] px-4 pt-4 pb-2 sticky top-0 z-10"
      style={{
        background: 'rgba(255,255,255,0.88)',
        borderBottom: '1px solid rgba(75,34,184,0.13)',
        backdropFilter: 'blur(14px)',
      }}
    >
      {onBack && (
        <button
          onClick={onBack}
          className="absolute left-4 flex items-center gap-1 text-[#4b22b8] text-[13px] font-bold px-3 py-1.5 rounded-xl transition-all hover:-translate-y-px"
          style={{ border: '1.5px solid rgba(75,34,184,0.13)' }}
        >
          <ChevronLeft size={16} strokeWidth={2.5} />
          {backLabel}
        </button>
      )}
      <CrownLogo size={28} />
      {rightLabel && onRight && (
        <button
          onClick={onRight}
          className="absolute right-4 text-[#4b22b8] text-[13px] font-bold transition-all hover:-translate-y-px"
        >
          {rightLabel}
        </button>
      )}
    </header>
  );
}
