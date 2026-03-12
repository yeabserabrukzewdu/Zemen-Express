import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Globe, Send } from 'lucide-react';
import { CONTACT_INFO } from '../constants';
import { useLanguage } from '../i18n/LanguageContext';

export default function Contact() {
  const { t } = useLanguage();

  return (
    <section id="contact" className="py-24 bg-[#f3f4f6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <div>
            <h2 className="text-sm font-black text-[#ff6321] uppercase tracking-[0.3em] mb-4">{t.contact.badge}</h2>
            <h3 className="text-5xl lg:text-7xl font-black text-[#1a2b4b] leading-none uppercase tracking-tighter mb-8">
              {t.contact.title1} <br />
              <span className="text-gray-400">{t.contact.title2}</span>
            </h3>
            <p className="text-xl text-gray-600 mb-12 max-w-md">
              {t.contact.description}
            </p>

            <div className="space-y-8">
              <div className="flex items-center gap-6 group">
                <div className="bg-white p-4 rounded-2xl shadow-sm group-hover:bg-[#ff6321] transition-colors">
                  <Mail className="text-[#ff6321] group-hover:text-white w-6 h-6" />
                </div>
                <div>
                  <div className="text-sm text-gray-500 font-bold uppercase tracking-wider">{t.contact.email}</div>
                  <div className="text-lg font-black text-[#1a2b4b]">{CONTACT_INFO.email}</div>
                </div>
              </div>
              <div className="flex items-center gap-6 group">
                <div className="bg-white p-4 rounded-2xl shadow-sm group-hover:bg-[#ff6321] transition-colors">
                  <Phone className="text-[#ff6321] group-hover:text-white w-6 h-6" />
                </div>
                <div>
                  <div className="text-sm text-gray-500 font-bold uppercase tracking-wider">{t.contact.phone}</div>
                  <div className="text-lg font-black text-[#1a2b4b]">{CONTACT_INFO.phone}</div>
                </div>
              </div>
              <div className="flex items-center gap-6 group">
                <div className="bg-white p-4 rounded-2xl shadow-sm group-hover:bg-[#ff6321] transition-colors">
                  <MapPin className="text-[#ff6321] group-hover:text-white w-6 h-6" />
                </div>
                <div>
                  <div className="text-sm text-gray-500 font-bold uppercase tracking-wider">{t.contact.address}</div>
                  <div className="text-lg font-black text-[#1a2b4b]">{CONTACT_INFO.address}</div>
                </div>
              </div>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white p-12 rounded-[48px] shadow-2xl shadow-[#1a2b4b]/5"
          >
            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-black text-[#1a2b4b] uppercase tracking-wider">{t.contact.form.name}</label>
                  <input
                    type="text"
                    placeholder={t.contact.form.placeholder.name}
                    className="w-full px-6 py-4 bg-[#f3f4f6] rounded-2xl border-none focus:ring-2 focus:ring-[#ff6321] transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-black text-[#1a2b4b] uppercase tracking-wider">{t.contact.form.email}</label>
                  <input
                    type="email"
                    placeholder={t.contact.form.placeholder.email}
                    className="w-full px-6 py-4 bg-[#f3f4f6] rounded-2xl border-none focus:ring-2 focus:ring-[#ff6321] transition-all"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-black text-[#1a2b4b] uppercase tracking-wider">{t.contact.form.service}</label>
                <select className="w-full px-6 py-4 bg-[#f3f4f6] rounded-2xl border-none focus:ring-2 focus:ring-[#ff6321] transition-all appearance-none">
                  <option>{t.services.parcel.title}</option>
                  <option>{t.services.rates.title}</option>
                  <option>{t.services.receipts.title}</option>
                  <option>{t.services.coverage.title}</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-black text-[#1a2b4b] uppercase tracking-wider">{t.contact.form.message}</label>
                <textarea
                  rows={4}
                  placeholder={t.contact.form.placeholder.message}
                  className="w-full px-6 py-4 bg-[#f3f4f6] rounded-2xl border-none focus:ring-2 focus:ring-[#ff6321] transition-all"
                ></textarea>
              </div>
              <button className="w-full bg-[#1a2b4b] text-white py-5 rounded-2xl font-black text-lg uppercase tracking-widest hover:bg-[#ff6321] transition-all flex items-center justify-center gap-3 shadow-xl shadow-[#1a2b4b]/20">
                {t.contact.form.submit} <Send className="w-5 h-5" />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
