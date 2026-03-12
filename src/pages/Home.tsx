import Hero from '../components/Hero';
import TrackingSimulator from '../components/TrackingSimulator';
import Services from '../components/Services';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../i18n/LanguageContext';

export default function Home() {
  const { t } = useLanguage();

  return (
    <>
      <Hero />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
        <TrackingSimulator />
      </div>
      
      {/* Brief Services Preview */}
      <Services />
      
      {/* Call to Action Section */}
      <section className="py-24 bg-[#ff6321]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-6xl font-black text-white uppercase tracking-tighter mb-8">
            {t.cta.title}
          </h2>
          <Link 
            to="/contact" 
            className="inline-flex items-center gap-3 bg-[#1a2b4b] text-white px-10 py-5 rounded-2xl font-black text-xl hover:scale-105 transition-transform shadow-2xl"
          >
            {t.cta.button} <ArrowRight />
          </Link>
        </div>
      </section>
    </>
  );
}
