
import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { LogIn, User, Lock, AlertCircle } from 'lucide-react';
import { INITIAL_STUDENTS } from '../constants';
import { Student } from '../types';

interface LoginProps {
  onLogin: (student: Student) => void;
}

export default function Login({ onLogin }: LoginProps) {
  const [nisn, setNisn] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsSubmitting(true);

    // Simulate a small delay for better UX
    setTimeout(() => {
      // Check for Admin login
      if (nisn === 'admin' && password === 'fade1234') {
        onLogin({
          id: 'admin-001',
          name: 'Pak Fadlan Akbar (Admin)',
          nis: 'admin',
          role: 'admin'
        });
        return;
      }

      const student = INITIAL_STUDENTS.find(s => s.nis === nisn);

      if (student && password === nisn) {
        onLogin(student);
      } else {
        setError('NISN atau Password salah. Gunakan NISN Anda sebagai password.');
        setIsSubmitting(false);
      }
    }, 800);
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card w-full max-w-md p-8 space-y-8"
      >
        <div className="text-center space-y-2">
          <div className="inline-flex p-4 bg-ramadan-gold/10 rounded-full text-ramadan-gold mb-2">
            <LogIn size={32} />
          </div>
          <h1 className="text-3xl font-bold text-ramadan-night">Login Siswa</h1>
          <p className="text-ramadan-night/60 text-sm">
            Silakan masuk menggunakan NISN Anda
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-xs font-bold text-ramadan-night/40 uppercase tracking-widest flex items-center gap-2">
                <User size={14} /> NISN (Username)
              </label>
              <input 
                type="text" 
                required
                value={nisn}
                onChange={(e) => setNisn(e.target.value)}
                placeholder="Masukkan NISN Anda"
                className="w-full p-4 rounded-xl border border-ramadan-gold/20 outline-none focus:border-ramadan-green transition-all bg-white/50"
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-ramadan-night/40 uppercase tracking-widest flex items-center gap-2">
                <Lock size={14} /> Password
              </label>
              <input 
                type="password" 
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Masukkan Password (NISN)"
                className="w-full p-4 rounded-xl border border-ramadan-gold/20 outline-none focus:border-ramadan-green transition-all bg-white/50"
              />
            </div>
          </div>

          {error && (
            <motion.div 
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className="p-4 bg-rose-50 border border-rose-100 rounded-xl text-rose-600 text-xs flex items-center gap-3"
            >
              <AlertCircle size={18} className="shrink-0" />
              {error}
            </motion.div>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-4 bg-ramadan-green text-white rounded-xl font-bold shadow-lg hover:bg-ramadan-night transition-all flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {isSubmitting ? 'Memverifikasi...' : 'Masuk Sekarang'}
          </button>
        </form>

        <div className="pt-4 border-t border-ramadan-gold/10 text-center">
          <p className="text-[10px] text-ramadan-night/40 leading-relaxed">
            Lupa NISN? Silakan hubungi Pak Fadlan Akbar untuk mendapatkan data login Anda.
          </p>
        </div>
      </motion.div>
    </div>
  );
}
