import { Link } from 'react-router';
import Wordmark from './Wordmark';

export default function BrandLogo() {
  return (
    <Link
      to="/"
      aria-label="Shah Architecture home"
      className="brand-link absolute left-5 top-5 z-40 block w-[142px] text-white sm:left-8 sm:top-7 sm:w-[185px]"
    >
      <Wordmark />
    </Link>
  );
}