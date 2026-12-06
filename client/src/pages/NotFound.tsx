import { Link } from 'react-router';

export default function NotFound() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-24">
      <h1 className="text-4xl font-semibold">Page not found</h1>
      <Link to="/" className="mt-6 inline-block underline underline-offset-4">
        Back home
      </Link>
    </section>
  );
}
