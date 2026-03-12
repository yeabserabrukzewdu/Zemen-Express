import { motion } from 'motion/react';
import { Truck, Zap, Award, Globe, ArrowRight } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

const ICON_MAP: Record<string, any> = {
  Truck,
  Zap,
  Award,
  Globe,
};

export default function Services() {
  const { t } = useLanguage();

  const servicesData = [
    { ...t.services.parcel, icon: 'Truck' },
    { ...t.services.rates, icon: 'Zap' },
    { ...t.services.receipts, icon: 'Award' },
    { ...t.services.coverage, icon: 'Globe' },
  ];

  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div className="max-w-2xl">
            <h2 className="text-sm font-black text-[#ff6321] uppercase tracking-[0.3em] mb-4">{t.services.badge}</h2>
            <h3 className="text-5xl lg:text-7xl font-black text-[#1a2b4b] leading-none uppercase tracking-tighter">
              {t.services.title1} <br />
              <span className="text-gray-300">{t.services.title2}</span>
            </h3>
          </div>
          <p className="text-xl text-gray-500 max-w-sm mb-2">
            {t.services.description}
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {servicesData.map((service, index) => {
            const Icon = ICON_MAP[service.icon];
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group p-8 rounded-[32px] bg-[#f3f4f6] hover:bg-[#1a2b4b] transition-all duration-500 cursor-pointer"
              >
                <div className="bg-white group-hover:bg-[#ff6321] w-16 h-16 rounded-2xl flex items-center justify-center mb-8 transition-colors duration-500 shadow-sm">
                  <Icon className="text-[#1a2b4b] group-hover:text-white w-8 h-8 transition-colors duration-500" />
                </div>
                <h4 className="text-2xl font-black text-[#1a2b4b] group-hover:text-white mb-4 uppercase tracking-tight">
                  {service.title}
                </h4>
                <p className="text-gray-500 group-hover:text-gray-300 mb-8 leading-relaxed">
                  {service.desc}
                </p>
                <div className="flex items-center gap-2 text-[#ff6321] font-bold group-hover:text-white">
                  {t.services.learnMore} <ArrowRight className="w-4 h-4" />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
