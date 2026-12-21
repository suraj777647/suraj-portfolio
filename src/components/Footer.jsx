import { ArrowUp, Code2 } from 'lucide-react';
import SocialLinks from './SocialLinks';
import { personalInfo } from '../data/personalInfo';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <a href="#hero" className="footer__logo-link">
            <span className="navbar__logo navbar__logo--sm">{personalInfo.initials}</span>
            <span className="footer__name">{personalInfo.name}</span>
          </a>
          <p className="footer__tagline">{personalInfo.tagline}</p>
        </div>

        <nav className="footer__links" aria-label="Footer navigation">
          {personalInfo.navLinks.slice(0, 5).map((link) => (
            <a key={link.href} href={link.href} className="footer__link">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="footer__right">
          <SocialLinks includeContact />
          <a href="#hero" className="footer__top-btn" aria-label="Back to top" title="Back to top">
            <ArrowUp size={16} aria-hidden="true" />
          </a>
        </div>
      </div>

      <div className="footer__bottom">
        <div className="container footer__bottom-inner">
          <p>© {currentYear} {personalInfo.name}. All rights reserved.</p>
          <p className="footer__built">
            <Code2 size={14} aria-hidden="true" />
            Built with React.js, Vite &amp; CSS3
          </p>
        </div>
      </div>
    </footer>
  );
}
