import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import Translate from '@docusaurus/Translate';
import {Waves} from 'lucide-react';
import {siExpress, siFastify, siKoa, siNestjs, siNodedotjs} from 'simple-icons';
import styles from './styles.module.css';
import useScrollReveal from './useScrollReveal';

function BrandIcon({icon}: {icon: {path: string; hex: string}}): ReactNode {
  return (
    <svg viewBox="0 0 24 24" width={28} height={28} fill={`#${icon.hex}`} aria-hidden="true">
      <path d={icon.path} />
    </svg>
  );
}

// simple-icons has no Hapi mark — Hapi's own brand mark is a wave, so this
// is the closest honest stand-in rather than a hand-rolled logo.
// Express/Fastify/Koa's brand marks are all near-black (#0A0A0A/#000/#33333D) —
// invisible on a dark chip, same issue as Angular in ExploreCards — so they
// reuse that fixed light backdrop too.
const ADAPTERS = [
  {name: 'Express', icon: <BrandIcon icon={siExpress} />, light: true},
  {name: 'Fastify', icon: <BrandIcon icon={siFastify} />, light: true},
  {name: 'Koa', icon: <BrandIcon icon={siKoa} />, light: true},
  {name: 'Hapi', icon: <Waves size={28} strokeWidth={1.5} color="#e63f3f" />},
  {name: 'Node http', icon: <BrandIcon icon={siNodedotjs} />},
  {name: 'NestJS', icon: <BrandIcon icon={siNestjs} />},
];

export default function ServerAdapters(): ReactNode {
  const gridRef = useScrollReveal<HTMLDivElement>(styles.serverCard);
  return (
    <section className={styles.serverSection}>
      <h2 className={styles.sectionTitle}>
        <Translate id="homepage.serverAdapters.title" description="Server adapters section title">
          6 server adapters, first-party
        </Translate>
      </h2>
      <div className={styles.serverGrid} ref={gridRef}>
        {ADAPTERS.map((a) => (
          <Link
            key={a.name}
            to="/docs/core/guides/server-adapters"
            className={styles.serverCard}
          >
            <span
              className={[styles.serverIcon, a.light && styles.exploreIconLight].filter(Boolean).join(' ')}
            >
              {a.icon}
            </span>
            <span>{a.name}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
