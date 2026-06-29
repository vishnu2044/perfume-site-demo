import { useEffect, useRef } from 'react';

const boutiques = [
  {
    city: 'Dubai',
    location: 'The Dubai Mall, Fashion Avenue',
    hours: 'Daily 10:00 AM – 10:00 PM',
    phone: '+971 4 123 4567',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCw4lLKFJQK1pGgsTUbszmCbIdaznIE4lfjBRmLxZWLt-4GOCWcw1mVYgBb2FAO-42mfHx4HWJH3PqF52PeRoGvh_QJ3D8KsEM5JUeChsGs7hdFAHwDwDWlZZIRIzqpQN20huG6iS2yQb7PlQnuiv1r3_oiDCQWRv41mnPABCOltTm0FnWRY4cN6aXGkovf4o9emMhhY4x4j7SyYNL7zzL2F3-JhsKVLbMhdYuuD2p9uFI0UyKAlbcFocs9ed4n6jb-vBdvAdSAJ2hI',
    flagship: true,
  },
  {
    city: 'London',
    location: 'Mayfair, Bond Street',
    hours: 'Mon–Sat 10:00 AM – 8:00 PM',
    phone: '+44 20 7123 4567',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCVMXoLxhHOz0zO1a_fwcFG5BamEcbs_UAf5g8LQIdehnbpKmvwLVd3rKBBkwviZdpeYRAZwY4rpEI3yysPhnnkW0uBPn3vnWUaSN5hhHGjQUjFNITwBRJuQkFNrJc1eQvcYviEepRZxIBhAQwo94z0JemaNhR7Wt5_6QL5Pl_2_Ynr-LqW7LIqEKYUPhwe7MS1qh43ZmZ9Oc0ASueWM3xxXKbylHyrCVTozmsG4oV0XX8aIiRGWMX_PirZBYkuV0gKmML7PyRIg8f1',
    flagship: false,
  },
  {
    city: 'Paris',
    location: 'Avenue Montaigne',
    hours: 'Mon–Sat 10:00 AM – 7:00 PM',
    phone: '+33 1 23 45 67 89',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAc9bLH4Z2yyf0Qk3Al1Rg9kgBolROGRLsqr_7Am8wngKaluEe_f5VAy9zoq-Dn71ANatDrVZX5gNO-czgd-Sc17R3XLjByAZjhcc2ysJKTrz3f3wrzsxEtsldGyEK8lgEO_np78oqnfF0qN1YU3duHERyQy4uCi3fxhrl3ECY4O3UX4cCUXYgUYyymMJWeWc1dEGQnqpvJa-cqRiczQW5zr09K7ttgpEbUYoHLL1bYxrJvKSZ0lksd3Ijhad9oaU3BDmwc4t3HoPTj',
    flagship: false,
  },
];

