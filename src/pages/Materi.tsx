
import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronRight, History, Cpu, Settings, Monitor } from 'lucide-react';
import { OS_DATA } from '../constants';

export default function Materi() {
  const [selectedOS, setSelectedOS] = useState(OS_DATA[0]);

  return (
    <div className="space-y-8">
      <header className="text-center max-w-2xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-bold mb-4">Materi: Sistem Operasi Komputer</h1>
        <p className="text-ramadan-night/60">
          Pelajari berbagai jenis sistem operasi, sejarah perkembangannya, fitur utama, hingga langkah-langkah penginstalannya.
        </p>
      </header>

      {/* OS Selection Tabs */}
      <div className="flex overflow-x-auto pb-2 gap-2 no-scrollbar">
        {OS_DATA.map((os) => (
          <button
            key={os.id}
            onClick={() => setSelectedOS(os)}
            className={`px-6 py-3 rounded-full font-bold whitespace-nowrap transition-all ${
              selectedOS.id === os.id
                ? 'bg-ramadan-green text-white shadow-lg'
                : 'bg-white text-ramadan-night/60 hover:bg-ramadan-green/5'
            }`}
          >
            {os.name}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={selectedOS.id}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-8"
        >
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            <div className="rounded-3xl overflow-hidden shadow-xl">
              <img 
                src={selectedOS.image} 
                alt={selectedOS.name} 
                className="w-full h-64 object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            <section className="glass-card p-8 space-y-6">
              <div className="flex items-center gap-3 text-ramadan-green">
                <History size={24} />
                <h2 className="text-2xl font-bold">Sejarah & Perkembangan</h2>
              </div>
              <p className="leading-relaxed text-ramadan-night/80 text-lg">
                {selectedOS.history}
              </p>
            </section>

            <section className="glass-card p-8 space-y-6">
              <div className="flex items-center gap-3 text-ramadan-green">
                <Settings size={24} />
                <h2 className="text-2xl font-bold">Langkah Penginstalan</h2>
              </div>
              <div className="space-y-4">
                {selectedOS.installationSteps.map((step, i) => (
                  <div key={i} className="flex gap-4 items-start">
                    <div className="w-8 h-8 rounded-full bg-ramadan-gold text-ramadan-green flex items-center justify-center font-bold shrink-0">
                      {i + 1}
                    </div>
                    <p className="pt-1 text-ramadan-night/80">{step}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Sidebar Info */}
          <div className="space-y-6">
            <section className="glass-card p-6 space-y-4">
              <div className="flex items-center gap-3 text-ramadan-green">
                <Cpu size={20} />
                <h3 className="font-bold text-lg">Fitur Utama</h3>
              </div>
              <ul className="space-y-3">
                {selectedOS.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-2 text-ramadan-night/70">
                    <ChevronRight size={16} className="text-ramadan-gold" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="ramadan-gradient rounded-3xl p-6 text-white space-y-4">
              <div className="flex items-center gap-3">
                <Monitor size={20} />
                <h3 className="font-bold text-lg">Tips Belajar</h3>
              </div>
              <p className="text-sm opacity-90 italic">
                "Gunakan VirtualBox atau VMware untuk mencoba penginstalan sistem operasi tanpa merusak data di komputer utama Anda."
              </p>
            </section>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
