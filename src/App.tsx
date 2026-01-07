import Navigation from './components/Navigation';
import Hero from './components/Hero';
import Services from './components/Services';
import WhyChooseUs from './components/WhyChooseUs';
import DetailedServices from './components/DetailedServices';
import CustomerSupport from './components/CustomerSupport';
import CallToAction from './components/CallToAction';
import Contact from './components/Contact';
import Footer from './components/Footer';
import StickyBookButton from './components/StickyBookButton';

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 relative overflow-hidden">
      <div className="tech-grid"></div>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center_top,_var(--tw-gradient-stops))] from-blue-900/15 via-transparent to-transparent"></div>
      <Navigation />
      <Hero />
      <Services />
      <WhyChooseUs />
      <DetailedServices />
      <CustomerSupport />
      <CallToAction />
      <Contact />
      <Footer />
      <StickyBookButton />
    </div>
  );
}

export default App;
