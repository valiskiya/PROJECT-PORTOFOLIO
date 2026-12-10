import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  PROJECTS,
  type PageId,
  type ProjectCategory,
  type ProjectItem,
} from '../data/portfolioData';
import { SafeImage } from '../components/SafeImage';
import { ProjectDetailModal } from '../components/ProjectDetailModal';

const FILTER_CATEGORIES: ProjectCategory[] = [
  'Semua',
  'UI/UX Design',
  'Mobile App',
  'Computer Vision',
];

interface PortofolioPageProps {
  onNavigate: (page: PageId) => void;
}

export function PortofolioPage({ onNavigate }: PortofolioPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('Semua');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const filteredProjects =
    selectedCategory === 'Semua'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === selectedCategory);

  return (
    <div className="max-w-6xl mx-auto w-full px-6 sm:px-page-margin py-10 sm:py-section flex flex-col gap-gutter-xl">
      {/* Header & Category Filters */}
      <section className="flex flex-col gap-gutter-lg">
        <h1 className="font-headline text-headline-lg text-light-primary text-balance">
          Portofolio Proyek
        </h1>

        <div
          className="flex flex-wrap items-center gap-gutter-sm"
          role="group"
          aria-label="Filter kategori proyek"
        >
          {FILTER_CATEGORIES.map((category) => {
            const isSelected = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setSelectedCategory(category)}
                className={`inline-flex items-center px-4 py-2 rounded-full font-body text-label-md border transition-colors duration-state-change whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary focus-visible:ring-offset-2 ${
                  isSelected
                    ? 'bg-light-secondary text-light-on-secondary border-light-secondary'
                    : 'bg-light-surface text-light-on-surface-variant border-light-outline-variant hover:border-light-secondary hover:text-light-secondary'
                }`}
              >
                <span>{category}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* 3-Column Project Cards Grid */}
      <section
        aria-label="Daftar proyek portofolio"
        className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch"
      >
        {filteredProjects.map((project) => (
          <article
            key={project.id}
            className="bg-light-surface border border-light-outline-variant rounded-md overflow-hidden flex flex-col justify-between h-full"
          >
            <div>
              <button
                type="button"
                onClick={() => setActiveProject(project)}
                aria-label={`Buka pratinjau ${project.title}`}
                className="block aspect-video w-full bg-light-surface-container-low border-b border-light-outline-variant overflow-hidden text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-light-secondary group"
              >
                <SafeImage
                  src={project.imageSrc}
                  alt={project.imageAlt}
                  fallbackTitle={project.title}
                  className="w-full h-full object-cover transition-transform duration-surface-enter group-hover:scale-[1.02]"
                />
              </button>

              <div className="p-gutter-lg flex flex-col gap-gutter-sm">
                <span className="inline-flex self-start px-3 py-1 rounded-full bg-accent-soft text-on-accent-soft font-body text-label-sm">
                  {project.category}
                </span>
                <h2 className="font-body text-title-lg text-light-on-surface">
                  {project.title}
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  {project.shortDescription}
                </p>
              </div>
            </div>

            <footer className="px-gutter-lg pb-gutter-lg pt-gutter-sm border-t border-light-surface-container">
              <button
                type="button"
                onClick={() => setActiveProject(project)}
                className="inline-flex items-center gap-gutter-xs font-body text-label-lg text-light-secondary hover:text-light-primary transition-colors duration-state-change whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary rounded py-1"
              >
                <span>Lihat Detail</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </footer>
          </article>
        ))}
      </section>

      <ProjectDetailModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
        onContactClick={() => onNavigate('kontak')}
      />
    </div>
  );
}
