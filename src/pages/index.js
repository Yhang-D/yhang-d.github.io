import {useEffect, useRef} from 'react';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import Layout from '@theme/Layout';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import siteSections from '../siteSections';
import styles from './index.module.css';

export default function Home() {
  const avatar = useBaseUrl('/img/avatar.jpg');
  const {siteConfig} = useDocusaurusContext();
  const sectionsRef = useRef(null);

  useEffect(() => {
    if (!('IntersectionObserver' in window)) {
      return;
    }

    const sections = sectionsRef.current;
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.setAttribute('data-revealed', '');
          observer.unobserve(entry.target);
        }
      }
    }, {rootMargin: '0px 0px -9% 0px'});

    sections.setAttribute('data-reveal-ready', '');
    for (const section of sections.children) {
      observer.observe(section);
    }

    return () => {
      observer.disconnect();
      sections.removeAttribute('data-reveal-ready');
    };
  }, []);

  return (
    <Layout>
      <main className={styles.home}>
        <section className={styles.hero} aria-labelledby="home-title">
          <div className={styles.heroContent}>
            <div className={styles.heroCopy}>
              <h1 id="home-title">{siteConfig.title}</h1>
              <a className={styles.explore} href="#sections">
                浏览栏目
              </a>
            </div>
            <div className={styles.portraitStage}>
              <div className={styles.portraitFrame}>
                <img
                  className={styles.portrait}
                  src={avatar}
                  alt="个人头像"
                  width="519"
                  height="566"
                  fetchPriority="high"
                />
              </div>
            </div>
          </div>
        </section>
        <nav
          ref={sectionsRef}
          id="sections"
          className={styles.sections}
          aria-label="网站栏目">
          {siteSections.map(({label, to}) => (
            <div key={to} className={styles.section}>
              <Link to={to} className={styles.sectionLink}>
                {label}
              </Link>
            </div>
          ))}
        </nav>
      </main>
    </Layout>
  );
}
