import { Outlet } from 'react-router';
import BrandLogo from '@/components/brand/BrandLogo';
import Header from './Header';
import Footer from './Footer';

export default function Layout() {
  return (
    <div className="relative flex min-h-screen flex-col">
      <BrandLogo variant="dark" />
      <Header variant="dark" />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
