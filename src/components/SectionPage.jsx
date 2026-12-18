import Layout from '@theme/Layout';

export default function SectionPage({title, children}) {
  return (
    <Layout title={title}>
      <main className="section-page">
        <h1>{title}</h1>
        {children}
      </main>
    </Layout>
  );
}
