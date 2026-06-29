import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/collections', label: 'Collections' },
  { to: '/our-story', label: 'Our Story' },
  { to: '/boutiques', label: 'Boutiques' },
  { to: '/art-of-oud', label: 'The Art of Oud' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location]);

  const isActive = (path) => {
    if (path === '/' && location.pathname === '/') return true;
    if (path !== '/' && location.pathname.startsWith(path)) return true;
    if (path === '/collections' && location.pathname.startsWith('/product/')) return true;
    return false;
  };

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 flex justify-between items-center px-5 md:px-margin-desktop backdrop-blur-xl border-b border-primary/10 shadow-sm transition-all duration-500 ease-out ${
        scrolled
          ? 'py-4 bg-surface/95'
          : 'py-6 bg-surface/80'
      }`}
    >
      {/* Logo */}
      <div className="flex items-center gap-8">
        <Link to="/">
          <img
            alt="Oud Al Hera"
            className="h-12 w-auto"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuC-UcEN7tRMJC7LrnDpLQhq13hJ60yO57t-7z6yg18NpHG1jZGHJKjsNwlsKCUdpzuERxySJbCTeoYdQYiXJN-ljZrZQYjKh0N1Zk1dscXgfSPTqxWF2eg12GjOXyRMVSO_7lbxbCXhfr-jrjbkRsJ45GwJN2NRSE8hPy5rE8h5eiOCFR9aLHzGccnRfy0spbBTIFY1UL9x7Yg7ASLo188kI7IT2RBZgZOMe1JRKB5BA1KFKi_1JQRKJ4_MM87B9QsiOG6VifPlbDOk"
          />
        </Link>
      </div>

      {/* Desktop Nav */}
      <nav className="hidden md:flex gap-10 font-label text-label-sm uppercase tracking-widest">
        {navLinks.map((link) => (
          <Link
            key={link.to}
            to={link.to}
            className={`transition-all duration-300 ${
              isActive(link.to)
                ? 'text-primary border-b border-primary pb-1'
                : 'text-on-surface-variant hover:text-primary'
            }`}
          >
            {link.label}
          </Link>
        ))}
      </nav>

      {/* Icon Buttons */}
      <div className="flex items-center gap-6 text-primary">
        <button className="material-symbols-outlined hover:scale-110 transition-transform hidden md:block">
          search
        </button>
        <button className="material-symbols-outlined hover:scale-110 transition-transform">
          person
        </button>
        <button className="material-symbols-outlined hover:scale-110 transition-transform">
          shopping_bag
        </button>
        {/* Mobile menu toggle */}
        <button
          className="material-symbols-outlined md:hidden hover:scale-110 transition-transform"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? 'close' : 'menu'}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="absolute top-full left-0 w-full bg-surface/95 backdrop-blur-xl border-b border-primary/10 md:hidden">
          <nav className="flex flex-col p-6 gap-6 font-label text-label-sm uppercase tracking-widest">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`transition-all duration-300 ${
                  isActive(link.to)
                    ? 'text-primary border-b border-primary pb-1 w-fit'
                    : 'text-on-surface-variant hover:text-primary'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
