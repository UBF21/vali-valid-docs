import type {ReactNode} from 'react';
import {useState} from 'react';
import Link from '@docusaurus/Link';
import CodeBlock from '@theme/CodeBlock';
import ParticleField from './ParticleField';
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

const INSTALL_COMMAND = 'npm install vali-valid';

function CopyButton({text}: {text: string}): ReactNode {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      className={styles.copyButton}
      onClick={() => {
        navigator.clipboard?.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 1500);
      }}
    >
      {copied ? '✓ Copied' : '⧉ Copy'}
    </button>
  );
}

function HeroCopy(): ReactNode {
  return (
    <div className={`${styles.heroCopy} ${styles.fadeInUp}`}>
      <span className={styles.versionPill}>v4.7.4 · 60+ validators · 0 deps</span>
      <h1 className={styles.heroTitle}>
        Vali<span className={styles.heroTitleAccent}>-Valid</span>
      </h1>
      <p className={styles.heroTagline}>
        Schema validation for TypeScript — a Zod-style API, 4 first-party frontend adapters,
        6 first-party server adapters, zero runtime dependencies.
      </p>
      <div className={styles.frameworkBadges}>
        <Link to="/docs/adapters/react/guides/quickstart" className={styles.badge} data-framework="react">React</Link>
        <Link to="/docs/adapters/vue/guides/quickstart" className={styles.badge} data-framework="vue">Vue</Link>
        <Link to="/docs/adapters/svelte/guides/quickstart" className={styles.badge} data-framework="svelte">Svelte</Link>
        <Link to="/docs/adapters/angular/guides/quickstart" className={styles.badge} data-framework="angular">Angular</Link>
        <Link to="/docs/core/guides/server-adapters" className={styles.badge} data-framework="node">Node</Link>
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
        <code>$ {INSTALL_COMMAND}</code>
        <CopyButton text={INSTALL_COMMAND} />
      </div>
    </div>
  );
}

function HeroCodePanel(): ReactNode {
  return (
    <div className={`${styles.heroCode} ${styles.fadeInUp}`}>
      <div className={styles.codeWindow}>
        <div className={styles.codeWindowHeader}>
          <div className={styles.codeWindowDots}>
            <span className={styles.dotRed} />
            <span className={styles.dotYellow} />
            <span className={styles.dotGreen} />
          </div>
          <span className={styles.codeWindowFilename}>login.ts</span>
          <CopyButton text={QUICKSTART_CODE} />
        </div>
        <CodeBlock language="ts">{QUICKSTART_CODE}</CodeBlock>
      </div>
      <div className={styles.errorCallout}>
        <span className={styles.errorDot} />
        <code>errors.email → [&quot;Does not have email format.&quot;]</code>
      </div>
    </div>
  );
}

export default function Hero(): ReactNode {
  return (
    <header className={styles.hero}>
      <ParticleField />
      <div className={styles.heroInner}>
        <HeroCopy />
        <HeroCodePanel />
      </div>
    </header>
  );
}
