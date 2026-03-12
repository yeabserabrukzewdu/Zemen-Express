import { Truck, Facebook, Send, Music2, Linkedin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../i18n/LanguageContext';

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-[#1a2b4b] text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 lg:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-8">
              <div className="bg-[#ff6321] p-2 rounded-lg">
                <Truck className="text-white w-6 h-6" />
              </div>
              <span className="text-2xl font-bold tracking-tight">
                ZEMEN <span className="text-[#ff6321]">EXPRESS</span>
              </span>
            </Link>
            <p className="text-gray-400 leading-relaxed mb-8">
              {t.footer.tagline}
            </p>
            <div className="flex gap-4">
              <a href="https://facebook.com/ZemenExpressDelivery" target="_blank" rel="noopener noreferrer" className="bg-white/5 p-3 rounded-xl hover:bg-[#ff6321] transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="https://t.me/ZemenExpressDelivery" target="_blank" rel="noopener noreferrer" className="bg-white/5 p-3 rounded-xl hover:bg-[#ff6321] transition-colors">
                <Send className="w-5 h-5" />
              </a>
              <a href="https://tiktok.com/@zemen_express" target="_blank" rel="noopener noreferrer" className="bg-white/5 p-3 rounded-xl hover:bg-[#ff6321] transition-colors">
                <Music2 className="w-5 h-5" />
              </a>
              <a href="#" className="bg-white/5 p-3 rounded-xl hover:bg-[#ff6321] transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-black uppercase tracking-widest mb-8">{t.footer.quickLinks}</h4>
            <ul className="space-y-4">
              <li><Link to="/" className="text-gray-400 hover:text-[#ff6321] transition-colors">{t.nav.home}</Link></li>
              <li><Link to="/about" className="text-gray-400 hover:text-[#ff6321] transition-colors">{t.nav.about}</Link></li>
              <li><Link to="/services" className="text-gray-400 hover:text-[#ff6321] transition-colors">{t.nav.services}</Link></li>
              <li><Link to="/clients" className="text-gray-400 hover:text-[#ff6321] transition-colors">{t.nav.clients}</Link></li>
              <li><Link to="/contact" className="text-gray-400 hover:text-[#ff6321] transition-colors">{t.nav.contact}</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-black uppercase tracking-widest mb-8">{t.footer.services}</h4>
            <ul className="space-y-4">
              <li className="text-gray-400">{t.services.parcel.title}</li>
              <li className="text-gray-400">{t.services.rates.title}</li>
              <li className="text-gray-400">{t.services.receipts.title}</li>
              <li className="text-gray-400">{t.services.coverage.title}</li>
              <li className="text-gray-400">{t.tracking.title}</li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-black uppercase tracking-widest mb-8">Newsletter</h4>
            <p className="text-gray-400 mb-6">Subscribe to get the latest news and shipping rates.</p>
            <div className="relative">
              <input
                type="email"
                placeholder="Email Address"
                className="w-full bg-white/5 border-none rounded-2xl py-4 px-6 focus:ring-2 focus:ring-[#ff6321] transition-all"
              />
              <button className="absolute right-2 top-2 bottom-2 bg-[#ff6321] text-white px-4 rounded-xl font-bold text-sm">
                Join
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-10 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex flex-col gap-1">
            <p className="text-gray-500 text-sm">
              © 2026 Zemen Express Delivery. {t.footer.rights}
            </p>
            <p className="text-gray-600 text-xs font-bold uppercase tracking-[0.2em]">
              {t.footer.powered}
            </p>
          </div>
          <div className="flex gap-8 text-sm text-gray-500">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
