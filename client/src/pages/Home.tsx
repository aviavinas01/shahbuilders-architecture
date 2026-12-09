import Header from '@/components/layout/Header';
import BrandLogo from '@/components/brand/BrandLogo';
import CompanyNameSection from '@/components/brand/CompanyNameSection';
import AboutUs from '@/components/brand/AboutUs';
import Footer from '@/components/layout/Footer';
import ContemporaryDesigns from '@/components/projects/ContemporaryDesigns';
import ProjectGrid from '@/components/projects/ProjectGrid';
import ProjectShowcase from '@/components/projects/ProjectShowcase';
import VideoSection from '@/components/projects/VideoSection';

export default function Home() {
  return (
    <>
      <main className="relative bg-[#241b16] text-[#17130f]">
        <ProjectShowcase />
        <Header />
        <BrandLogo />
        <CompanyNameSection />
        <ProjectGrid />
        <VideoSection />
        <ContemporaryDesigns />
        <AboutUs />
      </main>
      <Footer />
    </>
  );
}
