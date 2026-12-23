import Nav from '@/components/Nav';
import Footer from '@/components/Footer';

export default function LegalPage({ title, updated, children }) {
  return (
    <>
      <Nav active="" />
      <article className="legal">
        <h1>{title}</h1>
        <p className="meta">Last updated: {updated}</p>
        {children}
      </article>
      <Footer />
    </>
  );
}
