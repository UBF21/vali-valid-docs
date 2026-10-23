import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import styles from './styles.module.css';

export default function FinalCta(): ReactNode {
  return (
    <section className={styles.finalCta}>
      <h2>Ready to validate?</h2>
      <p>One install. Zero dependencies. Full validation power.</p>
      <Link className={styles.ctaPrimary} to="/docs/getting-started">
        Get Started →
      </Link>
    </section>
  );
}
