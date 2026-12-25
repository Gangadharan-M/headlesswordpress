import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div>
          <Link href="/" className="footer-brand">DevJournal</Link>
          <p>Practical guides for modern developers.</p>
        </div>
        <div className="footer-links">
          <Link href="/blogs">Articles</Link>
          <Link href="/about">About</Link>
          <Link href="/contact">Contact</Link>
        </div>
        <p className="copyright">
          © {new Date().getFullYear()} DevJournal. Built with Next.js and WordPress.
        </p>
      </div>
    </footer>
  );
}
