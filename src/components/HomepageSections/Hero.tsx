import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import CodeBlock from '@theme/CodeBlock';
import styles from './styles.module.css';

const QUICKSTART_CODE = `import { vv } from 'vali-valid';

const LoginSchema = vv.object({
  email: vv.string().email(),
  password: vv.string().minLength(8),
});

const result = LoginSchema.safeParse({ email: 'bad', password: '123' });
if (!result.success) {
  console.log(result.error.flatten());
  // { email: ['Does not have email format.'], password: [...] }
}`;

export default function Hero(): ReactNode {
  return (
    <header className={styles.hero}>
      <div className={styles.heroInner}>
        <div className={styles.heroCopy}>
          <span className={styles.versionPill}>v4.7.4 · 60+ validators · 0 deps</span>
          <h1 className={styles.heroTitle}>
            Vali<span className={styles.heroTitleAccent}>-Valid</span>
          </h1>
          <p className={styles.heroTagline}>
            Schema validation for TypeScript — a Zod-style API, 4 first-party frontend adapters,
            6 first-party server adapters, zero runtime dependencies.
          </p>
          <div className={styles.frameworkBadges}>
            <Link to="/docs/adapters/react/guides/quickstart" className={styles.badge}>React</Link>
            <Link to="/docs/adapters/vue/guides/quickstart" className={styles.badge}>Vue</Link>
            <Link to="/docs/adapters/svelte/guides/quickstart" className={styles.badge}>Svelte</Link>
            <Link to="/docs/adapters/angular/guides/quickstart" className={styles.badge}>Angular</Link>
            <Link to="/docs/core/guides/server-adapters" className={styles.badge}>Node</Link>
          </div>
          <div className={styles.heroCtas}>
            <Link className={styles.ctaPrimary} to="/docs/getting-started">
              Get Started →
            </Link>
            <Link className={styles.ctaSecondary} href="https://www.npmjs.com/package/vali-valid">
              npm package
            </Link>
          </div>
          <div className={styles.installBox}>
            <code>npm install vali-valid</code>
          </div>
        </div>
        <div className={styles.heroCode}>
          <CodeBlock language="ts" title="login.ts">
            {QUICKSTART_CODE}
          </CodeBlock>
        </div>
      </div>
    </header>
  );
}
