import { projects } from '@/data/projects';
import { optimizedImageUrl, responsiveImageSrcSet } from '@/lib/images';

export default function ContemporaryDesigns() {
  return (
    <section
      aria-labelledby="contemporary-designs-heading"
      className="overflow-hidden bg-white pb-24 pt-24 text-black sm:pb-32 sm:pt-36"
    >
      <h2
        id="contemporary-designs-heading"
        className="mb-10 px-4 text-2xl font-normal uppercase tracking-tight sm:mb-14 sm:px-8 sm:text-4xl"
      >
        Contemporary Designs
      </h2>
      <div
        role="region"
        aria-label="Contemporary residential projects"
        tabIndex={0}
        className="design-strip overflow-hidden px-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black sm:px-8"
      >
        <div className="design-marquee-track">
          {[0, 1].map((copy) => (
            <div
              key={copy}
              aria-hidden={copy === 1}
              className="design-marquee-group"
            >
              {projects.map((project, index) => (
                <article
                  key={project.title}
                  className="group relative aspect-[3/5] w-[clamp(240px,19vw,340px)] shrink-0 overflow-hidden bg-[#eeece9]"
                >
                  <img
                    src={optimizedImageUrl(project.image, 960, 82)}
                    srcSet={responsiveImageSrcSet(project.image, [320, 480, 640, 960, 1280], 82)}
                    sizes="(max-width: 639px) 80vw, (max-width: 1023px) 40vw, 19vw"
                    alt={project.imageAlt}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.025]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/35 via-transparent to-black/65"
                  />
                  <div className="absolute inset-x-0 top-0 flex items-center justify-between gap-2 p-4 text-[9px] font-normal uppercase tracking-[0.12em] text-white sm:p-5 sm:text-[10px]">
                    <span>Residential Design</span>
                    <span>{String(index + 1).padStart(2, '0')}</span>
                  </div>
                  <div className="absolute inset-x-0 bottom-0 p-4 text-white sm:p-5">
                    <h3 className="text-lg font-normal leading-tight sm:text-xl">{project.title}</h3>
                    <p className="mt-1 text-[10px] uppercase tracking-[0.1em] text-white/85 sm:text-[11px]">
                      {project.location}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
