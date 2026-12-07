import { useEffect, useRef } from 'react';
import { projects } from '@/data/projects';
import { optimizedImageUrl, responsiveImageSrcSet } from '@/lib/images';

export default function ProjectGrid() {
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
    <section id="projects" className="scroll-mt-0 bg-white px-2 pb-24 pt-12 text-[#373532] sm:px-8 sm:pb-32 sm:pt-52">
      <div className="mx-auto max-w-[1480px]">
        <h2 className="text-center text-[11px] font-light uppercase tracking-[0.2em] sm:text-[22px] sm:tracking-[0.34em]">
          SHAH BUILDERS &amp; ARCHITECTURE
        </h2>
        <h3 className="mt-20 text-center text-sm font-light uppercase sm:mt-24 sm:text-base">
          Projects
        </h3>

        <div ref={gridRef} className="mt-10 grid grid-cols-2 gap-x-2 gap-y-8 sm:gap-x-8 sm:gap-y-14 lg:mt-12 lg:grid-cols-3 lg:gap-x-[7vw]">
          {projects.map((project, index) => (
            <article
              key={project.title}
              className="project-card group min-w-0"
              style={{ transitionDelay: `${(index % 3) * 110}ms` }}
            >
              <div className="relative aspect-[3/5] overflow-hidden bg-[#eeece9] md:aspect-[3/2]">
                <img
                  src={optimizedImageUrl(project.image, 960, 78)}
                  srcSet={responsiveImageSrcSet(project.image, [320, 480, 640, 960, 1280], 78)}
                  sizes="(max-width: 639px) 50vw, (max-width: 1023px) 50vw, 33vw"
                  alt={project.imageAlt}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.015]"
                />
                <div
                  aria-hidden="true"
                  className="project-vignette pointer-events-none absolute inset-0"
                />
              </div>
              <div className="mt-3 flex items-center justify-between border-b border-[#a5a29e] pb-1.5 text-[10px] uppercase text-[#77736e] sm:text-[11px]">
                <span>{project.location}</span>
                <span>{String(index + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}</span>
              </div>
              <h4 className="mt-2 text-sm font-light leading-snug sm:text-base">{project.title}</h4>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}