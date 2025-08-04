import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import DigitalServices from '@/components/DigitalServices';
import AIAutomation from '@/components/AIAutomation';
import Copywriting from '@/components/Copywriting';
import ChooseYourPath from '@/components/ChooseYourPath';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen text-white relative">
      <Navbar />
      <Hero />
      <DigitalServices />
      <AIAutomation />
      <Copywriting />
      <ChooseYourPath />
      <Footer />
    </div>
  );
}