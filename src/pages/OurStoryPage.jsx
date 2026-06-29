import { useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function OurStoryPage() {
  // Reveal on scroll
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

    const elements = document.querySelectorAll('.reveal-on-scroll');
    elements.forEach((el) => observer.observe(el));

    return () => {
      elements.forEach((el) => observer.unobserve(el));
    };
  }, []);

  return (
    <>
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/20 to-background" />
        <div className="relative z-10 text-center max-w-4xl px-margin-mobile">
          <span
            className="font-label text-label-sm uppercase tracking-[0.3em] text-primary mb-6 block"
            style={{ animation: 'fadeIn 1s ease-out forwards' }}
          >
            Ancient Wisdom, Modern Craft
          </span>
          <h1
            className="font-display text-display-lg leading-tight mb-8 text-on-surface"
            style={{ opacity: 0, animation: 'fadeIn 1s ease-out 0.3s forwards' }}
          >
            Every Bottle Holds <br />
            <span className="italic font-normal">A Memory</span>
          </h1>
          <div
            className="w-px h-24 bg-gradient-to-b from-primary/60 to-transparent mx-auto mt-12"
            style={{ opacity: 0, animation: 'fadeIn 1s ease-out 0.6s forwards' }}
          />
        </div>
      </section>

      {/* Heritage Introduction */}
      <section className="py-section-gap px-margin-mobile md:px-margin-desktop max-w-[1440px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-gutter items-center">
        <div className="md:col-span-5 reveal-on-scroll">
          <h2 className="font-headline text-headline-lg mb-8 text-on-surface">
            Roots in <br />
            Muweilah
          </h2>
          <div className="space-y-6 text-on-surface-variant">
            <p className="font-body text-body-lg">
              Born in the cultural heart of Sharjah, Oud Al Hera emerged from the fragrant alleyways
              of Muweilah. Here, the traditional art of perfumery isn't just a trade; it is a sacred
              lineage passed down through generations.
            </p>
            <p className="font-body text-body-md leading-relaxed">
              Our journey began with a singular vision: to preserve the authenticity of Khaleeji
              heritage while interpreting it through a lens of contemporary luxury. Each blend is a
              tribute to the desert's quiet strength and the vibrant spirit of the Emirates.
            </p>
          </div>
          <div className="mt-12">
            <Link
              className="font-headline text-body-lg italic gold-underline text-primary hover:text-primary-fixed transition-colors duration-300"
              to="/boutiques"
            >
              Explore our Sharjah Boutique
            </Link>
          </div>
        </div>
        <div className="md:col-span-6 md:col-start-7 reveal-on-scroll">
          <div className="relative aspect-[4/5] overflow-hidden">
            <img
              className="w-full h-full object-cover transition-transform duration-[2s] hover:scale-105"
              alt="Oud Al Hera heritage and craftsmanship"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAeZSgWfLjsE3hAhniRhwZIfsxHQ5X_gKTkyvyieXDe-C9v5hvIfUl1id-RoySVUsYqEedf0Ns3ylw0bhD7i2ASNqfD24gmA_5EFr7pPudsjTcXxnyBqKoNuqQN6TfKsKDi9YWXodTwc03z1fwu0p5bygOkc9PsP2NqfrYhqJRtUUBP1xhD6c7Y_jIBnl6khGI6G26L8GHmBtE-3oErYPTUzoOaWn118gPgpeDsOoGjdC9cpgy_MA0JNglW6OXGZGrFr-TzDOtKVGn4"
            />
            <div className="absolute inset-0 ring-1 ring-inset ring-primary/20" />
          </div>
        </div>
      </section>

      {/* Sourcing Section (Agarwood) */}
      <section className="bg-surface-container py-section-gap">
        <div className="max-w-[1440px] mx-auto px-margin-mobile md:px-margin-desktop">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter items-end mb-20">
            <div className="md:col-span-8 reveal-on-scroll">
              <span className="font-label text-label-sm uppercase tracking-widest text-primary mb-4 block">
                The Soul of the Scent
              </span>
              <h2 className="font-display text-headline-lg text-on-surface">
                The Sacred Quest for <br />
                Precious Agarwood
              </h2>
            </div>
            <div className="md:col-span-4 reveal-on-scroll">
              <p className="font-body text-body-md text-on-surface-variant italic border-l border-primary/30 pl-6 py-2">
                "A single gram of pure Oud oil contains more history than a thousand years of written
                word."
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
            {/* Feature Card 1 */}
            <div className="bg-surface p-10 border border-outline-variant/10 reveal-on-scroll">
              <div className="w-12 h-12 bg-primary-container/10 flex items-center justify-center mb-8">
                <span
                  className="material-symbols-outlined text-primary"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  eco
                </span>
              </div>
              <h3 className="font-headline text-headline-md mb-4 text-on-surface">Wild Sourcing</h3>
              <p className="font-body text-body-md text-on-surface-variant">
                We source our resins from sustainable, wild-harvested trees in Southeast Asia,
                ensuring only the most mature agarwood reaches our distillers.
              </p>
            </div>
            {/* Feature Card 2 */}
            <div
              className="bg-surface p-10 border border-outline-variant/10 reveal-on-scroll"
              style={{ transitionDelay: '0.1s' }}
            >
              <div className="w-12 h-12 bg-primary-container/10 flex items-center justify-center mb-8">
                <span
                  className="material-symbols-outlined text-primary"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  science
                </span>
              </div>
              <h3 className="font-headline text-headline-md mb-4 text-on-surface">
                Artisanal Distillation
              </h3>
              <p className="font-body text-body-md text-on-surface-variant">
                Using traditional copper stills and low-temperature techniques, we capture the
                deepest animalic and woody nuances of the wood.
              </p>
            </div>
            {/* Feature Card 3 */}
            <div
              className="bg-surface p-10 border border-outline-variant/10 reveal-on-scroll"
              style={{ transitionDelay: '0.2s' }}
            >
              <div className="w-12 h-12 bg-primary-container/10 flex items-center justify-center mb-8">
                <span
                  className="material-symbols-outlined text-primary"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  history_edu
                </span>
              </div>
              <h3 className="font-headline text-headline-md mb-4 text-on-surface">
                The Aging Process
              </h3>
              <p className="font-body text-body-md text-on-surface-variant">
                Our oils are aged in dark conditions for up to 24 months, allowing the fragrance to
                develop its signature velvet-like smoothness.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Craftsmanship Visuals */}
      <section className="py-section-gap px-margin-mobile md:px-margin-desktop overflow-hidden">
        <div className="max-w-[1440px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-center">
            <div className="lg:col-span-7 relative reveal-on-scroll">
              <div className="absolute -top-20 -left-20 w-80 h-80 bg-primary/5 rounded-full blur-[100px]" />
              <img
                className="w-full h-auto relative z-10 border border-outline-variant/10 shadow-2xl"
                alt="Oud Al Hera bottle craftsmanship"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDvrMUy4qXOr4dIZOoWclrhO_2x11l01cqmL-VeGNTGhZ7vPo7cCxKcXwQiEOoRswJii0Qnm358zu1X1yJdObRnvDKKPr-_loZ1077zEr-h83EZIOcY6oO3kL2h1htnGzPnUKJJexi6PlkWod4V7WQ3TVRdBYYWysLoEcXPp4GYJrmw3J_csUqt_zy5XHLd08GJOTmypMfvCABtHmMfHGCcrkh8u0W4DduKMxZr0jXcZ4gQvpueFoWGmuJ1-ro6GmBA5_zQQhqBis9N"
              />
            </div>
            <div className="lg:col-span-4 lg:col-start-9 reveal-on-scroll">
              <span className="font-label text-label-sm uppercase tracking-widest text-primary mb-6 block">
                Artisanal Vessel
              </span>
              <h2 className="font-headline text-headline-lg mb-8 text-on-surface">
                The Sculpture of Scent
              </h2>
              <p className="font-body text-body-lg text-on-surface-variant mb-12">
                An Oud Al Hera bottle is more than a container; it is a physical manifestation of the
                liquid gold within. Weighted glass, hand-polished gold-tone accents, and the
                intricate calligraphy of our heritage define the silhouette.
              </p>
              <div className="space-y-8">
                <div className="flex items-start gap-4">
                  <span className="text-primary font-headline text-headline-md">01.</span>
                  <div>
                    <h4 className="font-body text-body-md font-bold uppercase tracking-wider text-on-surface">
                      Weighted Heritage
                    </h4>
                    <p className="text-on-surface-variant text-body-md">
                      Precision-engineered caps inspired by traditional architectural motifs.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <span className="text-primary font-headline text-headline-md">02.</span>
                  <div>
                    <h4 className="font-body text-body-md font-bold uppercase tracking-wider text-on-surface">
                      Hand-Applied Gold
                    </h4>
                    <p className="text-on-surface-variant text-body-md">
                      Each label is carefully placed by artisans in our Muweilah workshop.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quote / Atmosphere */}
      <section className="relative h-[60vh] flex items-center justify-center text-center px-margin-mobile md:px-margin-desktop">
        <div className="max-w-3xl relative z-10 reveal-on-scroll">
          <blockquote className="font-headline text-headline-lg italic text-on-surface leading-relaxed mb-8">
            "We do not just create perfumes; we archive the moments that make a life beautiful."
          </blockquote>
          <cite className="font-label text-label-sm uppercase tracking-[0.4em] text-primary not-italic">
            — The Founders of Oud Al Hera
          </cite>
        </div>
      </section>
    </>
  );
}
