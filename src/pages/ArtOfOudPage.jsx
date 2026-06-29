import { useEffect } from 'react';
import { Link } from 'react-router-dom';

const grades = [
  {
    title: 'Royal Dehn Al Oud',
    origin: 'Hindi / Assam',
    aging: '30+ Years Aged',
    description: 'The pinnacle of Arabian perfumery. Intense, deep animalic warmth that softens into a majestic, honeyed woody resonance lasting for days on fabric.',
    tag: 'Imperial Grade',
    icon: 'workspace_premium',
  },
  {
    title: 'Cambodian Reserve',
    origin: 'Koh Kong Provinces',
    aging: '15 Years Aged',
    description: 'Renowned for its captivating sweet and fruity opening, balanced by a velvety, sun-warmed leather depth. Loved for its smooth, inviting aura.',
    tag: 'Connoisseur Favorite',
    icon: 'auto_awesome',
  },
  {
    title: 'Prachin Masterpiece',
    origin: 'Ancient Thai Forests',
    aging: '20 Years Aged',
    description: 'A harmonious blend of crisp green herbal top notes descending into dark, resinous smoke. The choice for those seeking refined complexity.',
    tag: 'Rare Harvest',
    icon: 'spa',
  },
];

const steps = [
  {
    step: '01',
    title: 'The Sacred Awakening',
    desc: 'When the Aquilaria tree encounters natural elements over decades, it produces a rich, dark aromatic resin known as Agarwood—a natural defense mechanism that becomes liquid gold.',
  },
  {
    step: '02',
    title: 'Artisanal Harvesting',
    desc: 'Our master foragers sustainably identify only mature, naturally-fused heartwoods in deep Asian rainforests, ensuring the preservation of the sacred forests.',
  },
  {
    step: '03',
    title: 'Copper Distillation',
    desc: 'Steeped and distilled in traditional artisan copper stills over wood fires for weeks, extracting every micro-drop of complex animalic and woody essential oil.',
  },
  {
    step: '04',
    title: 'Sun & Moon Curing',
    desc: 'The pure distillate is sun-cured in crystal vessels and aged in dark vaults for up to three decades, allowing the harsh notes to mature into velvet smoothness.',
  },
];

