import { motion } from 'motion/react';
import { Quote } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

export default function Testimonials() {
  const { t } = useLanguage();

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center mb-20">
          <h2 className="text-sm font-black text-[#ff6321] uppercase tracking-[0.3em] mb-4">{t.testimonials.badge}</h2>
          <h3 className="text-5xl lg:text-7xl font-black text-[#1a2b4b] leading-none uppercase tracking-tighter">
            {t.testimonials.title1} <br />
            <span className="text-gray-300">{t.testimonials.title2}</span>
          </h3>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {t.testimonials.items.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="p-10 rounded-[40px] bg-[#f3f4f6] relative"
            >
              <Quote className="absolute top-10 right-10 text-[#ff6321]/20 w-12 h-12" />
              <p className="text-xl text-[#1a2b4b] font-medium mb-8 leading-relaxed italic">
                "{testimonial.content}"
              </p>
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-[#ff6321] flex items-center justify-center text-white font-black text-xl">
                  {testimonial.name.charAt(0)}
                </div>
                <div>
                  <div className="font-black text-[#1a2b4b] uppercase tracking-tight">{testimonial.name}</div>
                  <div className="text-sm text-[#ff6321] font-bold uppercase tracking-wider">{testimonial.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
