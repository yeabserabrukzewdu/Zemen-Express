import { motion } from 'motion/react';
import { Shield, Zap, Award, Users, Target, Eye, Heart } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

export default function AboutPage() {
  const { t } = useLanguage();

  const values = [
    { icon: Target, title: t.about.vision.title, desc: t.about.vision.desc },
    { icon: Eye, title: t.about.mission.title, desc: t.about.mission.desc },
    { icon: Heart, title: t.about.values.title, desc: t.about.values.desc },
  ];

  return (
    <div className="pt-20">
      {/* Header */}
      <section className="bg-[#1a2b4b] py-24 text-center relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-10">
          <div className="absolute top-10 left-10 w-64 h-64 bg-[#ff6321] rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-white rounded-full blur-3xl" />
        </div>
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <h1 className="text-6xl md:text-8xl font-black text-white uppercase tracking-tighter mb-6">
            {t.about.story.title1} <span className="text-[#ff6321]">{t.about.story.title2}</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            {t.about.story.desc}
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center mb-24">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-black text-[#1a2b4b] uppercase tracking-tight mb-8">
                {t.about.moreThan.title1} <span className="text-[#ff6321]">{t.about.moreThan.title2}</span>
              </h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                {t.about.description1}
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                {t.about.description2}
              </p>
            </motion.div>
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1566576721346-d4a3b4eaad5b?auto=format&fit=crop&q=80&w=1200" 
                alt="Zemen Team" 
                className="rounded-[40px] shadow-2xl"
                referrerPolicy="no-referrer"
              />
              <div className="absolute -bottom-6 -right-6 bg-[#ff6321] text-white p-8 rounded-3xl font-black text-2xl shadow-xl">
                {t.about.est}
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {values.map((value, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="p-10 rounded-[40px] bg-[#f3f4f6] hover:bg-[#1a2b4b] group transition-all duration-500"
              >
                <value.icon className="text-[#ff6321] w-12 h-12 mb-8 group-hover:scale-110 transition-transform" />
                <h3 className="text-2xl font-black text-[#1a2b4b] group-hover:text-white uppercase tracking-tight mb-4">
                  {value.title}
                </h3>
                <p className="text-gray-600 group-hover:text-gray-300 leading-relaxed">
                  {value.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
