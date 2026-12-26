import React from 'react';
import { useReveal } from '../hooks/useReveal';

/**
 * Crisp, restrained scroll reveal wrapper for editorial sections & media.
 * Fast threshold (0.06) so content never lingers hidden on mobile screens.
 */
export default function MotionBlock({
  children,
  delay = 0,
  className = '',
  as: Tag = 'div',
}) {
  const { ref, isVisible } = useReveal({ threshold: 0.06, rootMargin: '0px 0px -24px 0px' });

  return (
    <Tag
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`motion-block ${isVisible ? 'is-shown' : ''} ${className}`}
    >
      {children}
    </Tag>
  );
}
