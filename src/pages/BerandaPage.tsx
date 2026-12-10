import { PROFILE_IMAGE, type PageId } from '../data/portfolioData';
import { SafeImage } from '../components/SafeImage';

interface BerandaPageProps {
  onNavigate: (page: PageId) => void;
}

export function BerandaPage({ onNavigate }: BerandaPageProps) {
  return (
    <section className="max-w-6xl mx-auto w-full px-6 sm:px-page-margin py-10 sm:py-section">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-stretch">
        {/* Left Column: Profile Photo Frame */}
        <div className="lg:col-span-5 bg-light-surface border border-light-outline-variant rounded-lg p-gutter-md flex items-center">
          <SafeImage
            src={PROFILE_IMAGE.src}
            alt={PROFILE_IMAGE.alt}
            fallbackTitle="Zilva Liskiyah"
            className="w-full h-full aspect-square object-cover object-top rounded-md bg-light-surface-container-low"
          />
        </div>

        {/* Right Column: Primary Color Card (Headline, Intro, CTAs) */}
        <div className="lg:col-span-7 bg-light-primary text-light-on-primary rounded-lg p-gutter-lg sm:p-gutter-xl flex flex-col justify-center gap-gutter-lg">
          <h1 className="font-headline text-display-lg-mobile lg:text-display-lg text-light-on-primary text-balance">
            Halo, saya Zilva Liskiyah, UI/UX Designer &amp; Pengembang Sistem Visual.
          </h1>

          <p className="font-body text-body-lg text-light-on-primary-container max-w-prose text-pretty">
            Mahasiswa Teknik Informatika Universitas 17 Agustus 1945 Surabaya yang merancang antarmuka digital intuitif sekaligus mengeksplorasi teknologi pengolahan citra berbasis data.
          </p>

          <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
            <button
              type="button"
              onClick={() => onNavigate('portofolio')}
              className="inline-flex items-center justify-center gap-gutter-sm px-6 py-3 rounded bg-light-surface text-light-primary font-body text-label-lg hover:bg-light-secondary-container transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary-container focus-visible:ring-offset-2 focus-visible:ring-offset-light-primary"
            >
              <span>Lihat Proyek</span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('kontak')}
              className="inline-flex items-center justify-center gap-gutter-sm px-6 py-3 rounded bg-light-primary-container text-light-on-primary border border-light-on-primary-container font-body text-label-lg hover:bg-light-secondary hover:border-light-secondary transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary-container focus-visible:ring-offset-2 focus-visible:ring-offset-light-primary"
            >
              <span>Hubungi Saya</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
