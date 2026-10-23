import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import styles from './styles.module.css';
import useScrollReveal from './useScrollReveal';

const CARDS = [
  { title: 'Getting Started', body: 'Orient yourself across the ecosystem', to: '/docs/getting-started' },
  { title: 'Core', body: 'Schemas, RuleSets, Severity, dates', to: '/docs/core/guides/quickstart' },
  { title: 'React', body: 'useValiValid hook', to: '/docs/adapters/react/guides/quickstart' },
  { title: 'Vue', body: 'useValiValid composable', to: '/docs/adapters/vue/guides/quickstart' },
  { title: 'Svelte', body: 'Stores + runes', to: '/docs/adapters/svelte/guides/quickstart' },
  { title: 'Angular', body: 'Reactive Forms bridge', to: '/docs/adapters/angular/guides/quickstart' },
];

export default function ExploreCards(): ReactNode {
  const gridRef = useScrollReveal<HTMLDivElement>(styles.exploreCard);
  return (
    <section className={styles.exploreSection}>
      <h2 className={styles.sectionTitle}>Explore the docs</h2>
      <div className={styles.exploreGrid} ref={gridRef}>
        {CARDS.map((c) => (
          <Link key={c.title} to={c.to} className={styles.exploreCard}>
            <h3>{c.title}</h3>
            <p>{c.body}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
