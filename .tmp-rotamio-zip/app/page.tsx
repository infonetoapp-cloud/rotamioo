import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import DiscoveryPrompt from '@/components/DiscoveryPrompt';
import FlightOpportunities from '@/components/FlightOpportunities';
import DestinationCards from '@/components/DestinationCards';
import VisaFreeSection from '@/components/VisaFreeSection';
import CheapestRoutes from '@/components/CheapestRoutes';
import WhyNow from '@/components/WhyNow';
import Footer from '@/components/Footer';

export default function Page() {
  return (
    <main className="min-h-screen bg-stone-50">
      <Navbar />
      <Hero />
      <DiscoveryPrompt />
      <FlightOpportunities />
      <DestinationCards />
      <VisaFreeSection />
      <CheapestRoutes />
      <WhyNow />
      <Footer />
    </main>
  );
}
