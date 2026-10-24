import type {ReactNode} from 'react';
import {useEffect, useRef, useState} from 'react';
import styles from './styles.module.css';
import useCountUp from './useCountUp';

export default function StatBar(): ReactNode {
  const barRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = barRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      ([entry], obs) => {
        if (!entry.isIntersecting) return;
        setInView(true);
        obs.unobserve(entry.target);
      },
      {threshold: 0.3},
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const validators = useCountUp(60, inView);
  const locales = useCountUp(5, inView);
  const frontendAdapters = useCountUp(4, inView);
  const serverAdapters = useCountUp(6, inView);

  return (
    <div className={styles.statBar} ref={barRef}>
      <div className={styles.statItem}>
        <div className={styles.statValue}>{validators}+</div>
        <div className={styles.statLabel}>Validators</div>
      </div>
      <div className={styles.statItem}>
        <div className={styles.statValue}>{locales}</div>
        <div className={styles.statLabel}>Locales</div>
      </div>
      <div className={styles.statItem}>
        <div className={styles.statValue}>{frontendAdapters} + {serverAdapters}</div>
        <div className={styles.statLabel}>Frontend + Server adapters</div>
      </div>
      <div className={styles.statItem}>
        {/* "0" has nothing to count up to — already correct at rest, no animation needed. */}
        <div className={styles.statValue}>0</div>
        <div className={styles.statLabel}>Dependencies</div>
      </div>
    </div>
  );
}
