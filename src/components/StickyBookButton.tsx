import { useState, useEffect } from 'react';
import { Calendar } from 'lucide-react';

export default function StickyBookButton() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const heroSection = document.querySelector('section');
      if (heroSection) {
        const heroBottom = heroSection.offsetTop + heroSection.offsetHeight;
        setIsVisible(window.scrollY > heroBottom);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <button
      onClick={scrollToContact}
      className={`fixed bottom-6 right-6 z-50 bg-transparent border-2 border-white/90 hover:border-blue-400 text-white px-6 py-4 rounded-full shadow-2xl transition-all duration-300 transform hover:scale-110 flex items-center space-x-2 lg:hidden hover:shadow-blue-400/70 ${
        isVisible ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0 pointer-events-none'
      }`}
      style={{ textShadow: '0 2px 4px rgba(0, 0, 0, 0.8)' }}
    >
      <Calendar className="w-5 h-5" />
      <span className="font-bold">Book Now</span>
    </button>
  );
}
