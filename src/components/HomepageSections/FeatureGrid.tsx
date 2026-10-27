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
import Translate, {translate} from '@docusaurus/Translate';
import styles from './styles.module.css';
import useScrollReveal from './useScrollReveal';

function useFeatures() {
  return [
    {icon: ShieldAlert, id: 'severity', title: translate({id: 'homepage.features.severity.title', message: 'Severity', description: 'Feature card title'}), body: translate({id: 'homepage.features.severity.body', message: 'Non-blocking warnings live alongside blocking errors, from the same parse call.', description: 'Feature card body'})},
    {icon: ListChecks, id: 'rulesets', title: translate({id: 'homepage.features.rulesets.title', message: 'RuleSets', description: 'Feature card title'}), body: translate({id: 'homepage.features.rulesets.body', message: 'Tag checks and validate only a subset per call — built for multi-step wizards.', description: 'Feature card body'})},
    {icon: Clock, id: 'dates', title: translate({id: 'homepage.features.dates.title', message: 'Timezone-aware dates', description: 'Feature card title'}), body: translate({id: 'homepage.features.dates.body', message: 'minAge()/isWeekday()/dateBetween() accept a real IANA timezone.', description: 'Feature card body'})},
    {icon: FileWarning, id: 'rfc7807', title: translate({id: 'homepage.features.rfc7807.title', message: 'RFC 7807 errors', description: 'Feature card title'}), body: translate({id: 'homepage.features.rfc7807.body', message: 'Every server adapter can return a standard ProblemDetails body.', description: 'Feature card body'})},
    {icon: Globe, id: 'i18n', title: translate({id: 'homepage.features.i18n.title', message: 'i18n — 5 locales', description: 'Feature card title'}), body: translate({id: 'homepage.features.i18n.body', message: 'en/es/pt/fr/de, plus a DisplayNameResolver for field names in messages.', description: 'Feature card body'})},
    {icon: PackageX, id: 'zerodeps', title: translate({id: 'homepage.features.zerodeps.title', message: 'Zero dependencies', description: 'Feature card title'}), body: translate({id: 'homepage.features.zerodeps.body', message: 'The core package ships with no runtime dependencies at all.', description: 'Feature card body'})},
    {icon: RefreshCw, id: 'asyncsafe', title: translate({id: 'homepage.features.asyncsafe.title', message: 'Safe async validation', description: 'Feature card title'}), body: translate({id: 'homepage.features.asyncsafe.body', message: 'Framework adapters guard against a slow async check overwriting a newer result.', description: 'Feature card body'})},
    {icon: Blocks, id: 'agnostic', title: translate({id: 'homepage.features.agnostic.title', message: 'Framework-agnostic core', description: 'Feature card title'}), body: translate({id: 'homepage.features.agnostic.body', message: 'One engine, 4 first-party frontend adapters built on the same FormController.', description: 'Feature card body'})},
    {icon: Network, id: 'nested', title: translate({id: 'homepage.features.nested.title', message: 'Nested composition', description: 'Feature card title'}), body: translate({id: 'homepage.features.nested.body', message: 'vv.object()/vv.array() compose into deeply nested, fully typed schemas.', description: 'Feature card body'})},
    {icon: Server, id: 'serveradapters', title: translate({id: 'homepage.features.serveradapters.title', message: '6 server adapters', description: 'Feature card title'}), body: translate({id: 'homepage.features.serveradapters.body', message: 'Express, Fastify, Koa, Hapi, Node http, and NestJS, all first-party.', description: 'Feature card body'})},
  ];
}

export default function FeatureGrid(): ReactNode {
  const gridRef = useScrollReveal<HTMLDivElement>(styles.featureCard);
  const features = useFeatures();
  return (
    <section className={styles.featureSection}>
      <h2 className={styles.sectionTitle}>
        <Translate id="homepage.features.sectionTitle" description="Section heading above the feature-grid cards">
          Built in, not bolted on
        </Translate>
      </h2>
      <div className={styles.featureGrid} ref={gridRef}>
        {features.map((f) => (
          <div key={f.id} className={styles.featureCard}>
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
