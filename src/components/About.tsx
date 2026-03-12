import { motion } from 'motion/react';
import { Shield, Zap, Award, Users } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

export default function About() {
  const { t } = useLanguage();

  const stats = [
    { icon: Zap, title: t.about.values.speed.title, desc: t.about.values.speed.desc },
    { icon: Shield, title: t.about.values.reliability.title, desc: t.about.values.reliability.desc },
    { icon: Award, title: t.about.values.quality.title, desc: t.about.values.quality.desc },
    { icon: Users, title: t.about.values.community.title, desc: t.about.values.community.desc },
  ];

  return (
    <section id="about" className="py-24 bg-[#f3f4f6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-sm font-black text-[#ff6321] uppercase tracking-[0.3em] mb-4">{t.about.badge}</h2>
            <h3 className="text-5xl lg:text-7xl font-black text-[#1a2b4b] leading-none uppercase tracking-tighter mb-8">
              {t.about.title1} <br />
              <span className="text-[#ff6321]">{t.about.title2}</span>
            </h3>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              {t.about.description1}
            </p>
            <p className="text-lg text-gray-500 mb-10">
              {t.about.description2}
            </p>
            
            <div className="grid grid-cols-2 gap-6">
              {stats.map((stat, i) => (
                <div key={i} className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
                  <stat.icon className="text-[#ff6321] w-8 h-8 mb-4" />
                  <div className="font-black text-[#1a2b4b] uppercase tracking-tight mb-1">{stat.title}</div>
                  <div className="text-sm text-gray-500">{stat.desc}</div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative rounded-[60px] overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&q=80&w=1200"
                alt="Logistics Operations"
                className="w-full h-[700px] object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#1a2b4b]/40 to-transparent" />
            </div>
            
            {/* Floating Badge */}
            <div className="absolute -bottom-10 -right-10 bg-[#ff6321] text-white p-12 rounded-full shadow-2xl flex flex-col items-center justify-center text-center">
              <div className="text-4xl font-black">100%</div>
              <div className="text-xs font-bold uppercase tracking-widest">{t.about.safeDelivery}</div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
