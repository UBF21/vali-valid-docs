import type {ReactNode} from 'react';
import styles from './styles.module.css';
import useScrollReveal from './useScrollReveal';

const FEATURES = [
  { n: 1, title: 'Severity', body: 'Non-blocking warnings live alongside blocking errors, from the same parse call.' },
  { n: 2, title: 'RuleSets', body: 'Tag checks and validate only a subset per call — built for multi-step wizards.' },
  { n: 3, title: 'Timezone-aware dates', body: 'minAge()/isWeekday()/dateBetween() accept a real IANA timezone.' },
  { n: 4, title: 'RFC 7807 errors', body: 'Every server adapter can return a standard ProblemDetails body.' },
  { n: 5, title: 'i18n — 5 locales', body: 'en/es/pt/fr/de, plus a DisplayNameResolver for field names in messages.' },
  { n: 6, title: 'Zero dependencies', body: 'The core package ships with no runtime dependencies at all.' },
  { n: 7, title: 'Safe async validation', body: 'Framework adapters guard against a slow async check overwriting a newer result.' },
  { n: 8, title: 'Framework-agnostic core', body: 'One engine, 4 first-party frontend adapters built on the same FormController.' },
  { n: 9, title: 'Nested composition', body: 'vv.object()/vv.array() compose into deeply nested, fully typed schemas.' },
  { n: 10, title: '6 server adapters', body: 'Express, Fastify, Koa, Hapi, Node http, and NestJS, all first-party.' },
];

export default function FeatureGrid(): ReactNode {
  const gridRef = useScrollReveal<HTMLDivElement>(styles.featureCard);
  return (
    <section className={styles.featureSection}>
      <div className={styles.featureGrid} ref={gridRef}>
        {FEATURES.map((f) => (
          <div key={f.n} className={styles.featureCard}>
            <span className={styles.featureBadge}>{String(f.n).padStart(2, '0')}</span>
            <h3>{f.title}</h3>
            <p>{f.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
