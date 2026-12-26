import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import './NotFoundPage.css';

const QUICK_LINKS = [
  {
    number: '01',
    title: 'About Us',
    description: 'Our Surat heritage, leadership & 1989 story',
    to: '/about',
  },
  {
    number: '02',
    title: 'Business',
    description: 'Home furnishings, shirting & occasion fabrics',
    to: '/business',
  },
  {
    number: '03',
    title: 'Strengths',
    description: 'Weaving technology, quality & partnerships',
    to: '/strengths',
  },
  {
    number: '04',
    title: 'CSR',
    description: 'Resource care & responsible manufacturing',
    to: '/csr',
  },
  {
    number: '05',
    title: 'Contact',
    description: 'Trade enquiries & Surat mill office',
    to: '/contact',
  },
];

export default function NotFoundPage() {
  const { pathname } = useLocation();

  useEffect(() => {
    const previousTitle = document.title;
    document.title = '404 — Page Not Found | Ashima Fabrics';
    return () => {
      document.title = previousTitle;
    };
  }, []);

  return (
    <section className="not-found-page" aria-labelledby="not-found-heading">
      <div className="not-found-watermark tabular" aria-hidden="true">
        404
      </div>

      <div className="container not-found-inner">
        <div className="not-found-hero">
          <span className="eyebrow tabular">Error 404 · Page Not Found</span>
          <h1 id="not-found-heading" className="not-found-title">
            This page is <span className="serif-italic">not on the loom.</span>
          </h1>
          <div className="not-found-path">
            <span>Requested path:</span>
            <code>{pathname}</code>
          </div>
          <p className="lead-copy">
            The link you followed may have been moved, renamed, or does not exist. Return home or
            explore our textile divisions below.
          </p>

          <div className="not-found-actions">
            <Link to="/" className="button button-dark">
              <ArrowLeft size={15} /> Back to Home
            </Link>
            <Link to="/business" className="button button-outline">
              Explore Fabrics <ArrowUpRight size={15} />
            </Link>
          </div>
        </div>

        <div className="not-found-links-wrap">
          <span className="eyebrow not-found-links-label">Continue Exploring</span>
          <nav className="not-found-links" aria-label="Suggested pages">
            {QUICK_LINKS.map((item) => (
              <Link key={item.to} to={item.to} className="not-found-card">
                <div className="not-found-card-top">
                  <span className="tabular">{item.number}</span>
                  <ArrowUpRight size={15} />
                </div>
                <div>
                  <strong>{item.title}</strong>
                  <small>{item.description}</small>
                </div>
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </section>
  );
}
