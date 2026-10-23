import type {ReactNode} from 'react';
import styles from './styles.module.css';

const STATS = [
  { value: '60+', label: 'Validators' },
  { value: '5', label: 'Locales' },
  { value: '4 + 6', label: 'Frontend + Server adapters' },
  { value: '0', label: 'Dependencies' },
];

export default function StatBar(): ReactNode {
  return (
    <div className={styles.statBar}>
      {STATS.map((s) => (
        <div key={s.label} className={styles.statItem}>
          <div className={styles.statValue}>{s.value}</div>
          <div className={styles.statLabel}>{s.label}</div>
        </div>
      ))}
    </div>
  );
}
