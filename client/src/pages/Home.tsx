import { useEffect, useState } from 'react';
import { api } from '@/lib/api';

export default function Home() {
  const [status, setStatus] = useState('checking…');

  useEffect(() => {
    api
      .get<{ status: string }>('/health')
      .then((r) => setStatus(r.status))
      .catch(() => setStatus('unreachable'));
  }, []);

  return (
    <section className="mx-auto max-w-7xl px-6 py-24">
      <h1 className="font-display text-5xl font-semibold tracking-tight">Ready for the design.</h1>
      <p className="mt-4 text-stone">
        API status: <span className="font-mono text-ink">{status}</span>
      </p>
    </section>
  );
}
