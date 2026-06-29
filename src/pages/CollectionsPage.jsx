import { useState, useEffect, useRef } from 'react';

const filters = ['All Masterpieces', 'Signature Ouds', 'French Fusion', 'Bespoke Blends'];

export default function CollectionsPage() {
  const [activeFilter, setActiveFilter] = useState('All Masterpieces');
  const cursorRef = useRef(null);

  // Custom cursor logic
  useEffect(() => {
    const cursor = cursorRef.current;
    if (!cursor) return;

    const handleMouseMove = (e) => {
      cursor.style.left = e.clientX + 'px';
      cursor.style.top = e.clientY + 'px';
    };

    document.addEventListener('mousemove', handleMouseMove);

    const hoverables = document.querySelectorAll('a, button, .product-card');
    const handleEnter = () => {
      cursor.style.width = '70px';
      cursor.style.height = '70px';
      cursor.style.backgroundColor = 'rgba(233, 193, 118, 0.1)';
    };
    const handleLeave = () => {
      cursor.style.width = '40px';
      cursor.style.height = '40px';
      cursor.style.backgroundColor = 'transparent';
    };

    hoverables.forEach((el) => {
      el.addEventListener('mouseenter', handleEnter);
      el.addEventListener('mouseleave', handleLeave);
    });

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      hoverables.forEach((el) => {
        el.removeEventListener('mouseenter', handleEnter);
        el.removeEventListener('mouseleave', handleLeave);
      });
    };
  }, [activeFilter]);

  return (
    <>
      <div className="custom-cursor" ref={cursorRef} />

      <div className="pt-32 pb-section-gap">
        {/* Hero / Header Section */}
        <header className="max-w-[1440px] mx-auto px-margin-mobile md:px-margin-desktop mb-20">
          <div className="flex flex-col md:flex-row justify-between items-end gap-gutter">
            <div className="max-w-2xl">
              <span className="font-body text-label-sm uppercase tracking-[0.3em] text-primary mb-4 block">
                The Master Collection
              </span>
              <h1 className="font-headline text-display-lg text-on-surface mb-6 leading-tight">
                Ephemeral <br />
                Scents of the Orient
              </h1>
              <p className="font-body text-body-lg text-on-surface-variant max-w-xl">
                Explore our curated selection of liquid gold. From heritage roots to contemporary
                fusions, discover why we offer over 2000+ varieties of unmatched olfactory art.
              </p>
            </div>
            <div className="hidden md:block">
              <div className="flex items-center space-x-4 mb-4">
                <span className="h-[1px] w-12 bg-primary/40" />
                <span className="font-label text-label-sm text-primary uppercase">
                  Scroll to explore
                </span>
              </div>
            </div>
          </div>
        </header>

        {/* Filters Section */}
        <section className="max-w-[1440px] mx-auto px-margin-mobile md:px-margin-desktop mb-16">
          <div className="flex flex-wrap items-center gap-4 border-b border-outline-variant/20 pb-8">
            {filters.map((filter) => (
              <button
                key={filter}
                className={`filter-chip font-label text-label-sm uppercase px-8 py-3 rounded-full border border-outline-variant/30 ${
                  activeFilter === filter
                    ? 'active'
                    : 'text-on-surface-variant hover:border-primary'
                }`}
                onClick={() => setActiveFilter(filter)}
              >
                {filter}
              </button>
            ))}
            <div className="ml-auto flex items-center gap-2 text-primary">
              <span className="font-label text-label-sm uppercase tracking-wider">
                2000+ Varieties Available
              </span>
              <span
                className="material-symbols-outlined text-[18px]"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                stars
              </span>
            </div>
          </div>
        </section>

        {/* Product Bento Grid */}
        <section className="max-w-[1440px] mx-auto px-margin-mobile md:px-margin-desktop">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            {/* Large Featured Product */}
            <div className="md:col-span-8 group product-card relative overflow-hidden bento-item h-[600px] md:h-[800px]">
              <div
                className="absolute inset-0 bg-cover bg-center product-card-hover"
                style={{
                  backgroundImage:
                    "url('/blossom-oud.png')",
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-surface/90 via-transparent to-transparent opacity-60" />
              <div className="absolute bottom-12 left-12 right-12 flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
                <div>
                  <span className="font-label text-label-sm uppercase text-primary mb-2 block">
                    Premium Select
                  </span>
                  <h3 className="font-headline text-headline-lg text-on-surface mb-2">
                    Rose of Hera
                  </h3>
                  <p className="font-body text-body-md text-on-surface-variant max-w-sm">
                    A crystalline fusion of damask rose and rare agarwood chips.
                  </p>
                </div>
                <div className="flex flex-col items-end">
                  <span className="font-body text-headline-md text-primary mb-4">$420</span>
                  <button className="bg-primary text-on-primary-container px-10 py-4 font-label text-label-sm uppercase tracking-widest hover:brightness-110 transition-all gold-glow">
                    Add to Vault
                  </button>
                </div>
              </div>
            </div>

            {/* Secondary Product */}
            <div className="md:col-span-4 group product-card relative overflow-hidden bento-item h-[400px] md:h-[800px]">
              <div
                className="absolute inset-0 bg-cover bg-center product-card-hover"
                style={{
                  backgroundImage:
                    "url('/attar-discovery-set.png')",
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-surface/90 via-transparent to-transparent" />
              <div className="absolute bottom-12 left-10 right-10">
                <span className="font-label text-label-sm uppercase text-primary mb-2 block">
                  Bespoke Curation
                </span>
                <h3 className="font-headline text-headline-md text-on-surface mb-4">
                  The Golden Array
                </h3>
                <p className="font-body text-body-md text-on-surface-variant mb-6">
                  Choose from over 2000 customized blends curated by our master perfumers.
                </p>
                <a
                  className="font-headline text-body-md italic text-primary border-b border-primary/30 pb-1 hover:border-primary transition-all"
                  href="#"
                >
                  Explore Customization
                </a>
              </div>
            </div>

            {/* Standard Grid Items */}
            {[
              {
                name: 'Emerald Sands',
                price: '$285',
                image: '/arabian-green-perfume.png',
              },
              {
                name: 'Amber Heritage',
                price: '$310',
                image: '/promise-bottle.png',
              },
              {
                name: 'Ivory Whisper',
                price: '$245',
                image: '/crystal-flacons.png',
              },
            ].map((product) => (
              <div
                key={product.name}
                className="md:col-span-4 group product-card relative overflow-hidden bento-item h-[500px]"
              >
                <div
                  className="absolute inset-0 bg-cover bg-center product-card-hover"
                  style={{ backgroundImage: `url('${product.image}')` }}
                />
                <div className="absolute inset-0 bg-surface/20 group-hover:bg-surface/0 transition-colors duration-500" />
                <div className="absolute bottom-0 left-0 w-full p-8 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <h4 className="font-headline text-headline-md text-on-surface">
                    {product.name}
                  </h4>
                  <div className="flex justify-between items-center mt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <span className="text-primary font-body">{product.price}</span>
                    <button className="material-symbols-outlined text-primary">
                      add_shopping_cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Decorative Quote Section */}
        <section className="mt-section-gap py-32 bg-surface-container relative overflow-hidden">
          <div className="absolute inset-0 opacity-10 pointer-events-none">
            <div
              className="w-full h-full"
              style={{
                backgroundImage: 'radial-gradient(#e9c176 1px, transparent 1px)',
                backgroundSize: '40px 40px',
              }}
            />
          </div>
          <div className="max-w-4xl mx-auto text-center px-margin-mobile relative z-10">
            <span className="material-symbols-outlined text-primary text-6xl mb-8">
              format_quote
            </span>
            <blockquote className="font-headline text-headline-lg text-on-surface italic leading-snug mb-12">
              "Every bottle holds a memory, every scent a story written in the language of the
              soul."
            </blockquote>
            <div className="flex flex-col items-center">
              <div className="w-16 h-[1px] bg-primary mb-4" />
              <cite className="font-label text-label-sm uppercase tracking-widest text-primary not-italic">
                The Oud Heritage Foundation
              </cite>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
