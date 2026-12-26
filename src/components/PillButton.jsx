import React from 'react';
import { ArrowRight } from 'lucide-react';

/**
 * Signature pill CTA button with circular animated arrow badge.
 * variants: 'white' | 'orange' | 'ghost'
 */
export default function PillButton({
  href,
  onClick,
  children,
  variant = 'orange',
  size = 'md',
  className = '',
  type = 'button',
  download,
  target,
  rel,
  disabled = false,
  icon: CustomIcon,
}) {
  const Icon = CustomIcon || ArrowRight;

  const base =
    'group inline-flex items-center justify-between gap-3 rounded-full font-display font-semibold tracking-tight transition-all duration-300 active:scale-[0.97] disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap select-none';

  const sizes = {
    sm: 'pl-4 pr-1.5 py-1.5 text-xs',
    md: 'pl-5 pr-1.5 py-1.5 text-sm',
    lg: 'pl-6 pr-2 py-2 text-sm sm:text-base',
  };

  const circleSizes = {
    sm: 'w-7 h-7',
    md: 'w-8 h-8',
    lg: 'w-10 h-10',
  };

  const variants = {
    white:
      'bg-white text-[#0B0B0C] hover:bg-[#FFF5F0] shadow-[0_8px_28px_-8px_rgba(0,0,0,0.45)] hover:shadow-[0_12px_34px_-8px_rgba(255,90,31,0.45)]',
    orange:
      'bg-[#FF5A1F] text-white hover:bg-[#FF6B35] shadow-[0_10px_30px_-8px_rgba(255,90,31,0.55)] hover:shadow-[0_14px_38px_-6px_rgba(255,90,31,0.72)]',
    ghost:
      'bg-white/[0.06] text-white border border-white/15 hover:bg-white/[0.11] hover:border-[#FF5A1F]/55 backdrop-blur-md',
  };

  const circleVariants = {
    white: 'bg-[#FF5A1F] text-white',
    orange: 'bg-white text-[#FF5A1F]',
    ghost: 'bg-white/10 text-white group-hover:bg-[#FF5A1F]',
  };

  const content = (
    <>
      <span>{children}</span>
      <span
        className={`${circleSizes[size]} ${circleVariants[variant]} rounded-full flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:translate-x-0.5`}
      >
        <Icon className="w-4 h-4 transition-transform duration-300 group-hover:-rotate-12" />
      </span>
    </>
  );

  const classes = `${base} ${sizes[size]} ${variants[variant]} ${className}`;

  if (href) {
    return (
      <a href={href} download={download} target={target} rel={rel} className={classes}>
        {content}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} disabled={disabled} className={classes}>
      {content}
    </button>
  );
}
