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
              backgroundImage:
                "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAeZSgWfLjsE3hAhniRhwZIfsxHQ5X_gKTkyvyieXDe-C9v5hvIfUl1id-RoySVUsYqEedf0Ns3ylw0bhD7i2ASNqfD24gmA_5EFr7pPudsjTcXxnyBqKoNuqQN6TfKsKDi9YWXodTwc03z1fwu0p5bygOkc9PsP2NqfrYhqJRtUUBP1xhD6c7Y_jIBnl6khGI6G26L8GHmBtE-3oErYPTUzoOaWn118gPgpeDsOoGjdC9cpgy_MA0JNglW6OXGZGrFr-TzDOtKVGn4')",
              backgroundSize: 'cover',
              backgroundPosition: 'center 15%',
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
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAc9bLH4Z2yyf0Qk3Al1Rg9kgBolROGRLsqr_7Am8wngKaluEe_f5VAy9zoq-Dn71ANatDrVZX5gNO-czgd-Sc17R3XLjByAZjhcc2ysJKTrz3f3wrzsxEtsldGyEK8lgEO_np78oqnfF0qN1YU3duHERyQy4uCi3fxhrl3ECY4O3UX4cCUXYgUYyymMJWeWc1dEGQnqpvJa-cqRiczQW5zr09K7ttgpEbUYoHLL1bYxrJvKSZ0lksd3Ijhad9oaU3BDmwc4t3HoPTj"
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
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCVMXoLxhHOz0zO1a_fwcFG5BamEcbs_UAf5g8LQIdehnbpKmvwLVd3rKBBkwviZdpeYRAZwY4rpEI3yysPhnnkW0uBPn3vnWUaSN5hhHGjQUjFNITwBRJuQkFNrJc1eQvcYviEepRZxIBhAQwo94z0JemaNhR7Wt5_6QL5Pl_2_Ynr-LqW7LIqEKYUPhwe7MS1qh43ZmZ9Oc0ASueWM3xxXKbylHyrCVTozmsG4oV0XX8aIiRGWMX_PirZBYkuV0gKmML7PyRIg8f1"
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
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBJ58ShXpNwMF4kgOzvyqdWN4XrqcpedcBetJltOKDY4n4jLqkdb6UIF5T-rrhRCy7WLeFAXbwL-h3OTb_2UnPgptH1YmEKolqU1CMXM4mOSZQ97c7ZCJSh1BBaRNhDgMzScznJdD7HtVCFaeLElj1_7OBkME6EYmh0YQIpHP3Ac5KvYLPu8vJgIZntTwWo9c2zeha_n99BaP1yvllEk2LkvIboiivlqBQhAsrIfD8D1E0QXVj_fDSqfyvoe70CxVRTKiGIfHKTPvre"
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
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCZrVlFLrZMaJbmibHHqeRbUt9H5XekOjZmyGd52W_cYdrq56woLvzykZXh0j1FDFFN8008oWH3eE9y7tHKrevB4XBEsX8thWqf0ayTkBrs33Q4vwNU8cMlZ3feeSzSuvfuafWL_2Be6CH-Rf0sD43jYPLV0ipLfm2c17OrlwyTCdr6f62kj-OhslmF1HYSoZl2BZjo7ZIXsdfaG_OZLA0T1vLa6qv5ytdTQTU1IknuxGBCEHCGaOE7mF6TGbF2f2EX3gZA84k5sOpi"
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
            <h2 className="font-headline text-headline-lg mb-6">Bespoke Fragrance</h2>
            <p className="font-body text-body-lg text-on-surface-variant max-w-2xl mx-auto mb-10">
              Collaborate with our master perfumers to create a signature scent that reflects your
              individual journey. A truly singular luxury experience.
            </p>
            <a
              className="inline-block px-10 py-4 border border-primary/40 text-primary font-label text-label-sm uppercase tracking-widest hover:bg-primary hover:text-on-primary transition-all"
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
              className="w-full h-auto shadow-2xl rounded-sm"
              alt="Promise perfume bottle by Oud Al Hera with a fine mist spray"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuChjmiMDPoiod2REQHDebTtyzXcmdkzJKv_spiiR2NlVFqLCZHkkNtOtiyq7HQr3A8_XQqBmD2qU3xm3S2_D781bb9UdnQcd6wn7mhWqbSXUqVlIAlirXQfpuJrgW-JOa39lkyL80dC0uurkCG9ekgc30xmJyKCbFGaZTyjppmLzPIphSztPvUWRrwIOUGblEOLHP-DbKUbvQnem9OJrJWDOjgjDLwJlmjqrQkOURYy1cHfxT_aaSg_7vLtM_BrwLk2uVXLWS-KYzq7"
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
                Bergamot
              </span>
              <span className="px-3 py-1 border border-primary/30 text-[10px] uppercase text-primary font-label">
                Pure Oud
              </span>
            </div>
            <p className="font-body text-body-lg text-on-surface-variant mb-10 leading-relaxed italic">
              "Every bottle holds a memory. Promise is a tribute to the sacred oaths of the past,
              captured in a vessel of liquid gold and deep red."
            </p>
            <Link
              className="w-full py-5 bg-primary text-on-primary font-label text-label-sm uppercase tracking-widest transition-all hover:brightness-110 block text-center"
              to="/product/promise"
            >
              Add to Private Collection
            </Link>
          </div>
        </div>
      </section>

      {/* Store Locator / Boutique Finder */}
      <section className="py-section-gap bg-surface-container">
        <div className="max-w-[1440px] mx-auto px-margin-mobile md:px-margin-desktop">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter items-center">
            <div>
              <h2 className="font-headline text-headline-lg mb-6">Our Boutiques</h2>
              <p className="font-body text-body-md text-on-surface-variant mb-8">
                Experience the sensory world of Oud Al Hera in person at our flagship locations
                across the globe.
              </p>
              <ul className="space-y-6">
                <li className="border-b border-outline-variant pb-4">
                  <h4 className="font-headline text-headline-md text-primary mb-1">Dubai Mall</h4>
                  <p className="text-label-sm text-on-surface-variant/60 uppercase">
                    Fashion Avenue, Ground Floor
                  </p>
                </li>
                <li className="border-b border-outline-variant pb-4">
                  <h4 className="font-headline text-headline-md text-primary mb-1">London</h4>
                  <p className="text-label-sm text-on-surface-variant/60 uppercase">
                    Mayfair, Bond Street
                  </p>
                </li>
                <li className="border-b border-outline-variant pb-4">
                  <h4 className="font-headline text-headline-md text-primary mb-1">Paris</h4>
                  <p className="text-label-sm text-on-surface-variant/60 uppercase">
                    Avenue Montaigne
                  </p>
                </li>
              </ul>
            </div>
            <div className="h-[500px] bg-surface-container-high rounded-sm overflow-hidden border border-primary/10">
              <div
                className="w-full h-full grayscale opacity-60 hover:grayscale-0 transition-all duration-700 bg-cover bg-center"
                style={{
                  backgroundImage:
                    "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCw4lLKFJQK1pGgsTUbszmCbIdaznIE4lfjBRmLxZWLt-4GOCWcw1mVYgBb2FAO-42mfHx4HWJH3PqF52PeRoGvh_QJ3D8KsEM5JUeChsGs7hdFAHwDwDWlZZIRIzqpQN20huG6iS2yQb7PlQnuiv1r3_oiDCQWRv41mnPABCOltTm0FnWRY4cN6aXGkovf4o9emMhhY4x4j7SyYNL7zzL2F3-JhsKVLbMhdYuuD2p9uFI0UyKAlbcFocs9ed4n6jb-vBdvAdSAJ2hI')",
                }}
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
