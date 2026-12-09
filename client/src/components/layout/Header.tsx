type HeaderProps = {
  variant?: 'light' | 'dark';
};

export default function Header({ variant = 'light' }: HeaderProps) {
  const links = ['Projects', 'News', 'Books', 'Staff', 'Recruit', 'Offices'];
  const linkTheme =
    variant === 'dark'
      ? 'text-black hover:bg-black hover:text-white focus-visible:bg-black focus-visible:text-white focus-visible:outline-black'
      : 'text-white hover:bg-white hover:text-black focus-visible:bg-white focus-visible:text-black focus-visible:outline-white';

  return (
    <header className={`absolute inset-x-0 top-0 z-20 flex items-start justify-end px-3 pt-4 sm:px-8 sm:pt-7 ${variant === 'dark' ? 'text-black' : 'text-white'}`}>
      <nav
        aria-label="Main navigation"
        className="flex flex-col items-end gap-0 text-right md:flex-row md:items-center md:gap-4 md:pt-2 lg:gap-5"
      >
        {links.map((link) => (
          <a
            key={link}
            href={`#${link.toLowerCase()}`}
            className={`px-1 text-[18px] font-light uppercase leading-[1.25] transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 md:px-2 md:py-1 md:text-[10px] md:font-light ${linkTheme}`}
          >
            {link}
          </a>
        ))}
      </nav>
    </header>
  );
}
