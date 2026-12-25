import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import Logo from './Logo.jsx';

const LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Features', href: '#features' },
  { label: 'Accessibility', href: '#accessibility' },
];

export default function Navbar({ onLogin }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggleRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!open) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [open]);

  const closeMenu = () => setOpen(false);

  const handleMobileLogin = () => {
    setOpen(false);
    onLogin();
  };

  return (
    <header className={`nav ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="container nav__inner">
        <a
          className="brand"
          href="#top"
          aria-label="AccessClass, back to top"
          onClick={closeMenu}
        >
          <Logo className="brand__mark" />
          <span className="brand__text">
            <span className="brand__name">ACCESSCLASS</span>
            <span className="brand__tagline">Learning. Accessible for all.</span>
          </span>
        </a>

        <nav className="nav__desktop" aria-label="Primary">
          <ul className="nav__links">
            {LINKS.map((link) => (
              <li key={link.href}>
                <a className="nav__link" href={link.href}>
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <button type="button" className="nav__link nav__link--button" onClick={onLogin}>
                Login
              </button>
            </li>
            <li>
              <a className="btn btn--dark nav__cta" href="#get-started">
                Get Started
                <ArrowUpRight size={15} strokeWidth={1.9} aria-hidden="true" />
              </a>
            </li>
          </ul>
        </nav>

        <button
          ref={toggleRef}
          type="button"
          className="nav__toggle"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? (
            <X size={18} strokeWidth={1.8} aria-hidden="true" />
          ) : (
            <Menu size={18} strokeWidth={1.8} aria-hidden="true" />
          )}
          <span>{open ? 'Close' : 'Menu'}</span>
        </button>
      </div>

      <div id="mobile-menu" className="nav__mobile" hidden={!open}>
        <nav aria-label="Mobile">
          <ul className="nav__mobile-list">
            {LINKS.map((link, index) => (
              <li key={link.href}>
                <a className="nav__mobile-link" href={link.href} onClick={closeMenu}>
                  <span className="nav__mobile-num" aria-hidden="true">
                    {`0${index + 1}`}
                  </span>
                  {link.label}
                  <ArrowUpRight size={18} strokeWidth={1.5} aria-hidden="true" />
                </a>
              </li>
            ))}
            <li>
              <button type="button" className="nav__mobile-link" onClick={handleMobileLogin}>
                <span className="nav__mobile-num" aria-hidden="true">
                  04
                </span>
                Login
                <ArrowUpRight size={18} strokeWidth={1.5} aria-hidden="true" />
              </button>
            </li>
          </ul>
        </nav>
        <a className="btn btn--dark nav__mobile-cta" href="#get-started" onClick={closeMenu}>
          Get Started
          <ArrowUpRight size={16} strokeWidth={1.9} aria-hidden="true" />
        </a>
      </div>
    </header>
  );
}