export default function BoutiquesPage() {
  const cursorRef = useRef(null);

  // Custom cursor
  useEffect(() => {
    const cursor = cursorRef.current;
    if (!cursor) return;

    const handleMouseMove = (e) => {
      cursor.style.left = e.clientX + 'px';
      cursor.style.top = e.clientY + 'px';
    };

    document.addEventListener('mousemove', handleMouseMove);
    return () => document.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Stagger reveal on scroll
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = document.querySelectorAll('.stagger-item');
    elements.forEach((el) => observer.observe(el));

    return () => {
      elements.forEach((el) => observer.unobserve(el));
    };
  }, []);

  return (
    <>
      <div className="custom-cursor" ref={cursorRef} />

      <div className="pt-32">
        {/* Hero Section */}
        <section className="px-margin-mobile md:px-margin-desktop mb-section-gap">
          <div className="asymmetric-grid gap-gutter">
            <div className="col-span-12 lg:col-span-5 flex flex-col justify-center stagger-item">
              <span className="text-primary font-label text-label-sm tracking-[0.2em] uppercase mb-4">
                Our Presence
              </span>
              <h1 className="font-display text-display-lg mb-8 text-on-surface leading-[1.1]">
                Sanctuaries of Fragrance
              </h1>
              <p className="font-body text-body-lg text-on-surface-variant max-w-md mb-10">
                Step into our world of liquid gold. Each boutique is designed as a sensory vault,
                preserving the ancient traditions of oud in a contemporary architectural frame.
              </p>
            </div>
            <div className="col-span-12 lg:col-span-7 h-[70vh] relative stagger-item" style={{ transitionDelay: '0.2s' }}>
              <img
                alt="Luxurious boutique interior"
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000 ease-in-out"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCwzujqCmfVPEsoyG_aQrGV7Av65BD-WZtn8qG7Zo0evnNi2vrk8rWcgP7rpXA08EyPOxw0CzOcmLDapGcKfU2TKFl58_H3s7YszBnyRwHwK5j_buWNhhsrkWP2XyrTGc6bl6BWcJQUjhQtK9QS-rXsoBeUA6v9fiy0oryTWdGCzhTDqOLx4ixZvvBOiSZ7NjLTHO4sCAIigB_4fteFSHD9mcMEhcxT6WAk8pQeGbyO4W90a114A0a6udp8Xb1tpC5ff28EyCzP2I2n"
              />
              <div className="absolute bottom-10 left-10 p-6 luxury-glass border border-primary/20 max-w-xs">
                <p className="text-primary font-label text-label-sm uppercase tracking-widest mb-2">
                  Flagship Experience
                </p>
                <p className="text-on-surface text-body-md">
                  Immerse yourself in the scent of heritage within our meticulously curated spaces.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Boutiques Grid */}
        <section className="px-margin-mobile md:px-margin-desktop mb-section-gap">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 stagger-item">
            <div>
              <span className="font-label text-label-sm uppercase tracking-widest text-primary mb-4 block">
                Global Presence
              </span>
              <h2 className="font-headline text-headline-lg text-on-surface">Our Boutiques</h2>
            </div>
            <p className="font-body text-body-md text-on-surface-variant max-w-sm mt-4 md:mt-0">
              Visit our world-class spaces designed to immerse you in the art of oud.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
            {boutiques.map((boutique, index) => (
              <div
                key={boutique.city}
                className="group stagger-item"
                style={{ transitionDelay: `${index * 0.15}s` }}
              >
                <div className="relative h-[400px] overflow-hidden mb-8">
                  <img
                    alt={`${boutique.city} boutique`}
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                    src={boutique.image}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-surface/80 via-transparent to-transparent" />
                  {boutique.flagship && (
                    <div className="absolute top-6 left-6 px-4 py-2 bg-primary text-on-primary font-label text-label-sm uppercase tracking-widest">
                      Flagship
                    </div>
                  )}
                </div>
                <h3 className="font-headline text-headline-md text-primary mb-2">
                  {boutique.city}
                </h3>
                <p className="font-body text-body-md text-on-surface-variant mb-2">
                  {boutique.location}
                </p>
                <div className="flex items-center gap-2 text-on-surface-variant/60 mb-2">
                  <span className="material-symbols-outlined text-[16px]">schedule</span>
                  <p className="font-label text-label-sm">{boutique.hours}</p>
                </div>
                <div className="flex items-center gap-2 text-on-surface-variant/60">
                  <span className="material-symbols-outlined text-[16px]">call</span>
                  <p className="font-label text-label-sm">{boutique.phone}</p>
                </div>
                <a
                  className="inline-flex items-center gap-2 text-primary font-label text-label-sm uppercase tracking-widest mt-6 group/link"
                  href="#"
                >
                  Get Directions
                  <span className="w-8 h-px bg-primary transition-all duration-300 group-hover/link:w-14" />
                </a>
              </div>
            ))}
          </div>
        </section>

        {/* Private Consultation CTA */}
        <section className="bg-surface-container py-section-gap border-y border-outline-variant/10">
          <div className="max-w-[1440px] mx-auto px-margin-mobile md:px-margin-desktop">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
              <div className="stagger-item">
                <span className="material-symbols-outlined text-5xl text-primary mb-8 block">
                  workspace_premium
                </span>
                <h2 className="font-headline text-headline-lg text-on-surface mb-6">
                  Private Consultation
                </h2>
                <p className="font-body text-body-lg text-on-surface-variant mb-8 leading-relaxed">
                  Experience bespoke fragrance creation in the privacy of our VIP suites. Our master
                  perfumers will guide you through a personalized journey to craft your signature
                  scent.
                </p>
                <div className="grid grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <p className="font-headline text-headline-md text-primary">90 min</p>
                    <p className="font-label text-label-sm text-on-surface-variant uppercase">
                      Session Duration
                    </p>
                  </div>
                  <div className="space-y-2">
                    <p className="font-headline text-headline-md text-primary">Bespoke</p>
                    <p className="font-label text-label-sm text-on-surface-variant uppercase">
                      Your Signature Blend
                    </p>
                  </div>
                </div>
              </div>

              {/* Inquiry Form */}
              <div className="bg-surface p-12 border border-outline-variant/10 stagger-item" style={{ transitionDelay: '0.2s' }}>
                <h3 className="font-headline text-headline-md text-on-surface mb-8">
                  Book an Appointment
                </h3>
                <form
                  className="space-y-8"
                  onSubmit={(e) => e.preventDefault()}
                >
                  <div>
                    <label className="font-label text-label-sm text-on-surface-variant uppercase tracking-widest block mb-3">
                      Full Name
                    </label>
                    <input
                      className="input-underline w-full py-3 text-on-surface placeholder:text-on-surface-variant/40"
                      placeholder="Your full name"
                      type="text"
                    />
                  </div>
                  <div>
                    <label className="font-label text-label-sm text-on-surface-variant uppercase tracking-widest block mb-3">
                      Email Address
                    </label>
                    <input
                      className="input-underline w-full py-3 text-on-surface placeholder:text-on-surface-variant/40"
                      placeholder="your@email.com"
                      type="email"
                    />
                  </div>
                  <div>
                    <label className="font-label text-label-sm text-on-surface-variant uppercase tracking-widest block mb-3">
                      Preferred Boutique
                    </label>
                    <select className="input-underline w-full py-3 text-on-surface bg-transparent">
                      <option value="" className="bg-surface">Select a boutique</option>
                      <option value="dubai" className="bg-surface">Dubai — The Dubai Mall</option>
                      <option value="london" className="bg-surface">London — Bond Street</option>
                      <option value="paris" className="bg-surface">Paris — Avenue Montaigne</option>
                    </select>
                  </div>
                  <div>
                    <label className="font-label text-label-sm text-on-surface-variant uppercase tracking-widest block mb-3">
                      Message
                    </label>
                    <textarea
                      className="input-underline w-full py-3 text-on-surface placeholder:text-on-surface-variant/40 resize-none"
                      placeholder="Tell us about your fragrance preferences..."
                      rows="3"
                    />
                  </div>
                  <button className="w-full py-5 bg-primary text-on-primary-container font-label text-label-sm uppercase tracking-widest font-bold golden-glow transition-all duration-500 flex justify-center items-center gap-4 group">
                    Request Consultation
                    <span className="material-symbols-outlined transition-transform group-hover:translate-x-2">
                      arrow_forward
                    </span>
                  </button>
                  <p className="text-center font-label text-label-sm text-on-surface-variant/50">
                    We respond to all inquiries within 24 hours.
                  </p>
                </form>
              </div>
            </div>
          </div>
        </section>

        {/* Atmosphere Quote */}
        <section className="py-section-gap text-center px-margin-mobile md:px-margin-desktop">
          <div className="max-w-3xl mx-auto stagger-item">
            <span className="material-symbols-outlined text-6xl text-primary/20 mb-8 block">
              format_quote
            </span>
            <blockquote className="font-headline text-headline-lg italic text-on-surface leading-relaxed mb-8">
              "A boutique is not just a store. It is a sanctuary where the ancient art of oud meets
              the modern spirit of luxury."
            </blockquote>
            <div className="flex items-center justify-center gap-4">
              <div className="h-[1px] w-12 bg-primary/40" />
              <cite className="font-label text-label-sm uppercase tracking-[0.3em] text-primary not-italic">
                Oud Al Hera
              </cite>
              <div className="h-[1px] w-12 bg-primary/40" />
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
