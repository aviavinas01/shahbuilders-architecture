import Header from '@/components/layout/Header';
import BrandLogo from '@/components/brand/BrandLogo';
import BrandQuoteSection from '@/components/brand/BrandQuoteSection';
import Footer from '@/components/layout/Footer';
import ProjectGrid from '@/components/projects/ProjectGrid';
import ProjectShowcase from '@/components/projects/ProjectShowcase';

export default function Home() {
  return (
    <>
      <main className="relative bg-[#241b16] text-[#17130f]">
        <ProjectShowcase />
        <Header />
        <BrandLogo />
        <BrandQuoteSection />
        <ProjectGrid />
      </main>
      <Footer />
    </>
  );
}
