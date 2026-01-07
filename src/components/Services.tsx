import { Car, Calendar, Headphones } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const services = [
  {
    icon: Car,
    title: 'Professional Car Detailing',
    description: 'Interior & exterior detailing done with care and attention to detail.',
  },
  {
    icon: Calendar,
    title: 'Easy Appointment Scheduling',
    description: 'Book your service quickly and easily — no hassle.',
  },
  {
    icon: Headphones,
    title: 'Customer Support You Can Reach',
    description: 'Questions? Changes? Our team is here to help.',
  },
];

export default function Services() {
  const { elementRef: headerRef, isVisible: headerVisible } = useScrollAnimation();
  const { elementRef: cardsRef, isVisible: cardsVisible } = useScrollAnimation();

  return (
    <section id="services" className="py-20 bg-white relative z-10 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-60"
          style={{
            backgroundImage: "url('https://images.pexels.com/photos/3802510/pexels-photo-3802510.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1280&dpr=2')"
          }}
        ></div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div
          ref={headerRef}
          className={`text-center mb-16 bg-transparent p-8 rounded-xl max-w-2xl mx-auto transition-all duration-700 ${
            headerVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4" style={{ textShadow: '0 2px 8px rgba(0, 0, 0, 0.9)' }}>
            What We Do
          </h2>
          <div className="w-24 h-1 bg-blue-400 mx-auto shadow-lg"></div>
        </div>

        <div ref={cardsRef} className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-12">
          {services.map((service, index) => (
            <div
              key={index}
              className={`text-center p-8 rounded-xl transition-all duration-700 transform bg-transparent border-2 border-white/40 card-hover hover:border-blue-400 ${
                cardsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <div className="bg-transparent border-2 border-blue-400 w-20 h-20 rounded-full flex items-center justify-center mb-6 mx-auto transition-all duration-300 hover:border-white hover:shadow-lg hover:shadow-blue-400/50 hover:scale-110 group">
                <service.icon className="w-10 h-10 text-blue-400 group-hover:text-white transition-colors duration-300" strokeWidth={2.5} />
              </div>
              <h3 className="text-xl font-bold text-white mb-3" style={{ textShadow: '0 2px 6px rgba(0, 0, 0, 0.9)' }}>
                {service.title}
              </h3>
              <p className="text-white leading-relaxed text-base font-medium" style={{ textShadow: '0 1px 4px rgba(0, 0, 0, 0.8)' }}>
                {service.description}
              </p>
            </div>
          ))}
        </div>

        <div className="text-center">
          <p className="text-lg text-white font-bold max-w-3xl mx-auto bg-transparent p-6 rounded-xl border-2 border-white/40" style={{ textShadow: '0 2px 6px rgba(0, 0, 0, 0.9)' }}>
            We focus on quality, convenience, and customer satisfaction — every time.
          </p>
        </div>
      </div>
    </section>
  );
}
