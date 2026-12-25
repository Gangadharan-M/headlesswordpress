export default function contact() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <p className="eyebrow light">Get in touch</p>
          <h1>Questions or feedback?</h1>
          <p>We would love to hear what you are learning and building.</p>
        </div>
      </section>
      <section className="section">
        <div className="container contact-panel">
          <div>
            <p className="eyebrow">Contact</p>
            <h2>Start a conversation.</h2>
          </div>
          <div>
            <p>
              This project currently uses a static contact page. Connect your
              preferred email service or form provider before publishing.
            </p>
            <a href="mailto:hello@example.com" className="button button-primary">
              Send an email
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
