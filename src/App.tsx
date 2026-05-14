import Header from './components/Header';
import Hero from './components/Hero';
import QuoteForm from './components/QuoteForm';
import Services from './components/Services';
import WhyChooseUs from './components/WhyChooseUs';
import OfferBanner from './components/OfferBanner';
import Process from './components/Process';
import Gallery from './components/Gallery';
import Reviews from './components/Reviews';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';
import StickyMobileBar from './components/StickyMobileBar';

export default function App() {
  return (
    <div className="min-h-screen bg-white" style={{ fontFamily: 'Inter, sans-serif' }}>
      <Header />
      <main>
        <Hero />
        <QuoteForm />
        <Services />
        <WhyChooseUs />
        <OfferBanner />
        <Process />
        <Gallery />
        <Reviews />
        <FAQ />
        <Contact />
        <FinalCTA />
      </main>
      <Footer />
      <StickyMobileBar />
    </div>
  );
}
