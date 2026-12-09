import { projects } from '@/data/projects';
import { optimizedImageUrl } from '@/lib/images';

const videoPath = '/videos/shah-architecture-film.mp4';

export default function VideoSection() {
  return (
    <section aria-labelledby="video-heading" className="bg-white pb-20 pt-16 text-black sm:pb-28 sm:pt-24">
      <h2
        id="video-heading"
        className="px-4 pb-6 text-2xl font-normal uppercase tracking-tight sm:px-8 sm:pb-8 sm:text-4xl"
      >
        Shah: In Motion
      </h2>
      <div className="relative flex min-h-[26rem] items-center justify-center bg-black px-4 py-12 sm:min-h-[40rem] sm:px-[10vw] sm:py-16">
        <video
          aria-label="Shah Builders & Architecture film"
          className="aspect-video w-full max-w-[1120px] rounded-md bg-black object-cover"
          controls
          playsInline
          preload="none"
          poster={optimizedImageUrl(projects[0].image, 1600, 82)}
        >
          <source src={videoPath} type="video/mp4" />
          Your browser does not support embedded video.
        </video>
        <a
          href={videoPath}
          target="_blank"
          rel="noreferrer"
          className="absolute bottom-5 right-5 inline-flex items-center gap-1 rounded-full bg-white py-1.5 pl-5 pr-1.5 text-xs font-medium text-black transition-colors hover:bg-[#e8e8e8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:bottom-8 sm:right-8"
        >
          <span className="px-2">Watch Film</span>
          <span
            aria-hidden="true"
            className="grid size-10 place-items-center rounded-full bg-black text-base text-white"
          >
            &#8599;
          </span>
        </a>
      </div>
    </section>
  );
}
