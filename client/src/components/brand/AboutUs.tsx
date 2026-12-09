import { projects } from '@/data/projects';
import { optimizedImageUrl, responsiveImageSrcSet } from '@/lib/images';

const aboutImage = projects[0];

export default function AboutUs() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="bg-white px-4 pb-28 pt-20 text-black sm:px-8 sm:pb-36 sm:pt-28"
    >
      <div className="mx-auto grid max-w-[1480px] gap-10 lg:grid-cols-[1.15fr_0.95fr_0.8fr] lg:items-stretch lg:gap-10">
        <div className="flex flex-col items-start justify-between gap-10 lg:py-1">
          <h2
            id="about-heading"
            className="text-2xl font-normal uppercase tracking-tight sm:text-4xl"
          >
            About Us
          </h2>
          <a
            href="#about-story"
            className="group inline-flex items-center gap-1 rounded-full bg-[#f3f3f3] py-1.5 pl-5 pr-1.5 text-xs font-medium text-black transition-colors hover:bg-black hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
          >
            <span className="px-2">About Us</span>
            <span
              aria-hidden="true"
              className="grid size-10 place-items-center rounded-full bg-black text-base text-white transition-colors group-hover:bg-white group-hover:text-black"
            >
              &#8599;
            </span>
          </a>
        </div>

        <figure className="relative aspect-[3/4] overflow-hidden bg-[#eeece9] lg:aspect-auto lg:min-h-[42rem]">
          <img
            src={optimizedImageUrl(aboutImage.image, 1280, 82)}
            srcSet={responsiveImageSrcSet(aboutImage.image, [480, 640, 960, 1280], 82)}
            sizes="(max-width: 1023px) 100vw, 32vw"
            alt={aboutImage.imageAlt}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover grayscale"
          />
          <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/65 to-transparent px-5 pb-5 pt-16 text-sm text-white">
            Architecture shaped around everyday life
          </figcaption>
        </figure>

        <div className="flex flex-col justify-between gap-12 lg:py-1">
          <blockquote className="max-w-sm text-xl font-normal uppercase leading-[1.25] sm:text-2xl">
            “Thoughtful spaces, shaped by light, landscape, and everyday life.”
          </blockquote>
          <p id="about-story" className="max-w-md text-sm leading-relaxed text-black/80 sm:text-base">
            Shah Builders &amp; Architecture brings thoughtful design and the craft of building
            together. We shape contemporary homes around light, material, and the rhythms of
            everyday life, creating places that feel grounded in their setting and personal to
            the people who live in them.
          </p>
        </div>
      </div>
    </section>
  );
}
