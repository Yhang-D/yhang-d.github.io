import {useEffect, useRef} from 'react';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import Layout from '@theme/Layout';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import siteSections from '../siteSections';
import styles from './index.module.css';

const revealedSections = new Set();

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
          revealedSections.add(entry.target.dataset.section);
          entry.target.setAttribute('data-revealed', '');
          observer.unobserve(entry.target);
        }
      }
    }, {rootMargin: '0px 0px -9% 0px'});

    for (const section of sections.children) {
      if (revealedSections.has(section.dataset.section) ||
          section.getBoundingClientRect().top < window.innerHeight) {
        revealedSections.add(section.dataset.section);
        section.setAttribute('data-revealed', '');
      } else {
        observer.observe(section);
      }
    }
    sections.setAttribute('data-reveal-ready', '');

    return () => {
      observer.disconnect();
      sections.removeAttribute('data-reveal-ready');
    };
  }, []);

  function scrollToSections(event) {
    if (event.detail === 0 || event.altKey || event.ctrlKey ||
        event.metaKey || event.shiftKey ||
        window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    event.preventDefault();
    sectionsRef.current.scrollIntoView({behavior: 'smooth'});
  }

  return (
    <Layout>
      <main className={styles.home}>
        <section className={styles.hero} aria-labelledby="home-title">
          <div className={styles.heroContent}>
            <div className={styles.heroCopy}>
              <h1 id="home-title">{siteConfig.title}</h1>
              <a className={styles.explore} href="#sections" onClick={scrollToSections}>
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
            <div key={to} className={styles.section} data-section={to}>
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
