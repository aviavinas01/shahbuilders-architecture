import { useEffect, useRef } from 'react';
import { Link } from 'react-router';
import { projects } from '@/data/projects';
import { optimizedImageUrl, responsiveImageSrcSet } from '@/lib/images';

type ProjectGridProps = {
  allProjects?: boolean;
};

export default function ProjectGrid({ allProjects = false }: ProjectGridProps) {
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cards = gridRef.current?.querySelectorAll<HTMLElement>('.project-card');
    if (!cards) return;

    if (!('IntersectionObserver' in window)) {
      cards.forEach((card) => card.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 },
    );

    cards.forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="projects" className="scroll-mt-0 bg-white px-4 pb-20 pt-12 text-black sm:px-8 sm:pb-28 sm:pt-24">
      <div className="mx-auto max-w-[1480px]">
        <div id="project-grid" ref={gridRef} className="grid grid-cols-2 gap-2 sm:gap-3 lg:grid-cols-4 lg:gap-2">
          <div className="col-span-2 flex min-h-44 flex-col items-start pb-3 pt-1 sm:min-h-56 lg:min-h-0 lg:pb-6">
            <h2 className="text-2xl font-normal uppercase tracking-tight sm:text-3xl">
              Projects
            </h2>
          </div>

          {projects.map((project, index) => (
            <article
              key={project.title}
              className={`project-card group relative min-w-0 overflow-hidden bg-[#eeece9] ${
                !allProjects && index >= 6
                  ? 'hidden'
                  : !allProjects && index >= 4
                    ? 'hidden lg:block'
                    : ''
              }`}
              style={{ transitionDelay: `${(index % 4) * 110}ms` }}
            >
              <div className="relative aspect-[4/5] overflow-hidden lg:aspect-[0.92/1]">
                <img
                  src={optimizedImageUrl(project.image, 960, 78)}
                  srcSet={responsiveImageSrcSet(project.image, [320, 480, 640, 960, 1280], 78)}
                  sizes="(max-width: 639px) 50vw, (max-width: 1023px) 50vw, 25vw"
                  alt={project.imageAlt}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover grayscale transition-[filter,transform] duration-700 ease-out group-hover:scale-[1.025] group-hover:grayscale-0 group-focus-within:grayscale-0"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent"
                />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-3 text-white sm:p-5">
                  <div>
                    <p className="text-[9px] font-normal uppercase tracking-[0.1em] sm:text-[11px]">
                      {project.location}
                    </p>
                    <h3 className="mt-1 text-sm font-medium leading-tight sm:text-xl">
                      {project.title}
                    </h3>
                  </div>
                  <span className="shrink-0 text-[9px] uppercase tracking-wide text-white/85 sm:text-[11px]">
                    {String(index + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
        {!allProjects && (
          <div className="mt-10 flex justify-center sm:mt-14">
            <Link
              to="/projects"
              className="group inline-flex items-center gap-1 rounded-full bg-[#f3f3f3] py-1.5 pl-5 pr-1.5 text-xs font-medium text-black transition-colors hover:bg-black hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
            >
              <span className="px-2">More Projects</span>
              <span
                aria-hidden="true"
                className="grid size-10 place-items-center rounded-full bg-black text-base text-white transition-colors group-hover:bg-white group-hover:text-black"
              >
                &#8599;
              </span>
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
