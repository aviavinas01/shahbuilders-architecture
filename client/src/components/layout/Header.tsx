import { Link } from 'react-router';

export default function Header() {
  return (
    <header className="border-b border-black/10">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
        <Link to="/" className="text-lg font-semibold tracking-tight">
          Studio
        </Link>
        <nav className="text-sm text-stone">{/* Navigation goes here */}</nav>
      </div>
    </header>
  );
}
