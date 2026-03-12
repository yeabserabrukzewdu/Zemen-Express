import { motion } from 'motion/react';
import { useLanguage } from '../i18n/LanguageContext';

export default function Clients() {
  const { t } = useLanguage();

  const clientTypes = [
    {
      title: t.clients.types.personal.title,
      description: t.clients.types.personal.desc,
      image: "https://images.unsplash.com/photo-1566576721346-d4a3b4eaad5b?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: t.clients.types.business.title,
      description: t.clients.types.business.desc,
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&q=80&w=800"
    }
  ];

  return (
    <section id="clients" className="py-24 bg-[#1a2b4b] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="text-sm font-black text-[#ff6321] uppercase tracking-[0.3em] mb-4">{t.clients.badge}</h2>
          <h3 className="text-5xl lg:text-7xl font-black text-white leading-none uppercase tracking-tighter">
            {t.clients.title1} <span className="text-[#ff6321]">{t.clients.title2}</span>
          </h3>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {clientTypes.map((client, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="relative group h-[400px] rounded-[40px] overflow-hidden"
            >
              <img
                src={client.image}
                alt={client.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1a2b4b] via-[#1a2b4b]/40 to-transparent" />
              <div className="absolute bottom-0 left-0 p-10">
                <h4 className="text-3xl font-black text-white mb-4 uppercase tracking-tight">
                  {client.title}
                </h4>
                <p className="text-gray-300 text-lg max-w-md">
                  {client.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
