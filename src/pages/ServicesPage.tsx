import { motion } from 'motion/react';
import { Truck, Zap, Award, Globe, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

const ICON_MAP: Record<string, any> = {
  Truck,
  Zap,
  Award,
  Globe,
};

export default function ServicesPage() {
  const { t } = useLanguage();

  const servicesData = [
    { ...t.services.parcel, icon: 'Truck' },
    { ...t.services.rates, icon: 'Zap' },
    { ...t.services.receipts, icon: 'Award' },
    { ...t.services.coverage, icon: 'Globe' },
  ];

  return (
    <div className="pt-20">
      {/* Header */}
      <section className="bg-[#ff6321] py-24 text-center relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <h1 className="text-6xl md:text-8xl font-black text-white uppercase tracking-tighter mb-6">
            {t.services.pageTitle1} <span className="text-[#1a2b4b]">{t.services.pageTitle2}</span>
          </h1>
          <p className="text-xl text-white/90 max-w-2xl mx-auto font-medium">
            {t.services.pageDesc}
          </p>
        </div>
      </section>

      {/* Detailed Services */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-32">
            {servicesData.map((service, index) => {
              const Icon = ICON_MAP[service.icon];
              const isEven = index % 2 === 0;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className={`flex flex-col ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-16 items-center`}
                >
                  <div className="flex-1">
                    <div className="bg-[#f3f4f6] w-20 h-20 rounded-3xl flex items-center justify-center mb-8">
                      <Icon className="text-[#ff6321] w-10 h-10" />
                    </div>
                    <h2 className="text-4xl md:text-5xl font-black text-[#1a2b4b] uppercase tracking-tighter mb-6">
                      {service.title}
                    </h2>
                    <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                      {service.desc}
                    </p>
                    <ul className="space-y-4">
                      {t.services.features.map((item, i) => (
                        <li key={i} className="flex items-center gap-3 text-lg font-bold text-[#1a2b4b]">
                          <CheckCircle2 className="text-[#ff6321] w-6 h-6" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="flex-1 w-full">
                    <div className="aspect-video bg-[#f3f4f6] rounded-[40px] overflow-hidden shadow-2xl relative group">
                      <img 
                        src={`https://images.unsplash.com/photo-1580674271209-40b46a11c284?auto=format&fit=crop&q=80&w=1200&sig=${index}`} 
                        alt={service.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-[#1a2b4b]/20 group-hover:bg-transparent transition-colors" />
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Pricing Note */}
      <section className="py-24 bg-[#1a2b4b] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tighter mb-6">
            {t.services.pricingNote}
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            {t.services.pricingDesc}
          </p>
        </div>
      </section>
    </div>
  );
}
