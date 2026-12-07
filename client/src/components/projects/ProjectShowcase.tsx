import { useCallback, useEffect, useRef, useState } from 'react';
import { featuredProjects } from '@/data/projects';
import { optimizedImageUrl, responsiveImageSrcSet } from '@/lib/images';

export default function ProjectShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [previousIndex, setPreviousIndex] = useState<number | null>(null);
  const [isTransitionActive, setIsTransitionActive] = useState(true);
  const activeIndexRef = useRef(0);
  const project = featuredProjects[activeIndex];
  const previousProject = previousIndex === null ? null : featuredProjects[previousIndex];

  const goToProject = useCallback((nextIndex: number) => {
    const currentIndex = activeIndexRef.current;
    if (nextIndex === currentIndex) return;

    activeIndexRef.current = nextIndex;
    setPreviousIndex(currentIndex);
    setActiveIndex(nextIndex);
    setIsTransitionActive(false);
  }, []);

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      if (document.visibilityState === 'visible') {
        goToProject((activeIndexRef.current + 1) % featuredProjects.length);
      }
    }, 6000);

    return () => window.clearInterval(intervalId);
  }, [goToProject]);

  function showProject(direction: -1 | 1) {
    const nextIndex =
      (activeIndexRef.current + direction + featuredProjects.length) % featuredProjects.length;
    goToProject(nextIndex);
  }

  return (
    <section aria-label="Featured projects" className="relative min-h-screen overflow-hidden">
      {previousProject && (
        <img
          src={optimizedImageUrl(previousProject.image, 1920, 82)}
          srcSet={responsiveImageSrcSet(previousProject.image, [640, 960, 1280, 1600, 1920], 82)}
          sizes="100vw"
          alt=""
          aria-hidden="true"
          decoding="async"
          className={`project-image absolute inset-0 z-0 h-full w-full object-cover ${
            isTransitionActive ? 'is-outgoing' : 'is-visible'
          }`}
        />
      )}
      <img
        key={project.image}
        src={optimizedImageUrl(project.image, 1920, 82)}
        srcSet={responsiveImageSrcSet(project.image, [640, 960, 1280, 1600, 1920], 82)}
        sizes="100vw"
        alt={project.imageAlt}
        fetchPriority="high"
        decoding="async"
        onLoad={() => setIsTransitionActive(true)}
        onError={() => setIsTransitionActive(true)}
        onTransitionEnd={(event) => {
          if (event.propertyName === 'opacity') setPreviousIndex(null);
        }}
        className={`project-image absolute inset-0 z-[1] h-full w-full object-cover ${
          isTransitionActive ? 'is-visible' : ''
        }`}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-black/20" />

      <div className="absolute bottom-5 right-5 z-10 flex max-w-[min(25rem,calc(100%-2.5rem))] items-end gap-4 sm:bottom-8 sm:right-8">
        <div
          key={project.title}
          className="project-caption border border-black/10 bg-[#f5f2ee]/90 px-3 py-2.5 sm:px-4 sm:py-3"
          aria-live="polite"
        >
          <p className="text-[9px] font-light uppercase tracking-[0.14em] text-black/55">
            {project.location}
          </p>
          <h1 className="mt-1 text-sm font-light leading-snug sm:text-base">{project.title}</h1>
          <p className="mt-1 max-w-xs text-[11px] leading-relaxed text-black/70 sm:text-xs">
            {project.description}
          </p>
        </div>
        <div className="mb-1 flex shrink-0 items-center gap-2 text-white">
          <button
            type="button"
            aria-label="Previous project"
            onClick={() => showProject(-1)}
            className="grid size-9 place-items-center border border-white/65 text-lg leading-none transition-colors hover:bg-white hover:text-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            &#8592;
          </button>
          <button
            type="button"
            aria-label="Next project"
            onClick={() => showProject(1)}
            className="grid size-9 place-items-center border border-white/65 text-lg leading-none transition-colors hover:bg-white hover:text-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            &#8594;
          </button>
        </div>
      </div>
      <p className="absolute bottom-8 left-8 z-10 hidden text-[10px] uppercase tracking-[0.14em] text-white/90 sm:block">
        {String(activeIndex + 1).padStart(2, '0')} /{' '}
        {String(featuredProjects.length).padStart(2, '0')}
      </p>
    </section>
  );
}