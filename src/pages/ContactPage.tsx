import Contact from '../components/Contact';
import Testimonials from '../components/Testimonials';
import { useLanguage } from '../i18n/LanguageContext';

export default function ContactPage() {
  const { t } = useLanguage();

  return (
    <div className="pt-20">
      <Contact />
      <Testimonials />
      
      {/* Map Placeholder */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="h-[500px] bg-[#f3f4f6] rounded-[60px] flex items-center justify-center border-2 border-dashed border-gray-200">
            <div className="text-center">
              <div className="text-2xl font-black text-[#1a2b4b] uppercase tracking-tighter mb-2">
                {t.contact.findUs}
              </div>
              <p className="text-gray-500 font-medium">
                {t.contact.addressDetail}
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
