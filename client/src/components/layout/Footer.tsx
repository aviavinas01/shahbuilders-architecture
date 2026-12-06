import Wordmark from '@/components/brand/Wordmark';

export default function Footer() {
  return (
    <footer className="bg-[#303030] text-white/85">
      <div className="mx-auto flex min-h-[360px] max-w-7xl flex-col items-center px-6 py-10 text-center sm:py-12">
        <nav aria-label="Footer information" className="flex flex-wrap justify-center gap-x-3 gap-y-2 text-[10px] uppercase">
          <span>Contact</span>
          <span>Map</span>
          <span>Timeline</span>
          <span>Privacy Policy</span>
        </nav>
        <p className="mt-9 text-[10px] underline underline-offset-2">EN · NP</p>
        <div role="img" aria-label="SHAH" className="mt-8 w-[210px] text-white sm:w-[240px]">
          <Wordmark />
        </div>
        <p className="mt-2 text-[9px] uppercase tracking-[0.28em]">
          SHAH BUILDERS &amp; ARCHITECTURE
        </p>
        <p className="mt-5 text-[10px] uppercase tracking-[0.14em]">Kathmandu, Nepal</p>
        <p className="mt-7 text-[10px] leading-relaxed">
          © {new Date().getFullYear()} SHAH BUILDERS &amp; ARCHITECTURE
          <span className="mx-1.5">—</span>
          Site by{' '}
          <a
            href="https://orient.com"
            target="_blank"
            rel="noreferrer"
            aria-label="Site by ort, orient.com, Kathmandu, Nepal"
            className="site-credit relative inline-flex items-baseline font-light text-white underline underline-offset-2"
          >
            <span aria-hidden="true" className="site-credit-short">
              ort
            </span>
            <span aria-hidden="true" className="site-credit-full">
              orientstudio.com. - Kathmandu, Nepal
            </span>
          </a>
        </p>
      </div>
    </footer>
  );
}
