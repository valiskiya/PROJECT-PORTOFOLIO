import {
  PenTool,
  LayoutGrid,
  Code2,
  ScanSearch,
  BarChart3,
  BrainCircuit,
  GraduationCap,
} from 'lucide-react';
import { SKILLS, type SkillItem } from '../data/portfolioData';

function renderSkillIcon(icon: SkillItem['icon']) {
  const iconClass = 'w-5 h-5';
  switch (icon) {
    case 'design':
      return <PenTool className={iconClass} aria-hidden="true" />;
    case 'wireframe':
      return <LayoutGrid className={iconClass} aria-hidden="true" />;
    case 'code':
      return <Code2 className={iconClass} aria-hidden="true" />;
    case 'image':
      return <ScanSearch className={iconClass} aria-hidden="true" />;
    case 'analytics':
      return <BarChart3 className={iconClass} aria-hidden="true" />;
    case 'neurology':
      return <BrainCircuit className={iconClass} aria-hidden="true" />;
  }
}

export function TentangSayaPage() {
  return (
    <div className="max-w-6xl mx-auto w-full px-6 sm:px-page-margin py-10 sm:py-section">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-stretch">
        {/* Left Column: Tentang Saya (Primary Color Card) */}
        <section className="lg:col-span-5 bg-light-primary text-light-on-primary rounded-lg p-gutter-lg sm:p-gutter-xl flex flex-col justify-between gap-gutter-lg">
          <div className="flex flex-col gap-gutter-lg">
            <h1 className="font-headline text-headline-lg text-light-on-primary text-balance">
              Tentang Saya
            </h1>
            <p className="font-body text-body-lg text-light-on-primary text-pretty">
              Saya adalah mahasiswa Teknik Informatika di Universitas 17 Agustus 1945 Surabaya yang memadukan pemikiran rekayasa perangkat lunak dengan kepekaan desain visual. Selama masa studi, saya aktif membangun solusi web dan aplikasi yang mengutamakan kejelasan alur pengguna serta keterbacaan informasi.
            </p>
            <p className="font-body text-body-lg text-light-on-primary-container text-pretty">
              Selain berfokus pada desain antarmuka UI/UX, saya juga menaruh minat mendalam pada karakteristik sensor dan pengolahan citra digital. Saya mengeksplorasi ekstraksi fitur citra multispektral serta pemodelan deep learning untuk menjembatani sistem visual berbasis data dengan antarmuka yang mudah digunakan.
            </p>
          </div>
          <div className="pt-gutter-md border-t border-light-primary-container flex items-center gap-gutter-sm">
            <GraduationCap className="w-5 h-5 text-light-on-primary-container shrink-0" aria-hidden="true" />
            <span className="font-body text-label-md text-light-on-primary-container">
              Teknik Informatika · UNTAG Surabaya
            </span>
          </div>
        </section>

        {/* Right Column: Skills Grid Section (6 Cards) */}
        <section className="lg:col-span-7 flex flex-col gap-gutter-lg">
          <h2 className="font-headline text-headline-md text-light-primary">
            Keahlian Utama
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md items-stretch flex-1">
            {SKILLS.map((skill) => (
              <article
                key={skill.id}
                className="bg-light-surface border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-sm h-full"
              >
                <div className="w-10 h-10 rounded bg-accent-soft text-light-secondary flex items-center justify-center shrink-0">
                  {renderSkillIcon(skill.icon)}
                </div>
                <div>
                  <h3 className="font-body text-title-md text-light-on-surface">
                    {skill.title}
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-variant mt-1">
                    {skill.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
