import type {ReactNode} from 'react';
import CodeBlock from '@theme/CodeBlock';
import Translate, {translate} from '@docusaurus/Translate';
import styles from './styles.module.css';
import useScrollReveal from './useScrollReveal';

function useSteps() {
  return [
    {
      n: '01',
      title: translate({id: 'homepage.quickstart.step1.title', message: 'Install', description: 'Quickstart step 1 title'}),
      body: translate({id: 'homepage.quickstart.step1.body', message: 'One command, no peer deps for the core package.', description: 'Quickstart step 1 body'}),
      code: `npm install vali-valid`,
    },
    {
      n: '02',
      title: translate({id: 'homepage.quickstart.step2.title', message: 'Define a schema', description: 'Quickstart step 2 title'}),
      body: translate({id: 'homepage.quickstart.step2.body', message: 'Type-safe, chainable, the same schema works client- and server-side.', description: 'Quickstart step 2 body'}),
      code: `const schema = vv.object({\n  email: vv.string().email(),\n});`,
    },
    {
      n: '03',
      title: translate({id: 'homepage.quickstart.step3.title', message: 'Validate', description: 'Quickstart step 3 title'}),
      body: translate({id: 'homepage.quickstart.step3.body', message: '`safeParse()` never throws — always a typed result.', description: 'Quickstart step 3 body'}),
      code: `const result = schema.safeParse(data);\nif (!result.success) {\n  /* ... */\n}`,
    },
  ];
}

export default function QuickstartSteps(): ReactNode {
  const gridRef = useScrollReveal<HTMLDivElement>(styles.quickstartCard);
  const steps = useSteps();
  return (
    <section className={styles.quickstartSection}>
      <h2 className={styles.sectionTitle}>
        <Translate id="homepage.quickstart.title" description="Quickstart section title">
          Up and running in 3 steps
        </Translate>
      </h2>
      <div className={styles.quickstartGrid} ref={gridRef}>
        {steps.map((s) => (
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
