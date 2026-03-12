import { motion } from 'motion/react';
import { useLanguage } from '../i18n/LanguageContext';

export default function ClientsPage() {
  const { t } = useLanguage();

  const clientTypes = [
    { title: t.clients.types.marketers, description: t.clients.typeDesc, image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&q=80&w=800' },
    { title: t.clients.types.smallBiz, description: t.clients.typeDesc, image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=800' },
    { title: t.clients.types.medLabs, description: t.clients.typeDesc, image: 'https://images.unsplash.com/photo-1581093458791-9f3c3900df4b?auto=format&fit=crop&q=80&w=800' },
    { title: t.clients.types.students, description: t.clients.typeDesc, image: 'https://images.unsplash.com/photo-1523240715630-974bb1ad1932?auto=format&fit=crop&q=80&w=800' },
    { title: t.clients.types.construction, description: t.clients.typeDesc, image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=800' },
  ];

  const cities = ['Addis Ababa', 'Mekele', 'Bahir Dar', 'Adama', 'Hawassa', 'Dire Dawa', 'Gondar', 'Jimma', 'Dessie'];

  return (
    <div className="pt-20">
      {/* Header */}
      <section className="bg-[#1a2b4b] py-24 text-center relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <h1 className="text-6xl md:text-8xl font-black text-white uppercase tracking-tighter mb-6">
            {t.clients.pageTitle1} <span className="text-[#ff6321]">{t.clients.pageTitle2}</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            {t.clients.pageDesc}
          </p>
        </div>
      </section>

      {/* Detailed Clients */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12">
            {clientTypes.map((client, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group"
              >
                <div className="relative h-[500px] rounded-[48px] overflow-hidden mb-8 shadow-2xl">
                  <img 
                    src={client.image} 
                    alt={client.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1a2b4b] via-transparent to-transparent opacity-80" />
                  <div className="absolute bottom-0 left-0 p-12">
                    <h2 className="text-4xl font-black text-white uppercase tracking-tighter mb-4">
                      {client.title}
                    </h2>
                  </div>
                </div>
                <p className="text-xl text-gray-600 leading-relaxed px-4">
                  {t.clients.tailored.replace('{type}', client.title)}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Network Section */}
      <section className="py-24 bg-[#f3f4f6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white p-16 rounded-[60px] shadow-xl flex flex-col lg:flex-row items-center gap-16">
            <div className="flex-1">
              <h2 className="text-4xl md:text-5xl font-black text-[#1a2b4b] uppercase tracking-tighter mb-8">
                {t.clients.networkTitle} <span className="text-[#ff6321]">{t.clients.networkSubtitle}</span>
              </h2>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                {t.clients.networkDesc}
              </p>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {cities.map((city) => (
                  <div key={city} className="flex items-center gap-2 font-bold text-[#1a2b4b]">
                    <div className="w-2 h-2 bg-[#ff6321] rounded-full" />
                    {city}
                  </div>
                ))}
              </div>
            </div>
            <div className="flex-1 w-full">
              <div className="aspect-square bg-[#1a2b4b] rounded-[40px] flex items-center justify-center p-12">
                <div className="text-center">
                  <div className="text-8xl font-black text-[#ff6321] mb-2">20+</div>
                  <div className="text-2xl font-black text-white uppercase tracking-widest">
                    {t.clients.majorCities}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
