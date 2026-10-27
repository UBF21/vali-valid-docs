import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import Translate, {translate} from '@docusaurus/Translate';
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

// Card titles that name a framework/product (React, Vue, Svelte, Angular, Core)
// are proper nouns and stay untranslated; "Getting Started" and every body
// line are plain marketing copy and get translated.
function useCards() {
  return [
    {
      title: translate({id: 'homepage.explore.gettingStarted.title', message: 'Getting Started', description: 'Explore card title'}),
      body: translate({id: 'homepage.explore.gettingStarted.body', message: 'Orient yourself across the ecosystem', description: 'Explore card body'}),
      to: '/docs/getting-started',
      icon: <Rocket size={26} strokeWidth={1.5} />,
    },
    {
      title: 'Core',
      body: translate({id: 'homepage.explore.core.body', message: 'Schemas, RuleSets, Severity, dates', description: 'Explore card body'}),
      to: '/docs/core/guides/quickstart',
      icon: <Blocks size={26} strokeWidth={1.5} />,
    },
    {
      title: 'React',
      body: translate({id: 'homepage.explore.react.body', message: 'useValiValid hook', description: 'Explore card body'}),
      to: '/docs/adapters/react/guides/quickstart',
      icon: <BrandIcon icon={siReact} />,
    },
    {
      title: 'Vue',
      body: translate({id: 'homepage.explore.vue.body', message: 'useValiValid composable', description: 'Explore card body'}),
      to: '/docs/adapters/vue/guides/quickstart',
      icon: <BrandIcon icon={siVuedotjs} />,
    },
    {
      title: 'Svelte',
      body: translate({id: 'homepage.explore.svelte.body', message: 'Stores + runes', description: 'Explore card body'}),
      to: '/docs/adapters/svelte/guides/quickstart',
      icon: <BrandIcon icon={siSvelte} />,
    },
    {
      title: 'Angular',
      body: translate({id: 'homepage.explore.angular.body', message: 'Reactive Forms bridge', description: 'Explore card body'}),
      to: '/docs/adapters/angular/guides/quickstart',
      // Angular's current brand mark is near-black (#0F0F11) — invisible on a dark chip
      // background, so this one icon gets a fixed light backdrop regardless of site theme.
      iconClassName: styles.exploreIconLight,
      icon: <BrandIcon icon={siAngular} />,
    },
  ];
}

export default function ExploreCards(): ReactNode {
  const gridRef = useScrollReveal<HTMLDivElement>(styles.exploreCard);
  const cards = useCards();
  return (
    <section className={styles.exploreSection}>
      <h2 className={styles.sectionTitle}>
        <Translate id="homepage.explore.title" description="Explore the docs section title">
          Explore the docs
        </Translate>
      </h2>
      <div className={styles.exploreGrid} ref={gridRef}>
        {cards.map((c) => (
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
