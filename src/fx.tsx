import { useEffect, useRef, type ReactNode, type PointerEvent } from 'react';
import { animate, motion, useInView } from 'framer-motion';
import Lenis from 'lenis';

let lenisRef: Lenis | null = null;

export function useSmoothScroll() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    lenisRef = lenis;
    let id = requestAnimationFrame(function loop(t) { lenis.raf(t); id = requestAnimationFrame(loop); });
    return () => { cancelAnimationFrame(id); lenis.destroy(); lenisRef = null; };
  }, []);
}

export function goTo(hash: string) {
  const el = document.querySelector(hash);
  if (!el) return;
  if (lenisRef) lenisRef.scrollTo(el as HTMLElement, { offset: -72 });
  else el.scrollIntoView({ behavior: 'smooth' });
}

const ease = [0.22, 1, 0.36, 1] as const;

export function Words({ text, as: Tag = 'h2', accent = [], className = '', delay = 0 }: {
  text: string; as?: 'h1' | 'h2' | 'h3'; accent?: string[]; className?: string; delay?: number;
}) {
  const ref = useRef<HTMLHeadingElement>(null);
  const inView = useInView(ref, { once: true, margin: '0px 0px -8% 0px' });
  return (
    <Tag ref={ref} className={className} aria-label={text}>
      {text.split(' ').map((w, i) => (
        <span key={i} aria-hidden="true"><span className="w">
          <motion.span
            className={`wi${accent.includes(w.replace(/[.,?]/g, '')) ? ' grad' : ''}`}
            initial={{ y: '115%', opacity: 0 }}
            animate={inView ? { y: 0, opacity: 1 } : undefined}
            transition={{ duration: 0.7, delay: delay + i * 0.055, ease }}
          >{w}</motion.span>
        </span>{' '}</span>
      ))}
    </Tag>
  );
}

export function Reveal({ children, className = '', delay = 0, y = 28 }: { children: ReactNode; className?: string; delay?: number; y?: number }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -8% 0px' }}
      transition={{ duration: 0.7, delay, ease }}
    >{children}</motion.div>
  );
}

export function Counter({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  useEffect(() => {
    if (!inView || !ref.current) return;
    const c = animate(0, to, { duration: 1.6, ease, onUpdate: (v) => { if (ref.current) ref.current.textContent = String(Math.round(v)); } });
    return () => c.stop();
  }, [inView, to]);
  return <span ref={ref}>0</span>;
}

export function spotlight(e: PointerEvent<HTMLElement>) {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
}
