import { useState, useEffect, useRef } from 'react';

export default function ProductPage() {
  const [giftWrap, setGiftWrap] = useState(false);
  const revealRefs = useRef([]);

  // Intersection Observer for reveal animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('active');
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = document.querySelectorAll('.reveal');
    elements.forEach((el) => observer.observe(el));

    return () => {
      elements.forEach((el) => observer.unobserve(el));
    };
  }, []);

  return (
    <div className="pt-24">
      {/* Hero Product Section */}
      <section className="grid grid-cols-1 lg:grid-cols-2 min-h-screen items-center px-margin-mobile md:px-margin-desktop gap-gutter mb-section-gap">
        <div className="relative h-[80vh] flex items-center justify-center fade-in">
          <div className="absolute inset-0 bg-surface-container rounded-lg overflow-hidden border border-primary/10 shadow-2xl">
            <img
              className="w-full h-full object-cover object-center opacity-90 hover:scale-105 transition-transform duration-[3s]"
              alt="Promise fragrance bottle by Oud Al Hera"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCZrVlFLrZMaJbmibHHqeRbUt9H5XekOjZmyGd52W_cYdrq56woLvzykZXh0j1FDFFN8008oWH3eE9y7tHKrevB4XBEsX8thWqf0ayTkBrs33Q4vwNU8cMlZ3feeSzSuvfuafWL_2Be6CH-Rf0sD43jYPLV0ipLfm2c17OrlwyTCdr6f62kj-OhslmF1HYSoZl2BZjo7ZIXsdfaG_OZLA0T1vLa6qv5ytdTQTU1IknuxGBCEHCGaOE7mF6TGbF2f2EX3gZA84k5sOpi"
            />
          </div>
          {/* Interactive Tag */}
          <div className="absolute bottom-12 left-12 p-6 bg-surface-container/60 backdrop-blur-md border border-primary/20 rounded-lg">
            <p className="font-label text-label-sm text-primary uppercase mb-2">Featured Fragrance</p>
            <h2 className="font-headline text-headline-lg text-on-surface mb-1">PROMISE</h2>
            <p className="font-body text-body-md text-on-surface-variant">
              Extrait de Parfum • 100ml
            </p>
          </div>
        </div>

        <div className="lg:pl-16 space-y-12">
          <div className="space-y-6">
            <h3 className="font-headline text-primary tracking-widest uppercase text-sm font-bold">
              The Essence of Eternity
            </h3>
            <h1 className="font-display text-display-lg text-on-surface leading-none">
              A Scent That <br />
              Keeps Its Word
            </h1>
            <p className="font-body text-body-lg text-on-surface-variant max-w-xl">
              Promise is not just a fragrance; it is a sacred bond captured in a bottle. Inspired by
              the deep, resonant echoes of ancient Arabian evenings, it weaves a narrative of
              loyalty, memory, and unspoken devotion.
            </p>
          </div>

          {/* Pricing & CTA */}
          <div className="p-8 bg-surface-container border border-outline-variant/10 rounded-lg space-y-8">
            <div className="flex justify-between items-end">
              <div>
                <p className="font-label text-label-sm text-on-surface-variant uppercase mb-1">
                  Retail Price
                </p>
                <p className="font-headline text-headline-md text-primary">$485.00</p>
              </div>
              <div className="text-right">
                <p className="font-body text-body-md text-on-surface-variant mb-1">In Stock</p>
                <p className="font-label text-label-sm text-secondary uppercase">
                  Boutique Exclusive
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <label className="block font-label text-label-sm text-on-surface-variant uppercase">
                Premium Add-ons
              </label>
              <div
                className="flex items-center gap-4 p-4 border border-primary/20 rounded cursor-pointer hover:bg-primary/5 transition-all group"
                onClick={() => setGiftWrap(!giftWrap)}
              >
                <input
                  className="form-checkbox bg-transparent border-primary text-primary focus:ring-primary rounded-sm"
                  type="checkbox"
                  checked={giftWrap}
                  onChange={() => setGiftWrap(!giftWrap)}
                />
                <div className="flex-1">
                  <p className="font-body text-body-md text-on-surface font-semibold">
                    Gold-Leaf Gift Wrapping
                  </p>
                  <p className="font-label text-label-sm text-on-surface-variant">
                    Hand-wrapped in artisanal paper with 24k gold leaf accents
                  </p>
                </div>
                <p className="font-body text-body-md text-primary">+$25</p>
              </div>
            </div>

            <button className="w-full py-6 bg-primary text-on-primary-container font-label text-label-sm uppercase tracking-widest font-bold gold-glow-hover transition-all duration-500 flex justify-center items-center gap-4 group">
              Add to Bag
              <span className="material-symbols-outlined transition-transform group-hover:translate-x-2">
                arrow_forward
              </span>
            </button>
            <p className="text-center font-label text-label-sm text-on-surface-variant/60">
              Complementary shipping on all Oud Al Hera orders.
            </p>
          </div>
        </div>
      </section>

      {/* Scent Profile Section */}
      <section className="bg-surface-container py-section-gap px-margin-mobile md:px-margin-desktop border-y border-outline-variant/10">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h2 className="font-headline text-headline-lg text-primary mb-6">
            The Olfactory Architecture
          </h2>
          <p className="font-body text-body-lg text-on-surface-variant">
            A complex symphony that evolves on the skin over twelve hours, revealing new layers of
            depth and mystery.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
          {/* Top Notes */}
          <div className="p-10 border border-outline-variant/10 text-center space-y-6 hover:border-primary/30 transition-all duration-700">
            <span className="material-symbols-outlined text-4xl text-primary block">waves</span>
            <div>
              <h4 className="font-label text-label-sm text-primary uppercase tracking-widest mb-4">
                Top Notes
              </h4>
              <div className="flex flex-wrap justify-center gap-2">
                <span className="px-4 py-1 border border-primary/20 rounded-full font-label text-label-sm text-on-surface">
                  Sicilian Bergamot
                </span>
                <span className="px-4 py-1 border border-primary/20 rounded-full font-label text-label-sm text-on-surface">
                  Saffron
                </span>
                <span className="px-4 py-1 border border-primary/20 rounded-full font-label text-label-sm text-on-surface">
                  Pink Pepper
                </span>
              </div>
            </div>
            <p className="font-body text-body-md text-on-surface-variant">
              The initial awakening. A sharp, luminous opening that commands attention.
            </p>
          </div>
          {/* Heart Notes */}
          <div className="p-10 border border-outline-variant/10 text-center space-y-6 hover:border-primary/30 transition-all duration-700 bg-surface/30">
            <span className="material-symbols-outlined text-4xl text-primary block">favorite</span>
            <div>
              <h4 className="font-label text-label-sm text-primary uppercase tracking-widest mb-4">
                Heart Notes
              </h4>
              <div className="flex flex-wrap justify-center gap-2">
                <span className="px-4 py-1 border border-primary/20 rounded-full font-label text-label-sm text-on-surface">
                  Bulgarian Rose
                </span>
                <span className="px-4 py-1 border border-primary/20 rounded-full font-label text-label-sm text-on-surface">
                  Turkish Rose
                </span>
                <span className="px-4 py-1 border border-primary/20 rounded-full font-label text-label-sm text-on-surface">
                  Green Apple
                </span>
              </div>
            </div>
            <p className="font-body text-body-md text-on-surface-variant">
              The soulful center. A lush, velvet floral accord that stays true to its name.
            </p>
          </div>
          {/* Base Notes */}
          <div className="p-10 border border-outline-variant/10 text-center space-y-6 hover:border-primary/30 transition-all duration-700">
            <span className="material-symbols-outlined text-4xl text-primary block">forest</span>
            <div>
              <h4 className="font-label text-label-sm text-primary uppercase tracking-widest mb-4">
                Base Notes
              </h4>
              <div className="flex flex-wrap justify-center gap-2">
                <span className="px-4 py-1 border border-primary/20 rounded-full font-label text-label-sm text-on-surface">
                  Indian Oud
                </span>
                <span className="px-4 py-1 border border-primary/20 rounded-full font-label text-label-sm text-on-surface">
                  Patchouli
                </span>
                <span className="px-4 py-1 border border-primary/20 rounded-full font-label text-label-sm text-on-surface">
                  Amber
                </span>
              </div>
            </div>
            <p className="font-body text-body-md text-on-surface-variant">
              The eternal echo. Deep, resinous woods that ground the fragrance in heritage.
            </p>
          </div>
        </div>
      </section>

      {/* Craftsmanship Section */}
      <section className="px-margin-mobile md:px-margin-desktop py-section-gap grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
        <div className="order-2 lg:order-1 space-y-8">
          <h2 className="font-headline text-headline-lg text-on-surface">
            The Craftsmanship of Glass &amp; Gold
          </h2>
          <p className="font-body text-body-lg text-on-surface-variant leading-relaxed">
            Each bottle of Promise is a testament to the artisan's touch. The heavy-bottomed glass
            vessel is hand-polished for forty-eight hours to achieve a clarity that rivals pure
            crystal.
          </p>
          <div className="grid grid-cols-2 gap-8 pt-8">
            <div className="space-y-2">
              <p className="font-headline text-headline-md text-primary">24k</p>
              <p className="font-label text-label-sm text-on-surface-variant uppercase">
                Gold-leaf detailing
              </p>
            </div>
            <div className="space-y-2">
              <p className="font-headline text-headline-md text-primary">Artisan</p>
              <p className="font-label text-label-sm text-on-surface-variant uppercase">
                Hand-etched serials
              </p>
            </div>
          </div>
          <div className="pt-8">
            <a
              className="font-headline text-body-md text-primary italic border-b border-primary/30 pb-2 hover:border-primary transition-all"
              href="#"
            >
              Discover the Atelier →
            </a>
          </div>
        </div>
        <div className="order-1 lg:order-2 relative aspect-[4/5] overflow-hidden rounded-lg group">
          <img
            className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000 scale-100 group-hover:scale-110"
            alt="Artisanal craftsmanship of Oud Al Hera bottles"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDvrMUy4qXOr4dIZOoWclrhO_2x11l01cqmL-VeGNTGhZ7vPo7cCxKcXwQiEOoRswJii0Qnm358zu1X1yJdObRnvDKKPr-_loZ1077zEr-h83EZIOcY6oO3kL2h1htnGzPnUKJJexi6PlkWod4V7WQ3TVRdBYYWysLoEcXPp4GYJrmw3J_csUqt_zy5XHLd08GJOTmypMfvCABtHmMfHGCcrkh8u0W4DduKMxZr0jXcZ4gQvpueFoWGmuJ1-ro6GmBA5_zQQhqBis9N"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent opacity-40" />
        </div>
      </section>

      {/* Sensory Quote */}
      <section className="py-section-gap text-center px-margin-mobile md:px-margin-desktop">
        <div className="max-w-3xl mx-auto space-y-12">
          <span className="material-symbols-outlined text-6xl text-primary/20">format_quote</span>
          <h2 className="font-display text-headline-lg italic text-on-surface leading-tight">
            "Promise is the scent of a memory you haven't made yet. It is the lingering trace of a
            presence that never truly leaves."
          </h2>
          <div className="flex items-center justify-center gap-4">
            <div className="h-[1px] w-12 bg-primary/40" />
            <p className="font-label text-label-sm text-primary uppercase tracking-[0.3em]">
              Hera Al Maktoum, Master Perfumer
            </p>
            <div className="h-[1px] w-12 bg-primary/40" />
          </div>
        </div>
      </section>
    </div>
  );
}
