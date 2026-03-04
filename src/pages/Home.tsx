import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Calendar, Clock, BookOpen, GraduationCap, UserCheck, ClipboardCheck, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { APP_INFO, SCHEDULE } from '../constants';
import { Student } from '../types';

export default function Home() {
  const [user, setUser] = useState<Student | null>(null);

  useEffect(() => {
    const savedUser = localStorage.getItem('tjkt_current_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const quickAccessItems = [
    { label: 'Materi OS', icon: BookOpen, color: 'bg-blue-500', path: '/materi' },
    { label: 'Latihan', icon: ClipboardCheck, color: 'bg-amber-500', path: '/latihan' },
    { label: 'Kuis', icon: ClipboardCheck, color: 'bg-emerald-500', path: '/kuis' },
    { label: 'Presensi', icon: UserCheck, color: 'bg-rose-500', path: '/presensi' },
  ];

  if (user?.role === 'admin') {
    quickAccessItems.push({ label: 'Admin Panel', icon: ShieldCheck, color: 'bg-ramadan-night', path: '/admin' });
  }

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-3xl ramadan-gradient p-8 md:p-12 text-white shadow-2xl">
        <div className="relative z-10 max-w-2xl">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <span className="inline-block px-3 py-1 rounded-full bg-ramadan-gold/20 text-ramadan-gold text-xs font-bold uppercase tracking-widest mb-4">
              {APP_INFO.period}
            </span>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Ahlan wa Sahlan, {user?.name || 'Siswa'}!
            </h1>
            <p className="text-lg opacity-90 mb-6">
              Selamat datang di Portal Pembelajaran TJKT. Akses materi, latihan, dan kuis Dasar-dasar Kejuruan TJKT selama bulan suci Ramadhan. Tetap semangat belajar meski sedang berpuasa!
            </p>
            <div className="flex flex-wrap gap-4">
              <div className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-lg backdrop-blur-sm">
                <GraduationCap size={20} className="text-ramadan-gold" />
                <span className="text-sm font-medium">{APP_INFO.class}</span>
              </div>
              <div className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-lg backdrop-blur-sm">
                <UserCheck size={20} className="text-ramadan-gold" />
                <span className="text-sm font-medium">{APP_INFO.teacher}</span>
              </div>
            </div>
          </motion.div>
        </div>
        
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-ramadan-gold/10 rounded-full -mr-32 -mt-32 blur-3xl" />
        <div className="absolute bottom-0 right-0 w-48 h-48 bg-white/5 rounded-full -mr-12 -mb-12 blur-2xl" />
      </section>

      {/* Schedule Section */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <Calendar className="text-ramadan-green" />
            Jadwal Pertemuan
          </h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {SCHEDULE.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * index }}
              className="glass-card p-6 flex items-start gap-4"
            >
              <div className="w-12 h-12 rounded-xl bg-ramadan-green/10 flex flex-col items-center justify-center text-ramadan-green shrink-0">
                <span className="text-xs font-bold uppercase">{item.day}</span>
                <span className="text-lg font-bold leading-none">{item.date.split(' ')[0]}</span>
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-lg mb-1">{item.topic}</h3>
                <div className="flex items-center gap-4 text-sm text-ramadan-night/60">
                  <div className="flex items-center gap-1">
                    <Calendar size={14} />
                    <span>{item.date}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock size={14} />
                    <span>{item.hours} Jam Pelajaran</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Quick Access */}
      <section className={`grid grid-cols-2 ${user?.role === 'admin' ? 'md:grid-cols-5' : 'md:grid-cols-4'} gap-4`}>
        {quickAccessItems.map((btn, i) => (
          <Link
            key={i}
            to={btn.path}
            className="glass-card p-6 flex flex-col items-center justify-center gap-3 hover:border-ramadan-gold transition-all group"
          >
            <div className={`w-12 h-12 rounded-full ${btn.color} text-white flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform`}>
              <btn.icon size={24} />
            </div>
            <span className="font-bold text-sm">{btn.label}</span>
          </Link>
        ))}
      </section>
    </div>
  );
}
