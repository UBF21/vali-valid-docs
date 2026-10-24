import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import {Rocket, Blocks} from 'lucide-react';
import {siReact, siVuedotjs, siSvelte, siAngular} from 'simple-icons';
import styles from './styles.module.css';
import useScrollReveal from './useScrollReveal';

function BrandIcon({icon}: {icon: {path: string; hex: string}}): ReactNode {
  return (
    <svg viewBox="0 0 24 24" width={26} height={26} fill={`#${icon.hex}`} aria-hidden="true">
      <path d={icon.path} />
    </svg>
  );
}

const CARDS = [
  {
    title: 'Getting Started',
    body: 'Orient yourself across the ecosystem',
    to: '/docs/getting-started',
    icon: <Rocket size={26} strokeWidth={1.5} />,
  },
  {
    title: 'Core',
    body: 'Schemas, RuleSets, Severity, dates',
    to: '/docs/core/guides/quickstart',
    icon: <Blocks size={26} strokeWidth={1.5} />,
  },
  {
    title: 'React',
    body: 'useValiValid hook',
    to: '/docs/adapters/react/guides/quickstart',
    icon: <BrandIcon icon={siReact} />,
  },
  {
    title: 'Vue',
    body: 'useValiValid composable',
    to: '/docs/adapters/vue/guides/quickstart',
    icon: <BrandIcon icon={siVuedotjs} />,
  },
  {
    title: 'Svelte',
    body: 'Stores + runes',
    to: '/docs/adapters/svelte/guides/quickstart',
    icon: <BrandIcon icon={siSvelte} />,
  },
  {
    title: 'Angular',
    body: 'Reactive Forms bridge',
    to: '/docs/adapters/angular/guides/quickstart',
    // Angular's current brand mark is near-black (#0F0F11) — invisible on a dark chip
    // background, so this one icon gets a fixed light backdrop regardless of site theme.
    iconClassName: styles.exploreIconLight,
    icon: <BrandIcon icon={siAngular} />,
  },
];

export default function ExploreCards(): ReactNode {
  const gridRef = useScrollReveal<HTMLDivElement>(styles.exploreCard);
  return (
    <section className={styles.exploreSection}>
      <h2 className={styles.sectionTitle}>Explore the docs</h2>
      <div className={styles.exploreGrid} ref={gridRef}>
        {CARDS.map((c) => (
          <Link key={c.title} to={c.to} className={styles.exploreCard}>
            <span className={[styles.exploreIcon, c.iconClassName].filter(Boolean).join(' ')}>{c.icon}</span>
            <h3>{c.title}</h3>
            <p>{c.body}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
