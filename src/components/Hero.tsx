import { motion } from 'motion/react';
import { ArrowRight, Package, Clock, Shield } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

export default function Hero() {
  const { t } = useLanguage();

  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      {/* Background Accents */}
      <div className="absolute top-0 right-0 -z-10 w-1/2 h-full bg-[#1a2b4b]/5 rounded-bl-[100px]" />
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-[#ff6321]/10 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 bg-[#ff6321]/10 text-[#ff6321] px-4 py-2 rounded-full text-sm font-bold mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#ff6321] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#ff6321]"></span>
              </span>
              {t.hero.badge}
            </div>
            <h1 className="text-6xl lg:text-8xl font-black text-[#1a2b4b] leading-[0.9] mb-8 uppercase tracking-tighter">
              {t.hero.title1} <br />
              <span className="text-[#ff6321]">{t.hero.title2}</span>
            </h1>
            <p className="text-xl text-gray-600 mb-10 max-w-lg leading-relaxed">
              {t.hero.description}
            </p>
            <div className="flex flex-wrap gap-4">
              <button className="bg-[#1a2b4b] text-white px-8 py-4 rounded-2xl font-bold text-lg hover:bg-[#ff6321] transition-all flex items-center gap-2 shadow-xl shadow-[#1a2b4b]/20">
                {t.hero.shipNow} <ArrowRight w-5 h-5 />
              </button>
              <button className="bg-white text-[#1a2b4b] border-2 border-[#1a2b4b]/10 px-8 py-4 rounded-2xl font-bold text-lg hover:border-[#ff6321] transition-all">
                {t.hero.getQuote}
              </button>
            </div>

            <div className="grid grid-cols-3 gap-8 mt-16">
              <div className="flex flex-col gap-2">
                <div className="text-3xl font-black text-[#1a2b4b]">24h</div>
                <div className="text-sm text-gray-500 font-medium uppercase tracking-wider">{t.hero.stats.delivery}</div>
              </div>
              <div className="flex flex-col gap-2">
                <div className="text-3xl font-black text-[#1a2b4b]">20+</div>
                <div className="text-sm text-gray-500 font-medium uppercase tracking-wider">{t.hero.stats.cities}</div>
              </div>
              <div className="flex flex-col gap-2">
                <div className="text-3xl font-black text-[#1a2b4b]">10k+</div>
                <div className="text-sm text-gray-500 font-medium uppercase tracking-wider">{t.hero.stats.parcels}</div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="relative"
          >
            <div className="relative rounded-[40px] overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=1200"
                alt="Zemen Express Delivery Van"
                className="w-full h-[600px] object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1a2b4b]/60 to-transparent" />
            </div>

            {/* Floating Cards */}
            <motion.div
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute -bottom-10 -left-10 bg-white p-6 rounded-3xl shadow-2xl flex items-center gap-4 border border-gray-100"
            >
              <div className="bg-[#ff6321] p-3 rounded-2xl">
                <Package className="text-white w-6 h-6" />
              </div>
              <div>
                <div className="text-sm text-gray-500 font-bold uppercase tracking-tighter">{t.tracking.status}</div>
                <div className="text-lg font-black text-[#1a2b4b]">{t.hero.status}</div>
              </div>
            </motion.div>

            <motion.div
              animate={{ y: [0, 20, 0] }}
              transition={{ duration: 5, repeat: Infinity }}
              className="absolute top-20 -right-10 bg-white p-6 rounded-3xl shadow-2xl flex items-center gap-4 border border-gray-100"
            >
              <div className="bg-[#1a2b4b] p-3 rounded-2xl">
                <Clock className="text-white w-6 h-6" />
              </div>
              <div>
                <div className="text-sm text-gray-500 font-bold uppercase tracking-tighter">ETA</div>
                <div className="text-lg font-black text-[#1a2b4b]">{t.hero.eta}</div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
