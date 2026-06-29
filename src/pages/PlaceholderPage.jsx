import { useLocation } from 'react-router-dom';

const pageTitles = {
  '/our-story': 'Our Story',
  '/boutiques': 'Boutiques',
  '/art-of-oud': 'The Art of Oud',
};

export default function PlaceholderPage() {
  const { pathname } = useLocation();
  const title = pageTitles[pathname] || 'Coming Soon';

  return (
    <div className="min-h-screen flex items-center justify-center pt-32 pb-section-gap">
      <div className="text-center px-margin-mobile md:px-margin-desktop max-w-2xl">
        <span className="material-symbols-outlined text-primary text-7xl mb-8 block">
          auto_awesome
        </span>
        <span className="font-label text-label-sm uppercase tracking-[0.3em] text-primary mb-6 block">
          Coming Soon
        </span>
        <h1 className="font-headline text-display-lg text-on-surface mb-8">{title}</h1>
        <p className="font-body text-body-lg text-on-surface-variant/70 italic mb-12">
          This page is being crafted with the same care and artistry as our finest oud. Check back
          soon to experience the complete journey.
        </p>
        <div className="w-24 h-[1px] bg-primary/40 mx-auto" />
      </div>
    </div>
  );
}
