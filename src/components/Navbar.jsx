import { useEffect, useState } from 'react';
import { Download, Menu, X } from 'lucide-react';
import { personalInfo } from '../data/personalInfo';
import '../styles/Navbar.css';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const sectionIds = ['hero', ...personalInfo.navLinks.map((link) => link.href.slice(1))];
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (sections.length === 0) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen]);

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="container navbar__inner">
        <a
          href="#hero"
          className="navbar__brand"
          onClick={handleLinkClick}
          aria-label="Suraj Kumar Home"
        >
          <span className="navbar__logo">{personalInfo.initials}</span>
          <span className="navbar__brand-text">
            {personalInfo.name}
            <span className="navbar__brand-dot">.</span>
          </span>
        </a>

        <nav className="navbar__nav" aria-label="Primary navigation">
          {personalInfo.navLinks.map((link) => {
            const isActive = activeSection === link.href.slice(1);
            return (
              <a
                key={link.href}
                href={link.href}
                className={`navbar__link ${isActive ? 'navbar__link--active' : ''}`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        <div className="navbar__actions">
          <a
            href={personalInfo.resumeUrl}
            download={personalInfo.resumeFileName}
            className="btn btn--sm btn--primary navbar__resume-btn"
          >
            <Download size={15} aria-hidden="true" />
            <span>Resume</span>
          </a>

          <button
            type="button"
            className="navbar__toggle"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        className={`navbar__mobile ${menuOpen ? 'navbar__mobile--open' : ''}`}
        aria-hidden={!menuOpen}
      >
        <nav className="container navbar__mobile-nav" aria-label="Mobile navigation">
          {personalInfo.navLinks.map((link) => {
            const isActive = activeSection === link.href.slice(1);
            return (
              <a
                key={link.href}
                href={link.href}
                className={`navbar__mobile-link ${
                  isActive ? 'navbar__mobile-link--active' : ''
                }`}
                onClick={handleLinkClick}
                tabIndex={menuOpen ? 0 : -1}
              >
                {link.label}
              </a>
            );
          })}
          <a
            href={personalInfo.resumeUrl}
            download={personalInfo.resumeFileName}
            className="btn btn--primary navbar__mobile-resume"
            onClick={handleLinkClick}
            tabIndex={menuOpen ? 0 : -1}
          >
            <Download size={16} aria-hidden="true" />
            <span>Download Resume</span>
          </a>
        </nav>
      </div>
    </header>
  );
}
