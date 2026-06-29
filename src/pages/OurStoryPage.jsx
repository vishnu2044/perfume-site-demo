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
              src="/crystal-flacons.png"
            />
            <div className="absolute inset-0 ring-1 ring-inset ring-primary/20" />
          </div>
        </div>
      </section>

      {/* Sourcing Section (Agarwood) */}
      <section className="bg-surface-container py-section-gap">
        <div className="max-w-[1440px] mx-auto px-margin-mobile md:px-margin-desktop">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter items-end mb-20">
            <div className="md:col-span-8">
              <span className="font-label text-label-sm uppercase tracking-widest text-primary mb-4 block">
                Sustainable Mastery
              </span>
              <h2 className="font-headline text-headline-lg text-on-surface">
                Sourcing the Sacred Agarwood
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-10 bg-surface border border-outline-variant/20 flex flex-col justify-between h-[360px]">
              <span className="material-symbols-outlined text-primary text-4xl">eco</span>
              <div>
                <h3 className="font-headline text-headline-md text-on-surface mb-4">
                  Wild Harvested
                </h3>
                <p className="font-body text-body-md text-on-surface-variant">
                  We partner exclusively with multi-generational foragers in Sylhet and Trat,
                  ensuring only naturally fallen or ethically tapped Aquilaria trees are utilized.
                </p>
              </div>
            </div>

            <div className="p-10 bg-surface border border-outline-variant/20 flex flex-col justify-between h-[360px]">
              <span className="material-symbols-outlined text-primary text-4xl">science</span>
              <div>
                <h3 className="font-headline text-headline-md text-on-surface mb-4">
                  Hydro-Distillation
                </h3>
                <p className="font-body text-body-md text-on-surface-variant">
                  Using traditional copper stills, our oil is distilled over 30 to 60 days using pure
                  mountain spring water to preserve its most delicate facets.
                </p>
              </div>
            </div>

            <div className="p-10 bg-surface border border-outline-variant/20 flex flex-col justify-between h-[360px]">
              <span className="material-symbols-outlined text-primary text-4xl">history_edu</span>
              <div>
                <h3 className="font-headline text-headline-md text-on-surface mb-4">
                  Aging &amp; Maturation
                </h3>
                <p className="font-body text-body-md text-on-surface-variant">
                  Like fine wine, our Dehn Al Oud rests in velvet-lined dark rooms for a minimum of 5
                  to 25 years before formulation.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Craftsmanship Section */}
      <section className="py-section-gap overflow-hidden">
        <div className="max-w-[1440px] mx-auto px-margin-mobile md:px-margin-desktop">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-center">
            <div className="lg:col-span-7 relative reveal-on-scroll">
              <div className="absolute -top-20 -left-20 w-80 h-80 bg-primary/5 rounded-full blur-[100px]" />
              <img
                className="w-full h-auto relative z-10 border border-outline-variant/10 shadow-2xl"
                alt="Oud Al Hera bottle craftsmanship"
                src="/promise-bottle.png"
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
