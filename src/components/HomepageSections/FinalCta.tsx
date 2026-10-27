import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import Translate from '@docusaurus/Translate';
import styles from './styles.module.css';

export default function FinalCta(): ReactNode {
  return (
    <section className={styles.finalCta}>
      <h2>
        <Translate id="homepage.finalCta.title" description="Final CTA section heading">
          Ready to validate?
        </Translate>
      </h2>
      <p>
        <Translate id="homepage.finalCta.body" description="Final CTA section subtext">
          One install. Zero dependencies. Full validation power.
        </Translate>
      </p>
      <Link className={styles.ctaPrimary} to="/docs/getting-started">
        <Translate id="homepage.finalCta.cta" description="Final CTA button label">
          Get Started →
        </Translate>
      </Link>
    </section>
  );
}
