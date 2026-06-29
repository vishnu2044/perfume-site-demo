import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="w-full py-section-gap px-5 md:px-margin-desktop bg-surface-container border-t border-outline-variant/10 grid grid-cols-1 md:grid-cols-4 gap-gutter transition-all duration-300">
      {/* Brand */}
      <div className="md:col-span-1">
        <Link to="/">
          <h3 className="font-headline text-headline-lg text-primary mb-6">Oud Al Hera</h3>
        </Link>
        <p className="font-body text-body-md text-on-surface-variant mb-8">
          Heritage. Opulence. Sensory Depth.
        </p>
        <div className="flex gap-4">
          <a
            className="w-10 h-10 rounded-full border border-outline-variant/30 flex items-center justify-center text-on-surface-variant hover:text-primary hover:border-primary transition-all"
            href="#"
          >
            <span className="material-symbols-outlined text-xl">public</span>
          </a>
          <a
            className="w-10 h-10 rounded-full border border-outline-variant/30 flex items-center justify-center text-on-surface-variant hover:text-primary hover:border-primary transition-all"
            href="#"
          >
            <span className="material-symbols-outlined text-xl">share</span>
          </a>
          <a
            className="w-10 h-10 rounded-full border border-outline-variant/30 flex items-center justify-center text-on-surface-variant hover:text-primary hover:border-primary transition-all"
            href="#"
          >
            <span className="material-symbols-outlined text-xl">mail</span>
          </a>
        </div>
      </div>

      {/* Heritage Links */}
      <div>
        <h4 className="font-label text-label-sm uppercase tracking-widest text-primary mb-6">
          The Brand
        </h4>
        <ul className="space-y-4">
          <li>
            <Link
              className="text-on-surface-variant hover:text-primary underline underline-offset-8 decoration-primary/30 transition-all duration-300"
              to="/our-story"
            >
              Heritage
            </Link>
          </li>
          <li>
            <Link
              className="text-on-surface-variant hover:text-primary underline underline-offset-8 decoration-primary/30 transition-all duration-300"
              to="/art-of-oud"
            >
              The Art of Oud
            </Link>
          </li>
          <li>
            <a
              className="text-on-surface-variant hover:text-primary underline underline-offset-8 decoration-primary/30 transition-all duration-300"
              href="#"
            >
              Sustainability
            </a>
          </li>
        </ul>
      </div>

      {/* Customer Care */}
      <div>
        <h4 className="font-label text-label-sm uppercase tracking-widest text-primary mb-6">
          Customer Care
        </h4>
        <ul className="space-y-4">
          <li>
            <Link
              className="text-on-surface-variant hover:text-primary underline underline-offset-8 decoration-primary/30 transition-all duration-300"
              to="/boutiques"
            >
              Boutique Finder
            </Link>
          </li>
          <li>
            <a
              className="text-on-surface-variant hover:text-primary underline underline-offset-8 decoration-primary/30 transition-all duration-300"
              href="#"
            >
              Shipping &amp; Returns
            </a>
          </li>
          <li>
            <a
              className="text-on-surface-variant hover:text-primary underline underline-offset-8 decoration-primary/30 transition-all duration-300"
              href="#"
            >
              Contact Us
            </a>
          </li>
        </ul>
      </div>

      {/* Newsletter */}
      <div>
        <h4 className="font-label text-label-sm uppercase tracking-widest text-primary mb-6">
          Newsletter
        </h4>
        <p className="font-body text-body-md text-on-surface-variant/70 mb-6">
          Join our inner circle for exclusive previews.
        </p>
        <form className="relative group" onSubmit={(e) => e.preventDefault()}>
          <input
            className="w-full bg-transparent border-0 border-b border-primary/30 py-2 focus:outline-none focus:border-primary transition-all text-on-surface placeholder:text-on-surface-variant/30"
            placeholder="Your Email"
            type="email"
          />
          <button
            className="absolute right-0 bottom-2 text-primary material-symbols-outlined"
            type="submit"
          >
            arrow_forward
          </button>
        </form>
      </div>

      {/* Bottom Bar */}
      <div className="md:col-span-4 border-t border-primary/5 pt-12 mt-12 flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="font-body text-body-md text-on-surface-variant/50">
          © 2024 Oud Al Hera. Every Bottle Holds A Memory.
        </p>
        <div className="flex gap-8 font-label text-[10px] uppercase tracking-widest text-on-surface-variant/50">
          <a className="hover:text-primary transition-colors" href="#">
            Privacy Policy
          </a>
          <a className="hover:text-primary transition-colors" href="#">
            Terms of Service
          </a>
        </div>
      </div>
    </footer>
  );
}
