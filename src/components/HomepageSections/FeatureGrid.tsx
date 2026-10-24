import type {ReactNode} from 'react';
import {
  ShieldAlert,
  ListChecks,
  Clock,
  FileWarning,
  Globe,
  PackageX,
  RefreshCw,
  Blocks,
  Network,
  Server,
} from 'lucide-react';
import styles from './styles.module.css';
import useScrollReveal from './useScrollReveal';

const FEATURES = [
  { icon: ShieldAlert, title: 'Severity', body: 'Non-blocking warnings live alongside blocking errors, from the same parse call.' },
  { icon: ListChecks, title: 'RuleSets', body: 'Tag checks and validate only a subset per call — built for multi-step wizards.' },
  { icon: Clock, title: 'Timezone-aware dates', body: 'minAge()/isWeekday()/dateBetween() accept a real IANA timezone.' },
  { icon: FileWarning, title: 'RFC 7807 errors', body: 'Every server adapter can return a standard ProblemDetails body.' },
  { icon: Globe, title: 'i18n — 5 locales', body: 'en/es/pt/fr/de, plus a DisplayNameResolver for field names in messages.' },
  { icon: PackageX, title: 'Zero dependencies', body: 'The core package ships with no runtime dependencies at all.' },
  { icon: RefreshCw, title: 'Safe async validation', body: 'Framework adapters guard against a slow async check overwriting a newer result.' },
  { icon: Blocks, title: 'Framework-agnostic core', body: 'One engine, 4 first-party frontend adapters built on the same FormController.' },
  { icon: Network, title: 'Nested composition', body: 'vv.object()/vv.array() compose into deeply nested, fully typed schemas.' },
  { icon: Server, title: '6 server adapters', body: 'Express, Fastify, Koa, Hapi, Node http, and NestJS, all first-party.' },
];

export default function FeatureGrid(): ReactNode {
  const gridRef = useScrollReveal<HTMLDivElement>(styles.featureCard);
  return (
    <section className={styles.featureSection}>
      <div className={styles.featureGrid} ref={gridRef}>
        {FEATURES.map((f) => (
          <div key={f.title} className={styles.featureCard}>
            <span className={styles.featureBadge}>
              <f.icon size={18} strokeWidth={1.5} />
            </span>
            <h3>{f.title}</h3>
            <p>{f.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
