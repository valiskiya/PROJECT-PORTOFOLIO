import { useState, type FormEvent } from 'react';
import { Briefcase, Terminal, GraduationCap, CheckCircle2, AlertCircle } from 'lucide-react';
import { CONTACT_INFO } from '../data/portfolioData';

interface FormErrors {
  nama?: string;
  email?: string;
  pesan?: string;
}

export function KontakPage() {
  const [nama, setNama] = useState('');
  const [email, setEmail] = useState('');
  const [pesan, setPesan] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedName, setSubmittedName] = useState<string | null>(null);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!nama.trim()) {
      nextErrors.nama = 'Mohon masukkan nama lengkap Anda.';
    }
    if (!email.trim()) {
      nextErrors.email = 'Mohon masukkan alamat email Anda.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Format alamat email belum valid.';
    }
    if (!pesan.trim()) {
      nextErrors.pesan = 'Mohon tuliskan pesan Anda terlebih dahulu.';
    }
    return nextErrors;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmittedName(null);
      return;
    }

    setErrors({});
    setSubmittedName(nama.trim());
    setNama('');
    setEmail('');
    setPesan('');
  };

  return (
    <div className="max-w-6xl mx-auto w-full px-6 sm:px-page-margin py-10 sm:py-section flex flex-col gap-gutter-xl">
      {/* Page Heading & Invitation */}
      <section className="flex flex-col gap-gutter-sm">
        <h1 className="font-headline text-headline-lg text-light-primary text-balance">
          Hubungi Saya
        </h1>
        <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
          Tertarik berdiskusi mengenai proyek desain UI/UX atau pengembangan sistem? Kirim pesan melalui formulir berikut.
        </p>
      </section>

      {/* Two-Column Contact Layout */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
        {/* Left Column: Contact Form */}
        <div className="lg:col-span-7 bg-light-surface border border-light-outline-variant rounded-md p-gutter-lg sm:p-gutter-xl">
          <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-lg" noValidate>
            <label className="flex flex-col gap-gutter-xs w-full">
              <span className="font-body text-label-lg text-light-on-surface">
                Nama Lengkap
              </span>
              <input
                type="text"
                name="nama"
                value={nama}
                onChange={(e) => {
                  setNama(e.target.value);
                  if (errors.nama) setErrors((prev) => ({ ...prev, nama: undefined }));
                }}
                aria-invalid={Boolean(errors.nama)}
                placeholder="Masukkan nama lengkap Anda"
                className="w-full rounded border border-light-outline-variant bg-light-surface px-4 py-3 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-secondary focus:ring-1 focus:ring-light-secondary focus:outline-none transition-colors duration-state-change"
              />
              {errors.nama && (
                <span className="inline-flex items-center gap-1.5 font-body text-label-sm text-light-error mt-0.5">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>{errors.nama}</span>
                </span>
              )}
            </label>

            <label className="flex flex-col gap-gutter-xs w-full">
              <span className="font-body text-label-lg text-light-on-surface">
                Email
              </span>
              <input
                type="email"
                name="email"
                inputMode="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                }}
                aria-invalid={Boolean(errors.email)}
                placeholder="nama@domain.com"
                className="w-full rounded border border-light-outline-variant bg-light-surface px-4 py-3 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-secondary focus:ring-1 focus:ring-light-secondary focus:outline-none transition-colors duration-state-change"
              />
              {errors.email && (
                <span className="inline-flex items-center gap-1.5 font-body text-label-sm text-light-error mt-0.5">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>{errors.email}</span>
                </span>
              )}
            </label>

            <label className="flex flex-col gap-gutter-xs w-full">
              <span className="font-body text-label-lg text-light-on-surface">
                Pesan
              </span>
              <textarea
                name="pesan"
                rows={5}
                value={pesan}
                onChange={(e) => {
                  setPesan(e.target.value);
                  if (errors.pesan) setErrors((prev) => ({ ...prev, pesan: undefined }));
                }}
                aria-invalid={Boolean(errors.pesan)}
                placeholder="Tuliskan pesan atau detail proyek yang ingin didiskusikan..."
                className="w-full rounded border border-light-outline-variant bg-light-surface px-4 py-3 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-secondary focus:ring-1 focus:ring-light-secondary focus:outline-none transition-colors duration-state-change resize-y"
              />
              {errors.pesan && (
                <span className="inline-flex items-center gap-1.5 font-body text-label-sm text-light-error mt-0.5">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>{errors.pesan}</span>
                </span>
              )}
            </label>

            <div className="flex flex-wrap items-center justify-between gap-gutter-md">
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-gutter-sm px-6 py-3 rounded bg-light-primary text-light-on-primary font-body text-label-lg hover:bg-light-primary-container transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary focus-visible:ring-offset-2"
              >
                <span>Kirim Pesan</span>
              </button>

              {submittedName && (
                <div
                  role="status"
                  className="inline-flex items-center gap-2 font-body text-label-md text-light-secondary"
                >
                  <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>
                    Terima kasih, {submittedName}. Pesan Anda siap dikirim.
                  </span>
                </div>
              )}
            </div>
          </form>
        </div>

        {/* Right Column: Info & Links Card */}
        <aside className="lg:col-span-5 bg-light-surface border border-light-outline-variant rounded-md p-gutter-lg sm:p-gutter-xl flex flex-col gap-gutter-lg">
          <h2 className="font-headline text-title-lg text-light-primary">
            Informasi &amp; Tautan
          </h2>

          <div className="flex flex-col gap-gutter-md">
            {/* LinkedIn */}
            <a
              href={CONTACT_INFO.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-light-surface border border-light-outline-variant rounded p-gutter-md flex items-center gap-gutter-md hover:border-light-secondary hover:bg-light-surface-container-low transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary"
            >
              <div className="w-10 h-10 rounded bg-accent-soft text-light-secondary flex items-center justify-center shrink-0">
                <Briefcase className="w-5 h-5" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <p className="font-body text-label-md text-light-on-surface-variant">
                  LinkedIn
                </p>
                <p className="font-body text-body-md text-light-on-surface break-all">
                  {CONTACT_INFO.linkedinLabel}
                </p>
              </div>
            </a>

            {/* GitHub */}
            <a
              href={CONTACT_INFO.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-light-surface border border-light-outline-variant rounded p-gutter-md flex items-center gap-gutter-md hover:border-light-secondary hover:bg-light-surface-container-low transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary"
            >
              <div className="w-10 h-10 rounded bg-accent-soft text-light-secondary flex items-center justify-center shrink-0">
                <Terminal className="w-5 h-5" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <p className="font-body text-label-md text-light-on-surface-variant">
                  GitHub
                </p>
                <p className="font-body text-body-md text-light-on-surface break-all">
                  {CONTACT_INFO.githubLabel}
                </p>
              </div>
            </a>

            {/* Academic Affiliation */}
            <div className="bg-light-surface-container-low border border-light-outline-variant rounded p-gutter-md flex items-center gap-gutter-md">
              <div className="w-10 h-10 rounded bg-accent-soft text-light-secondary flex items-center justify-center shrink-0">
                <GraduationCap className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <p className="font-body text-label-md text-light-on-surface-variant">
                  Afiliasi Akademik
                </p>
                <p className="font-body text-body-md text-light-on-surface">
                  {CONTACT_INFO.affiliation}
                </p>
              </div>
            </div>
          </div>
        </aside>
      </section>
    </div>
  );
}
