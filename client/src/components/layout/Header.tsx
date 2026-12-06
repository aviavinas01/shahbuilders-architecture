export default function Header() {
  const links = ['Projects', 'News', 'Books', 'Staff', 'Recruit', 'Offices'];

  return (
    <header className="absolute inset-x-0 top-0 z-20 flex items-start justify-end px-3 pt-4 text-white sm:px-8 sm:pt-7">
      <nav
        aria-label="Main navigation"
        className="flex flex-col items-end gap-0 text-right md:flex-row md:items-center md:gap-4 md:pt-2 lg:gap-5"
      >
        {links.map((link) => (
          <a
            key={link}
            href={`#${link.toLowerCase()}`}
            className="px-1 text-[18px] font-light uppercase leading-[1.25] text-white transition-colors duration-300 hover:bg-white hover:text-black focus-visible:bg-white focus-visible:text-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white md:px-2 md:py-1 md:text-[10px] md:font-light"
          >
            {link}
          </a>
        ))}
      </nav>
    </header>
  );
}
