import type {ReactNode} from 'react';
import {useEffect, useRef, useState} from 'react';
import Translate from '@docusaurus/Translate';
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
        <div className={styles.statValue} aria-hidden="true">{validators}+</div>
        <span className={styles.srOnly}>60+</span>
        <div className={styles.statLabel}>
          <Translate id="homepage.stats.validators" description="Stat-bar label for the validators count">Validators</Translate>
        </div>
      </div>
      <div className={styles.statItem}>
        <div className={styles.statValue} aria-hidden="true">{locales}</div>
        <span className={styles.srOnly}>5</span>
        <div className={styles.statLabel}>
          <Translate id="homepage.stats.locales" description="Stat-bar label for the locales count">Locales</Translate>
        </div>
      </div>
      <div className={styles.statItem}>
        <div className={styles.statValue} aria-hidden="true">{frontendAdapters} + {serverAdapters}</div>
        <span className={styles.srOnly}>4 + 6</span>
        <div className={styles.statLabel}>
          <Translate id="homepage.stats.adapters" description="Stat-bar label for frontend + server adapters count">Frontend + Server adapters</Translate>
        </div>
      </div>
      <div className={styles.statItem}>
        {/* "0" has nothing to count up to — already correct at rest, no animation needed. */}
        <div className={styles.statValue}>0</div>
        <div className={styles.statLabel}>
          <Translate id="homepage.stats.dependencies" description="Stat-bar label for the dependencies count">Dependencies</Translate>
        </div>
      </div>
    </div>
  );
}
