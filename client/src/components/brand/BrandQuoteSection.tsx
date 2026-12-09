import { useState } from 'react';

const quotes = [
  {
    title: 'Patina Is Not Decay',
    text: 'Rain, sun, dust, and human touch transform buildings. These traces are not damage; they are life.',
  },
  {
    title: 'Light Makes a Place',
    text: 'A thoughtful opening can change the rhythm of a room, and the way a day feels within it.',
  },
  {
    title: 'Built Around Everyday Life',
    text: 'The best spaces make ordinary moments feel considered, comfortable, and entirely your own.',
  },
  {
    title: 'A Conversation with the Landscape',
    text: 'Architecture belongs to its setting when it listens to the land, the climate, and the people who live there.',
  },
  {
    title: 'Materials with Meaning',
    text: 'Honest materials bring warmth and character, growing more personal with every passing year.',
  },
];

export default function BrandQuoteSection() {
  const [activeQuote, setActiveQuote] = useState(0);
  const quote = quotes[activeQuote];

  return (
    <>
      <section
        aria-labelledby="company-name"
        className="flex min-h-[38vh] items-center justify-center bg-white px-6 py-32 text-center sm:min-h-[45vh] sm:py-40 lg:py-48"
      >
        <h2
          id="company-name"
          className="text-lg font-normal uppercase tracking-[0.16em] text-black sm:text-2xl sm:tracking-[0.22em]"
        >
          Shah Builders &amp; Architecture
        </h2>
      </section>

      <section
        aria-label="Studio perspectives"
        className="flex min-h-[58vh] flex-col items-center justify-center gap-20 bg-white px-6 py-32 text-center sm:min-h-[62vh] sm:gap-24 sm:py-40"
      >
        <div className="max-w-3xl" aria-live="polite">
          <h3 className="text-base font-normal text-black sm:text-lg">{quote.title}</h3>
          <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-black sm:text-base">
            {quote.text}
          </p>
        </div>

        <div role="group" aria-label="Choose a quote" className="flex items-center gap-2.5">
          {quotes.map((item, index) => (
            <button
              key={item.title}
              type="button"
              aria-label={`Show quote: ${item.title}`}
              aria-pressed={activeQuote === index}
              onClick={() => setActiveQuote(index)}
              className={`size-2.5 rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black ${
                activeQuote === index ? 'bg-black' : 'bg-[#b8b8b8] hover:bg-[#777]'
              }`}
            />
          ))}
        </div>
      </section>
    </>
  );
}
