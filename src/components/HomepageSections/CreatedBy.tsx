import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import Translate from '@docusaurus/Translate';
import {siGithub} from 'simple-icons';
import styles from './styles.module.css';

// lucide-react dropped brand/logo icons (github included) — simple-icons is
// already a project dependency for the framework logos on this page, so the
// GitHub mark reuses that instead of a hand-rolled SVG.
function GithubIcon(): ReactNode {
  return (
    <svg viewBox="0 0 24 24" width={20} height={20} fill="currentColor" aria-hidden="true">
      <path d={siGithub.path} />
    </svg>
  );
}

export default function CreatedBy(): ReactNode {
  return (
    <section className={styles.createdBySection}>
      <div className={styles.createdBy}>
        <img
          className={styles.createdByAvatar}
          src="https://github.com/UBF21.png"
          alt="UBF21"
          width={60}
          height={60}
          loading="lazy"
        />
        <div className={styles.createdByBody}>
          <p className={styles.createdByText}>
            <Translate
              id="homepage.createdBy.text"
              description="'Built and maintained by' sentence, with {author} filled in by the Link below"
              values={{
                author: <Link to="https://github.com/UBF21">Felipe Rafael Montenegro Morriberon</Link>,
              }}
            >
              {'Built and maintained by {author}'}
            </Translate>
          </p>
          <Link
            className={styles.createdByLink}
            to="https://github.com/UBF21/Vali-Valid"
            aria-label="UBF21/Vali-Valid on GitHub"
          >
            <GithubIcon />
            UBF21/Vali-Valid
          </Link>
        </div>
      </div>
    </section>
  );
}
