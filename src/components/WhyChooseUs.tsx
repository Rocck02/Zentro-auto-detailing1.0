import { CheckCircle2 } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const benefits = [
  'Experienced professionals who care about your vehicle',
  'High-quality products and techniques',
  'Honest pricing with no surprises',
  'Reliable customer support before and after service',
];

export default function WhyChooseUs() {
  const { elementRef: headerRef, isVisible: headerVisible } = useScrollAnimation();
  const { elementRef: contentRef, isVisible: contentVisible } = useScrollAnimation();

  return (
    <section id="about" className="py-20 bg-slate-50 relative z-10 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-55"
          style={{
            backgroundImage: "url('https://images.pexels.com/photos/164634/pexels-photo-164634.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1280&dpr=2')"
          }}
        ></div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div
          ref={headerRef}
          className={`text-center mb-12 bg-transparent p-8 rounded-xl max-w-3xl mx-auto transition-all duration-700 ${
            headerVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4" style={{ textShadow: '0 2px 8px rgba(0, 0, 0, 0.9)' }}>
            Why Customers Choose Zentro
          </h2>
          <div className="w-24 h-1 bg-blue-400 mx-auto shadow-lg"></div>
        </div>

        <div ref={contentRef} className="flex justify-center">
          <div
            className={`bg-transparent p-8 rounded-xl border-2 border-white/40 transition-all duration-700 max-w-3xl ${
              contentVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
            }`}
          >
            <ul className="space-y-5">
              {benefits.map((benefit, index) => (
                <li
                  key={index}
                  className={`flex items-start transition-all duration-700 ${
                    contentVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-5'
                  }`}
                  style={{ transitionDelay: `${index * 100 + 200}ms` }}
                >
                  <CheckCircle2 className="w-7 h-7 text-blue-400 mr-4 flex-shrink-0 mt-0.5" strokeWidth={2.5} />
                  <span className="text-white text-lg leading-relaxed font-medium" style={{ textShadow: '0 1px 4px rgba(0, 0, 0, 0.8)' }}>{benefit}</span>
                </li>
              ))}
            </ul>

            <div className="mt-10 pt-8 border-t border-white/40">
              <p className="text-xl text-white font-bold" style={{ textShadow: '0 2px 6px rgba(0, 0, 0, 0.9)' }}>
                Your car deserves professional care — and we deliver it.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
