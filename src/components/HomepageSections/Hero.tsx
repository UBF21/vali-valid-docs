import type {ReactNode} from 'react';
import {useState} from 'react';
import Link from '@docusaurus/Link';
import Translate, {translate} from '@docusaurus/Translate';
import CodeBlock from '@theme/CodeBlock';
import ParticleField from './ParticleField';
import styles from './styles.module.css';

// Schema code stays in English — code identifiers/keywords are conventionally
// untranslated (see i18n/es/.../core-concepts.md precedent). Only the
// comment's prose and the error-message STRING content (user-facing copy,
// not a code identifier) flip to Spanish per locale.
function buildQuickstartCode(): string {
  const comment = translate({
    id: 'homepage.hero.code.comment',
    message: "// { email: ['Does not have email format.'], password: [...] }",
    description:
      'Comment line inside the hero code panel showing the shape of a validation error (translate the error message text, keep it as a JS comment)',
  });
  return `import { vv } from 'vali-valid';

const LoginSchema = vv.object({
  email: vv.string().email(),
  password: vv.string().minLength(8),
});

const result = LoginSchema.safeParse({ email: 'bad', password: '123' });
if (!result.success) {
  console.log(result.error.flatten());
  ${comment}
}`;
}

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
      {copied ? (
        <Translate id="homepage.hero.copyButton.copied" description="Hero copy-button label after a successful copy">
          ✓ Copied
        </Translate>
      ) : (
        <Translate id="homepage.hero.copyButton.copy" description="Hero copy-button default label">
          ⧉ Copy
        </Translate>
      )}
    </button>
  );
}

function HeroCopy(): ReactNode {
  return (
    <div className={`${styles.heroCopy} ${styles.fadeInUp}`}>
      <span className={styles.versionPill}>
        <Translate id="homepage.hero.versionPill" description="Hero version/stat pill, e.g. 'v4.7.4 · 60+ validators · 0 deps'">
          v4.7.4 · 60+ validators · 0 deps
        </Translate>
      </span>
      <h1 className={styles.heroTitle}>
        Vali<span className={styles.heroTitleAccent}>-Valid</span>
      </h1>
      <p className={styles.heroTagline}>
        <Translate id="homepage.hero.tagline" description="Hero tagline on the homepage">
          Schema validation for TypeScript — a Zod-style API, 4 first-party frontend adapters,
          6 first-party server adapters, zero runtime dependencies.
        </Translate>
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
          <Translate id="homepage.hero.cta.getStarted" description="Hero primary CTA button">
            Get Started →
          </Translate>
        </Link>
        <Link className={styles.ctaSecondary} href="https://www.npmjs.com/package/vali-valid">
          <Translate id="homepage.hero.cta.npmPackage" description="Hero secondary CTA button linking to the npm package">
            npm package
          </Translate>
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
  const quickstartCode = buildQuickstartCode();
  const errorMessage = translate({
    id: 'homepage.hero.code.errorMessage',
    message: 'Does not have email format.',
    description: 'Error-message string shown in the hero error callout under the code panel (matches the email validator message)',
  });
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
          <CopyButton text={quickstartCode} />
        </div>
        <CodeBlock language="ts">{quickstartCode}</CodeBlock>
      </div>
      <div className={styles.errorCallout}>
        <span className={styles.errorDot} />
        <code>errors.email → [&quot;{errorMessage}&quot;]</code>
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
