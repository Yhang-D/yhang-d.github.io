import useBaseUrl from '@docusaurus/useBaseUrl';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import SectionPage from '../components/SectionPage';
import styles from './about.module.css';

export default function About() {
  const avatar = useBaseUrl('/img/avatar.jpg');
  const {siteConfig} = useDocusaurusContext();

  return (
    <SectionPage title="关于">
      <article className={styles.profile} aria-labelledby="profile-name">
        <img className={styles.avatar} src={avatar} alt="" width="519" height="566" />
        <div className={styles.details}>
          <h2 id="profile-name">{siteConfig.title}</h2>
          <p>电子科技大学 · 计算机 · 2026级</p>
          <a className={styles.github} href="https://github.com/Yhang-D">GitHub</a>
        </div>
      </article>
    </SectionPage>
  );
}