export default function ArtOfOudPage() {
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

    const elements = document.querySelectorAll('.stagger-item, .reveal-on-scroll');
    elements.forEach((el) => observer.observe(el));

    return () => {
      elements.forEach((el) => observer.unobserve(el));
    };
  }, []);

  return (
    <div className="pt-24">
      {/* Hero Section */}
      <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden px-margin-mobile md:px-margin-desktop">
        <div className="absolute inset-0 z-0">
          <div
            className="w-full h-full bg-cover bg-center"
            style={{
              backgroundImage:
                "url('/arabian-green-perfume.png')",
              filter: 'brightness(0.35) contrast(1.1)',
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
        </div>

        <div className="relative z-10 text-center max-w-4xl mx-auto py-20 stagger-item visible">
          <span className="font-label text-label-sm uppercase tracking-[0.3em] text-primary mb-6 block">
            Sacred Heritage &amp; Olfactory Science
          </span>
          <h1 className="font-display text-display-lg text-on-surface mb-8 leading-tight">
            The Art of Oud
          </h1>
          <p className="font-body text-body-lg text-on-surface-variant max-w-2xl mx-auto leading-relaxed mb-12">
            Explore the mystique of Agarwood—the rarest and most precious ingredient in perfumery.
            Discover how time, nature, and Arabian craftsmanship transform wood into immortal scent.
          </p>
          <div className="flex justify-center items-center gap-4">
            <span className="h-[1px] w-16 bg-primary/40" />
            <span className="material-symbols-outlined text-primary animate-bounce">expand_more</span>
            <span className="h-[1px] w-16 bg-primary/40" />
          </div>
        </div>
      </section>

      {/* The Genesis Section */}
      <section className="py-section-gap px-margin-mobile md:px-margin-desktop max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
        <div className="lg:col-span-6 reveal-on-scroll">
          <div className="relative aspect-[4/5] rounded-lg overflow-hidden shadow-2xl border border-primary/20">
            <img
              alt="Traditional Mabkhara and Agarwood chips"
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-[2s]"
              src="/mabkhara-incense.png"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
            <div className="absolute bottom-8 left-8 right-8">
              <p className="font-label text-label-sm text-primary uppercase tracking-widest mb-2">
                The Bakhoor Ritual
              </p>
              <h3 className="font-headline text-headline-md text-on-surface">
                Scenting the Soul
              </h3>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 space-y-8 reveal-on-scroll">
          <span className="font-label text-label-sm uppercase tracking-widest text-primary block">
            The Liquid Gold
          </span>
          <h2 className="font-headline text-headline-lg text-on-surface leading-tight">
            More Precious Than Pure Gold
          </h2>
          <p className="font-body text-body-lg text-on-surface-variant leading-relaxed">
            In Arabian culture, Oud is not merely a fragrance; it is an identity, a symbol of honor, and an expression of lavish hospitality. When guests arrive, passing the Mabkhara (incense burner) is the highest gesture of respect.
          </p>
          <p className="font-body text-body-md text-on-surface-variant leading-relaxed">
            Our private reserves contain agarwood oils distilled over half a century ago. With each passing decade, the oil grows denser, sweeter, and infinitely more complex—creating an olfactory resonance that leaves an unforgettable signature.
          </p>
          <div className="pt-6 border-t border-outline-variant/20 flex items-center gap-8">
            <div>
              <p className="font-headline text-headline-md text-primary">1,000 kg</p>
              <p className="font-label text-label-sm text-on-surface-variant uppercase">Wood per 12g Oil</p>
            </div>
            <div className="h-12 w-[1px] bg-outline-variant/30" />
            <div>
              <p className="font-headline text-headline-md text-primary">100%</p>
              <p className="font-label text-label-sm text-on-surface-variant uppercase">Pure &amp; Wild Harvested</p>
            </div>
          </div>
        </div>
      </section>

      {/* Grades of Oud */}
      <section className="bg-surface-container py-section-gap px-margin-mobile md:px-margin-desktop border-y border-outline-variant/10">
        <div className="max-w-[1440px] mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-20 reveal-on-scroll">
            <span className="font-label text-label-sm uppercase tracking-widest text-primary mb-4 block">
              Private Reserves
            </span>
            <h2 className="font-headline text-headline-lg text-on-surface mb-6">
              The Legendary Grades
            </h2>
            <p className="font-body text-body-lg text-on-surface-variant">
              Every drop of Oud Al Hera oil is classified by its terroir, age, and aromatic depth. Discover our prized classifications.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {grades.map((grade, i) => (
              <div
                key={grade.title}
                className="bg-surface p-10 border border-outline-variant/10 hover:border-primary/40 transition-all duration-500 rounded-lg flex flex-col justify-between stagger-item group"
                style={{ transitionDelay: `${i * 0.15}s` }}
              >
                <div>
                  <div className="flex justify-between items-start mb-8">
                    <span className="material-symbols-outlined text-4xl text-primary group-hover:scale-110 transition-transform">
                      {grade.icon}
                    </span>
                    <span className="px-3 py-1 bg-primary/10 text-primary font-label text-[11px] uppercase tracking-wider rounded-full border border-primary/20">
                      {grade.tag}
                    </span>
                  </div>
                  <p className="font-label text-label-sm text-on-surface-variant uppercase tracking-widest mb-2">
                    {grade.origin} • {grade.aging}
                  </p>
                  <h3 className="font-headline text-headline-md text-on-surface mb-4">
                    {grade.title}
                  </h3>
                  <p className="font-body text-body-md text-on-surface-variant leading-relaxed mb-8">
                    {grade.description}
                  </p>
                </div>
                <Link
                  to="/collections"
                  className="inline-flex items-center gap-3 font-label text-label-sm uppercase tracking-widest text-primary group-hover:text-primary-fixed transition-colors pt-6 border-t border-outline-variant/10"
                >
                  Experience in Collections
                  <span className="material-symbols-outlined text-[16px] transition-transform group-hover:translate-x-2">
                    arrow_forward
                  </span>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Distillation Timeline */}
      <section className="py-section-gap px-margin-mobile md:px-margin-desktop max-w-[1440px] mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-20 reveal-on-scroll">
          <span className="font-label text-label-sm uppercase tracking-widest text-primary mb-4 block">
            Alchemical Process
          </span>
          <h2 className="font-headline text-headline-lg text-on-surface">
            The Path to Immortality
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((item, idx) => (
            <div
              key={item.step}
              className="p-8 border border-outline-variant/10 rounded-lg bg-surface/50 relative overflow-hidden stagger-item hover:border-primary/30 transition-all"
              style={{ transitionDelay: `${idx * 0.1}s` }}
            >
              <span className="font-display text-6xl text-primary/15 absolute top-4 right-4 font-bold select-none">
                {item.step}
              </span>
              <div className="relative z-10 pt-8">
                <h3 className="font-headline text-headline-md text-on-surface mb-4">
                  {item.title}
                </h3>
                <p className="font-body text-body-md text-on-surface-variant leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Quote / CTA Section */}
      <section className="py-20 bg-surface-container border-t border-outline-variant/10 text-center px-margin-mobile md:px-margin-desktop">
        <div className="max-w-3xl mx-auto space-y-10 reveal-on-scroll">
          <span className="material-symbols-outlined text-6xl text-primary/30">format_quote</span>
          <blockquote className="font-headline text-headline-lg italic text-on-surface leading-relaxed">
            "To understand Oud is to understand patience. It cannot be rushed, manufactured, or imitated. It is pure living history."
          </blockquote>
          <cite className="font-label text-label-sm uppercase tracking-[0.3em] text-primary block not-italic">
            — Master Distiller, Sharjah Atelier
          </cite>
          <div className="pt-6">
            <Link
              to="/collections"
              className="inline-flex items-center gap-4 px-10 py-5 bg-primary text-on-primary font-label text-label-sm uppercase tracking-widest font-bold gold-glow hover:brightness-110 transition-all rounded"
            >
              Discover Our Masterpieces
              <span className="material-symbols-outlined">arrow_forward</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
