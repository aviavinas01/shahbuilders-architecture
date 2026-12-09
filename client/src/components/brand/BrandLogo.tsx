import { Link } from 'react-router';
import Wordmark from './Wordmark';

type BrandLogoProps = {
  variant?: 'light' | 'dark';
};

export default function BrandLogo({ variant = 'light' }: BrandLogoProps) {
  return (
    <Link
      to="/"
      aria-label="Shah Architecture home"
      className={`brand-link fixed left-5 top-5 z-40 block w-[142px] sm:left-8 sm:top-7 sm:w-[185px] ${
        variant === 'dark' ? 'text-black' : 'text-white'
      }`}
    >
      <Wordmark />
    </Link>
  );
}