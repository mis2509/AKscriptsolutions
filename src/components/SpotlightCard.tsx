import { type CSSProperties, type ReactNode, useRef } from 'react';

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  spotColor?: string;
  as?: 'div' | 'article';
}

export function SpotlightCard({
  children,
  className = '',
  spotColor = 'rgba(29, 78, 216, 0.085)',
  as = 'div',
}: SpotlightCardProps) {
  const ref = useRef<HTMLDivElement | null>(null);

  const handlePointerMove = (event: React.PointerEvent<HTMLElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    el.style.setProperty('--spot-x', `${x}px`);
    el.style.setProperty('--spot-y', `${y}px`);
  };

  const style = {
    '--spot-color': spotColor,
  } as CSSProperties;

  if (as === 'article') {
    return (
      <article
        ref={ref}
        onPointerMove={handlePointerMove}
        style={style}
        className={`spotlight-surface ${className}`}
      >
        <div className="relative z-10 h-full flex flex-col justify-between">
          {children}
        </div>
      </article>
    );
  }

  return (
    <div
      ref={ref}
      onPointerMove={handlePointerMove}
      style={style}
      className={`spotlight-surface ${className}`}
    >
      <div className="relative z-10 h-full flex flex-col justify-between">
        {children}
      </div>
    </div>
  );
}
