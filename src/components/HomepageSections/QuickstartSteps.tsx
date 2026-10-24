import type {ReactNode} from 'react';
import CodeBlock from '@theme/CodeBlock';
import styles from './styles.module.css';
import useScrollReveal from './useScrollReveal';

const STEPS = [
  {
    n: '01',
    title: 'Install',
    body: 'One command, no peer deps for the core package.',
    code: `npm install vali-valid`,
  },
  {
    n: '02',
    title: 'Define a schema',
    body: 'Type-safe, chainable, the same schema works client- and server-side.',
    code: `const schema = vv.object({\n  email: vv.string().email(),\n});`,
  },
  {
    n: '03',
    title: 'Validate',
    body: '`safeParse()` never throws — always a typed result.',
    code: `const result = schema.safeParse(data);\nif (!result.success) {\n  /* ... */\n}`,
  },
];

export default function QuickstartSteps(): ReactNode {
  const gridRef = useScrollReveal<HTMLDivElement>(styles.quickstartCard);
  return (
    <section className={styles.quickstartSection}>
      <h2 className={styles.sectionTitle}>Up and running in 3 steps</h2>
      <div className={styles.quickstartGrid} ref={gridRef}>
        {STEPS.map((s) => (
          <div key={s.n} className={styles.quickstartCard}>
            <div className={styles.stepBadge}>{s.n}</div>
            <h3>{s.title}</h3>
            <p>{s.body}</p>
            <CodeBlock language="ts">{s.code}</CodeBlock>
          </div>
        ))}
      </div>
    </section>
  );
}
