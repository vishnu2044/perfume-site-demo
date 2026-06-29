import { Link } from 'react-router-dom';

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div
            className="w-full h-full"
            style={{
              backgroundImage: "url('/arabian-green-perfume.png')",
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              backgroundRepeat: 'no-repeat',
              backgroundAttachment: 'fixed',
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
        </div>
        <div className="relative z-10 text-center px-margin-mobile md:px-margin-desktop max-w-4xl pt-24">
          <span className="font-label text-label-sm uppercase tracking-[0.3em] text-primary mb-6 block">
            Traditional Arabic Artistry
          </span>
          <h1 className="font-display text-display-lg text-on-surface mb-8 leading-tight">
            Elevate Your Essence
          </h1>
          <p className="font-body text-body-lg text-on-surface-variant/80 mb-12 max-w-2xl mx-auto italic">
            Discover the scent of heritage. Every bottle holds a memory, crafted with the rarest Oud
            oils from the heart of the Orient.
          </p>
          <div className="flex flex-col md:flex-row items-center justify-center gap-6">
            <Link
              className="px-10 py-4 bg-primary text-on-primary font-label text-label-sm uppercase tracking-widest transition-all duration-300 hover:brightness-110 gold-glow"
              to="/collections"
            >
              Explore Collections
            </Link>
            <Link
              className="px-10 py-4 border border-primary text-primary font-label text-label-sm uppercase tracking-widest transition-all duration-300 hover:bg-primary/10"
              to="/our-story"
            >
              Our Story
            </Link>
          </div>
        </div>
        {/* Floating scroll indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
          <span className="font-label text-[10px] uppercase tracking-widest text-primary/60">
            Scroll
          </span>
          <span className="material-symbols-outlined text-primary">expand_more</span>
        </div>
      </section>

      {/* The Art of Oud */}
      <section className="py-section-gap px-margin-mobile md:px-margin-desktop bg-surface">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-gutter items-center">
          <div className="relative group">
            <div className="absolute -inset-4 border border-primary/20 transition-transform duration-700 group-hover:scale-95" />
            <img
              className="w-full aspect-[4/5] object-cover relative z-10 shadow-2xl"
              alt="Raw agarwood chips with aromatic smoke, reflecting the heritage of Arabic perfumery"
              src="/mabkhara-incense.png"
            />
          </div>
          <div className="md:pl-16">
            <h2 className="font-headline text-headline-lg mb-8">The Art of Oud</h2>
            <p className="font-body text-body-lg text-on-surface-variant mb-6 leading-relaxed">
              For centuries, the scent of Oud has been the hallmark of luxury and status in the
              Middle East. At Oud Al Hera, we treat this precious resin not just as an ingredient,
              but as a living legacy.
            </p>
            <p className="font-body text-body-md text-on-surface-variant/70 mb-10">
              Our distillation process remains true to ancient traditions, ensuring that the smoky,
              woody, and sweet nuances of the agarwood are preserved in their most potent form.
            </p>
            <Link
              className="inline-flex items-center gap-4 text-primary font-label text-label-sm uppercase tracking-widest group"
              to="/art-of-oud"
            >
              Discover the process
              <span className="w-12 h-px bg-primary transition-all duration-300 group-hover:w-20" />
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Collections (Bento Grid) */}
      <section
        className="py-section-gap px-margin-mobile md:px-margin-desktop bg-surface-container"
        id="collections"
      >
        <div className="max-w-[1440px] mx-auto">
          <div className="flex justify-between items-end mb-16">
            <div>
              <span className="font-label text-label-sm uppercase tracking-widest text-primary mb-4 block">
                Exquisite Selections
              </span>
              <h2 className="font-headline text-headline-lg">Featured Collections</h2>
            </div>
            <Link
              className="hidden md:block font-label text-label-sm uppercase tracking-widest border-b border-primary/30 pb-2 hover:border-primary transition-all"
              to="/collections"
            >
              View All
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter h-auto md:h-[800px]">
            {/* Large Feature */}
            <div className="md:col-span-2 relative overflow-hidden group cursor-pointer bg-surface-container-high">
              <img
                alt="Oud Al Hera Cherry Blossom"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105 opacity-80"
                src="/blossom-oud.png"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              <div className="absolute bottom-0 left-0 p-12 w-full">
                <span className="font-label text-label-sm text-primary mb-4 block">
                  Limited Edition
                </span>
                <h3 className="font-headline text-headline-md mb-4 text-white">
                  The Blossom Collection
                </h3>
                <p className="font-body text-body-md text-on-surface-variant max-w-md">
                  A delicate fusion of traditional dark oud and the ephemeral sweetness of cherry
                  blossoms.
                </p>
              </div>
            </div>
            {/* Small Vertical */}
            <div className="relative overflow-hidden group cursor-pointer bg-surface-container-high h-[400px] md:h-full">
              <img
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105 opacity-80"
                alt="Luxury perfume bottle with golden cap on reflective black marble surface"
                src="/crystal-flacons.png"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              <div className="absolute bottom-0 left-0 p-8">
                <h3 className="font-headline text-headline-md mb-2 text-white">Classic Oud</h3>
                <p className="font-body text-body-md text-on-surface-variant">
                  Timeless and profound.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Discovery Set Feature */}
      <section className="relative py-section-gap overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            alt="Discovery Set"
            className="w-full h-full object-cover opacity-30"
            src="/attar-discovery-set.png"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/60 to-transparent" />
        </div>
        <div className="relative z-10 px-margin-mobile md:px-margin-desktop max-w-[1440px] mx-auto flex justify-start items-center h-[500px]">
          <div className="max-w-xl">
            <h2 className="font-headline text-headline-lg mb-6">The Discovery Set</h2>
            <p className="font-body text-body-lg text-on-surface-variant mb-10 leading-relaxed italic">
              "Finding your scent is a journey. We invite you to explore the Oud Al Hera palette
              with our curated discovery set."
            </p>
            <button className="px-12 py-5 bg-primary text-on-primary font-label text-label-sm uppercase tracking-widest gold-glow hover:brightness-110 transition-all">
              Experience the Set
            </button>
          </div>
        </div>
      </section>

      {/* Bespoke Experience Teaser */}
      <section className="py-section-gap bg-surface-container-lowest">
        <div className="max-w-[1440px] mx-auto px-margin-mobile md:px-margin-desktop text-center">
          <div className="inline-block p-8 border border-primary/10 glass-panel rounded-lg mb-12">
            <span className="material-symbols-outlined text-primary text-5xl mb-6">
              workspace_premium
            </span>
            <h2 className="font-headline text-headline-md mb-4">Bespoke Fragrance Curation</h2>
            <p className="font-body text-body-lg text-on-surface-variant max-w-2xl mx-auto mb-8">
              Work directly with our master distillers in Dubai and London to craft your own
              private oud reserve.
            </p>
            <a
              className="inline-block px-10 py-4 border border-primary text-primary font-label text-label-sm uppercase tracking-widest hover:bg-primary hover:text-on-primary transition-all"
              href="#"
            >
              Inquire for Private Consultation
            </a>
          </div>
        </div>
      </section>

      {/* Product Highlight: Promise */}
      <section className="py-section-gap px-margin-mobile md:px-margin-desktop">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-5 gap-gutter items-center">
          <div className="lg:col-span-3">
            <img
              className="w-full h-auto shadow-2xl rounded-sm max-h-[600px] object-cover"
              alt="Promise perfume bottle by Oud Al Hera with a fine mist spray"
              src="/promise-bottle.png"
            />
          </div>
          <div className="lg:col-span-2 lg:pl-12">
            <span className="font-label text-label-sm text-primary uppercase tracking-[0.2em] mb-4 block">
              The Signature Blend
            </span>
            <h2 className="font-display text-headline-lg mb-8">Promise</h2>
            <div className="flex gap-4 mb-8">
              <span className="px-3 py-1 border border-primary/30 text-[10px] uppercase text-primary font-label">
                Sandalwood
              </span>
              <span className="px-3 py-1 border border-primary/30 text-[10px] uppercase text-primary font-label">
                Rose Absolute
              </span>
              <span className="px-3 py-1 border border-primary/30 text-[10px] uppercase text-primary font-label">
                Ambergris
              </span>
            </div>
            <p className="font-body text-body-lg text-on-surface-variant mb-10 leading-relaxed">
              A profound testament to the ancient art of perfumery. Promise opens with the rare warmth
              of Mysore Sandalwood before settling into a heart of Taif Rose and deep, aged Oud.
            </p>
            <Link
              className="w-full py-5 bg-primary text-on-primary font-label text-label-sm uppercase tracking-widest transition-all hover:brightness-110 block text-center"
              to="/product/promise"
            >
              Discover Promise
            </Link>
          </div>
        </div>
      </section>

      {/* Heritage & Values */}
      <section className="py-section-gap bg-surface-container">
        <div className="max-w-[1440px] mx-auto px-margin-mobile md:px-margin-desktop grid grid-cols-1 md:grid-cols-3 gap-gutter text-center">
          <div className="p-8">
            <span className="material-symbols-outlined text-4xl text-primary mb-6">eco</span>
            <h3 className="font-headline text-headline-md mb-4">Ethical Harvest</h3>
            <p className="font-body text-body-md text-on-surface-variant">
              Every drop of Oud is sustainably sourced from private plantations in Sylhet and Trat.
            </p>
          </div>
          <div className="p-8 border-y md:border-y-0 md:border-x border-outline-variant/20">
            <span className="material-symbols-outlined text-4xl text-primary mb-6">science</span>
            <h3 className="font-headline text-headline-md mb-4">Pure Extrait</h3>
            <p className="font-body text-body-md text-on-surface-variant">
              Formulated at 35% oil concentration for an enduring sillage that lasts over 24 hours.
            </p>
          </div>
          <div className="p-8">
            <span className="material-symbols-outlined text-4xl text-primary mb-6">
              history_edu
            </span>
            <h3 className="font-headline text-headline-md mb-4">Royal Heritage</h3>
            <p className="font-body text-body-md text-on-surface-variant">
              Recipes preserved from royal archives, refined for contemporary connoisseurs.
            </p>
          </div>
        </div>
      </section>

      {/* Boutique Finder Teaser */}
      <section className="py-section-gap">
        <div className="max-w-[1440px] mx-auto px-margin-mobile md:px-margin-desktop">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter items-center">
            <div>
              <span className="font-label text-label-sm uppercase tracking-widest text-primary mb-4 block">
                Sanctuaries of Scent
              </span>
              <h2 className="font-headline text-headline-lg mb-8">Visit Our Boutiques</h2>
              <p className="font-body text-body-lg text-on-surface-variant mb-8 leading-relaxed">
                Experience the Oud Al Hera collection in person. Our boutiques are designed as sensory
                temples where our specialists guide you through an olfactive tasting.
              </p>
              <ul className="space-y-4 font-headline text-body-lg mb-10">
                <li className="flex items-center gap-4">
                  <span className="w-2 h-2 bg-primary rounded-full" /> Dubai Mall, Fashion Avenue
                </li>
                <li className="flex items-center gap-4">
                  <span className="w-2 h-2 bg-primary rounded-full" /> Harrods, London (Salon de
                  Parfums)
                </li>
                <li className="flex items-center gap-4">
                  <span className="w-2 h-2 bg-primary rounded-full" /> Place Vendôme, Paris
                </li>
              </ul>
            </div>
            <div className="h-[500px] bg-surface-container-high rounded-sm overflow-hidden border border-primary/10">
              <div
                className="w-full h-full opacity-80 hover:opacity-100 transition-all duration-700 bg-cover bg-center"
                style={{
                  backgroundImage:
                    "url('/crystal-flacons.png')",
                }}
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
