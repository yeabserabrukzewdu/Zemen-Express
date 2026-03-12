import React, { useState } from 'react';
import { Search, Package, MapPin, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useLanguage } from '../i18n/LanguageContext';

export default function TrackingSimulator() {
  const { t } = useLanguage();
  const [trackingId, setTrackingId] = useState('');
  const [status, setStatus] = useState<null | 'loading' | 'found'>(null);

  const handleTrack = (e: React.FormEvent) => {
    e.preventDefault();
    if (!trackingId) return;
    setStatus('loading');
    setTimeout(() => setStatus('found'), 1500);
  };

  return (
    <div className="bg-white p-8 rounded-[40px] shadow-2xl border border-gray-100 max-w-2xl mx-auto -mt-20 relative z-20">
      <h4 className="text-xl font-black text-[#1a2b4b] uppercase tracking-tight mb-6 text-center">{t.tracking.title}</h4>
      <form onSubmit={handleTrack} className="flex gap-4 mb-8">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            value={trackingId}
            onChange={(e) => setTrackingId(e.target.value)}
            placeholder={t.tracking.placeholder}
            className="w-full pl-12 pr-6 py-4 bg-[#f3f4f6] rounded-2xl border-none focus:ring-2 focus:ring-[#ff6321] transition-all"
          />
        </div>
        <button className="bg-[#ff6321] text-white px-8 py-4 rounded-2xl font-bold hover:bg-[#1a2b4b] transition-all">
          {t.tracking.button}
        </button>
      </form>

      <AnimatePresence mode="wait">
        {status === 'loading' && (
          <motion.div
            key="loading"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center py-8"
          >
            <div className="w-12 h-12 border-4 border-[#ff6321] border-t-transparent rounded-full animate-spin mb-4" />
            <p className="text-gray-500 font-medium">Searching for shipment {trackingId}...</p>
          </motion.div>
        )}

        {status === 'found' && (
          <motion.div
            key="found"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            <div className="flex items-center justify-between p-4 bg-[#ff6321]/5 rounded-2xl border border-[#ff6321]/10">
              <div className="flex items-center gap-3">
                <Package className="text-[#ff6321]" />
                <span className="font-bold text-[#1a2b4b]">{t.tracking.status}: In Transit</span>
              </div>
              <span className="text-sm font-bold text-[#ff6321] uppercase tracking-wider">Priority</span>
            </div>

            <div className="relative pl-8 space-y-8 before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-0.5 before:bg-gray-200">
              <div className="relative">
                <div className="absolute -left-[29px] top-1 bg-white p-1">
                  <CheckCircle2 className="text-[#ff6321] w-5 h-5" />
                </div>
                <div className="font-bold text-[#1a2b4b]">Arrived at Addis Ababa Hub</div>
                <div className="text-sm text-gray-500">March 12, 2026 - 08:30 AM</div>
              </div>
              <div className="relative">
                <div className="absolute -left-[29px] top-1 bg-white p-1">
                  <MapPin className="text-gray-300 w-5 h-5" />
                </div>
                <div className="font-bold text-gray-400">Departed from Bahir Dar</div>
                <div className="text-sm text-gray-400">March 11, 2026 - 10:00 PM</div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
