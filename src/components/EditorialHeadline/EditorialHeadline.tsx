interface EditorialHeadlineProps {
  badge?: string;
  title: string;
  subtitle?: string;
  size?: 'lg' | 'xl';
  align?: 'left' | 'center';
  className?: string;
}

/**
 * Reusable editorial section header pairing a burgundy newspaper badge
 * with bold display serif typography and optional lead copy.
 */
export function EditorialHeadline({
  badge,
  title,
  subtitle,
  size = 'lg',
  align = 'left',
  className = '',
}: EditorialHeadlineProps) {
  const alignCls = align === 'center' ? 'text-center items-center' : 'text-left items-start';
  const titleCls =
    size === 'xl'
      ? 'text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.02]'
      : 'text-2xl sm:text-3xl lg:text-[2.15rem] leading-[1.06]';

  return (
    <div className={`flex flex-col ${alignCls} ${className}`}>
      {badge && (
        <span className="inline-block bg-[#762F2C] text-[#F1EBDD] px-2.5 py-1 text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.16em] mb-3 shadow-sm">
          {badge}
        </span>
      )}
      <h2 className={`font-display-serif font-black tracking-tight text-[#201F1B] ${titleCls}`}>
        {title}
      </h2>
      {subtitle && (
        <p className="mt-2.5 font-editorial-serif italic text-base sm:text-lg text-[#434039] leading-snug max-w-2xl">
          {subtitle}
        </p>
      )}
    </div>
  );
}
