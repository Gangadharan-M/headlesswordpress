export default function about() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <p className="eyebrow light">About DevJournal</p>
          <h1>Learn development without the noise.</h1>
          <p>Clear explanations for developers at every stage of their journey.</p>
        </div>
      </section>
      <section className="section">
        <div className="container content-grid">
          <div>
            <p className="eyebrow">Our approach</p>
            <h2>Practical knowledge, explained clearly.</h2>
          </div>
          <div className="prose">
            <p>
              DevJournal turns complex technical topics into approachable guides.
              Every article is designed to help you understand the idea, see where
              it fits, and use it in real projects.
            </p>
            <p>
              The content is managed in WordPress and delivered through a fast
              Next.js frontend, giving the site the flexibility of a CMS with the
              speed of a modern web application.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
