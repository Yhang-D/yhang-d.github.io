import Layout from '@theme/Layout';

export default function SectionPage({title}) {
  return (
    <Layout title={title}>
      <main className="section-page">
        <h1>{title}</h1>
      </main>
    </Layout>
  );
}