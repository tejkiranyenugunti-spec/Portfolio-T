'use client';

import { useEffect, useRef } from 'react';
import './ScrambledText.css';

interface ScrambledTextProps {
  radius?: number;
  duration?: number;
  speed?: number;
  scrambleChars?: string;
  className?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
}

const ScrambledText = ({
  radius = 100,
  duration = 1.2,
  speed = 0.5,
  scrambleChars = '.:',
  className = '',
  style = {},
  children,
}: ScrambledTextProps) => {
  const rootRef = useRef<HTMLDivElement>(null);
  const charsRef = useRef<Element[]>([]);

  useEffect(() => {
    if (!rootRef.current) return;

    let gsapInstance: any;
    let splitInstance: any;

    const init = async () => {
      const { gsap } = await import('gsap');
      const { SplitText } = await import('gsap/SplitText');
      const { ScrambleTextPlugin } = await import('gsap/ScrambleTextPlugin');

      gsap.registerPlugin(SplitText, ScrambleTextPlugin);
      gsapInstance = gsap;

      const p = rootRef.current!.querySelector('p');
      if (!p) return;

      splitInstance = SplitText.create(p, { type: 'chars', charsClass: 'char' });
      charsRef.current = splitInstance.chars;

      charsRef.current.forEach((c: any) => {
        gsap.set(c, { display: 'inline-block', attr: { 'data-content': c.innerHTML } });
      });

      const handleMove = (e: PointerEvent) => {
        charsRef.current.forEach((c: any) => {
          const { left, top, width, height } = c.getBoundingClientRect();
          const dx = e.clientX - (left + width / 2);
          const dy = e.clientY - (top + height / 2);
          const dist = Math.hypot(dx, dy);
          if (dist < radius) {
            gsap.to(c, {
              overwrite: true,
              duration: duration * (1 - dist / radius),
              scrambleText: { text: c.dataset.content || '', chars: scrambleChars, speed },
              ease: 'none',
            });
          }
        });
      };

      const el = rootRef.current!;
      el.addEventListener('pointermove', handleMove);
      (el as any)._scrambleCleanup = () => {
        el.removeEventListener('pointermove', handleMove);
        splitInstance?.revert();
      };
    };

    init();

    return () => {
      (rootRef.current as any)?._scrambleCleanup?.();
    };
  }, [radius, duration, speed, scrambleChars]);

  return (
    <div ref={rootRef} className={`scramble-block ${className}`} style={style}>
      <p>{children}</p>
    </div>
  );
};

export default ScrambledText;
