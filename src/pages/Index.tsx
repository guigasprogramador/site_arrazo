import { useEffect } from 'react';
import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import DiferenciaisSection from '@/components/DiferenciaisSection';
import PortfolioSection from '@/components/PortfolioSection';
import AboutSection from '@/components/AboutSection';
import TestimonialsSection from '@/components/TestimonialsSection';
import ProcessSection from '@/components/ProcessSection';
import BlogSection from '@/components/BlogSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';
import FloatingCTA from '@/components/FloatingCTA';

const Index = () => {
  useEffect(() => {
    // Set page title for SEO
    document.title = "Arrazo Arquitetura - Projetos Exclusivos de Arquitetura Residencial e Comercial";
    
    // Add structured data for SEO
    const structuredData = {
      "@context": "https://schema.org",
      "@type": "ArchitecturalService",
      "name": "Arrazo Arquitetura",
      "description": "A Arrazo Arquitetura cria projetos sofisticados e exclusivos para residenciais e comerciais. Design elegante, soluções funcionais e atendimento personalizado.",
      "url": "https://arrazo.com.br",
      "telephone": "+55-11-3456-7890",
      "email": "contato@arrazo.com.br",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Av. Paulista, 1234",
        "addressLocality": "São Paulo",
        "addressRegion": "SP",
        "postalCode": "01310-100",
        "addressCountry": "BR"
      },
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": "-23.5505",
        "longitude": "-46.6333"
      },
      "openingHours": [
        "Mo-Fr 09:00-18:00",
        "Sa 09:00-13:00"
      ],
      "priceRange": "$$$$",
      "sameAs": [
        "https://instagram.com/arrazoarquitetura",
        "https://linkedin.com/company/arrazo-arquitetura",
        "https://facebook.com/arrazoarquitetura"
      ]
    };

    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.text = JSON.stringify(structuredData);
    document.head.appendChild(script);

    return () => {
      // Cleanup script
      const existingScript = document.querySelector('script[type="application/ld+json"]');
      if (existingScript) {
        document.head.removeChild(existingScript);
      }
    };
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main>
        <HeroSection />
        <DiferenciaisSection />
        <PortfolioSection />
        <AboutSection />
        <TestimonialsSection />
        <ProcessSection />
        <BlogSection />
        <ContactSection />
      </main>
      
      <Footer />
      <FloatingCTA />
    </div>
  );
};

export default Index;
