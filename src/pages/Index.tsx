import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { HeroSection } from '@/components/HeroSection';
import { FeaturedStoriesSection } from '@/components/FeaturedStoriesSection';
import { CategoriesSection } from '@/components/CategoriesSection';
import { FeaturesSection } from '@/components/FeaturesSection';
import { TrustSection } from '@/components/TrustSection';
import { AuthorsSection } from '@/components/AuthorsSection';
import { CTASection } from '@/components/CTASection';

const Index = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1">
        <HeroSection />
        <FeaturedStoriesSection />
        <CategoriesSection />
        <FeaturesSection />
        <TrustSection />
        <AuthorsSection />
        <CTASection />
      </main>
      
      <Footer />
    </div>
  );
};

export default Index;
