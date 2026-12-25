import Link from 'next/link';
import BlogCollection from '../components/BlogCollection';
import CategoryNavigation from '../components/CategoryNavigation';
import RandomPost from '../components/RandomPost';

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="eyebrow light">Developer learning, simplified</p>
            <h1>Learn the concepts behind modern development.</h1>
            <p className="hero-intro">
              Clear, practical guides covering frontend, backend, databases,
              DevOps, security, and the tools developers use every day.
            </p>
            <div className="hero-actions">
              <Link href="/blogs" className="button button-primary">
                Browse articles
              </Link>
              <Link href="/about" className="button button-secondary">
                About the journal
              </Link>
            </div>
          </div>
          <div className="hero-visual" aria-hidden="true">
            <span className="code-line code-line-one">const idea = "build";</span>
            <span className="code-line code-line-two">learn → practice → ship</span>
            <span className="code-line code-line-three">// practical developer guides</span>
          </div>
        </div>
      </section>

      <section className="trust-strip">
        <div className="container trust-grid">
          <div><strong>Practical</strong><span>Examples first</span></div>
          <div><strong>Modern</strong><span>Current workflows</span></div>
          <div><strong>Focused</strong><span>Clear explanations</span></div>
        </div>
      </section>

      <CategoryNavigation title="Explore developer topics" />
      <RandomPost />

      <BlogCollection
        pageSize={6}
        title="Fresh from the journal"
        intro="The latest guides and explanations from the WordPress content library."
      />
    </>
  );
}
