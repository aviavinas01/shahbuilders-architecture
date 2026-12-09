import { projects } from '@/data/projects';
import { optimizedImageUrl } from '@/lib/images';

const videoPath = '/videos/shah-architecture-film.mp4';

export default function VideoSection() {
  return (
    <section aria-labelledby="video-heading" className="bg-white pb-12 pt-10 text-black sm:pb-16 sm:pt-14">
      <h2
        id="video-heading"
        className="px-4 pb-4 text-xl font-normal uppercase tracking-tight sm:px-8 sm:pb-6 sm:text-3xl"
      >
        Shah: In Motion
      </h2>
      <div className="flex flex-col items-center gap-4 bg-black px-4 py-5 sm:gap-5 sm:px-[10vw] sm:py-8">
        <video
          aria-label="Shah Builders & Architecture film"
          className="aspect-video w-full max-w-[1040px] rounded-md bg-black object-cover"
          autoPlay
          controls
          loop
          muted
          playsInline
          preload="auto"
          poster={optimizedImageUrl(projects[0].image, 1600, 82)}
        >
          <source src={videoPath} type="video/mp4" />
          Your browser does not support embedded video.
        </video>
        <a
          href={videoPath}
          target="_blank"
          rel="noreferrer"
          className="group inline-flex self-end items-center gap-1 rounded-full bg-[#f3f3f3] py-1.5 pl-5 pr-1.5 text-xs font-medium text-black transition-colors hover:bg-black hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
        >
          <span className="px-2">Watch Film</span>
          <span
            aria-hidden="true"
            className="grid size-10 place-items-center rounded-full bg-black text-base text-white transition-colors group-hover:bg-white group-hover:text-black"
          >
            &#8599;
          </span>
        </a>
      </div>
    </section>
  );
}
