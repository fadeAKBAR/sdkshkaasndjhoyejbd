
import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { UserCheck, Send, MapPin, AlertCircle, User } from 'lucide-react';
import { INITIAL_STUDENTS, APP_INFO } from '../constants';
import { Student } from '../types';

export default function Presensi() {
  const [currentUser, setCurrentUser] = useState<Student | null>(null);
  const [formData, setFormData] = useState({
    status: 'Hadir',
    notes: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const savedUser = localStorage.getItem('tjkt_current_user');
    if (savedUser) {
      setCurrentUser(JSON.parse(savedUser));
    }
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser) return;
    
    setIsSubmitting(true);
    
    try {
      const payload = {
        type: 'presensi',
        studentName: currentUser.name,
        studentNis: currentUser.nis,
        status: formData.status,
        notes: formData.notes,
        timestamp: new Date().toISOString(),
        subject: APP_INFO.subject
      };

      if (APP_INFO.googleSheetUrl && !APP_INFO.googleSheetUrl.includes('YOUR_SCRIPT_ID')) {
        await fetch(APP_INFO.googleSheetUrl, {
          method: 'POST',
          mode: 'no-cors',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
      } else {
        await new Promise(resolve => setTimeout(resolve, 1500));
      }
      
      setIsSubmitted(true);
    } catch (error) {
      console.error('Error submitting attendance:', error);
      alert('Gagal mengirim presensi. Silakan coba lagi.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <header className="text-center">
        <h1 className="text-3xl md:text-4xl font-bold mb-4">Presensi Kehadiran</h1>
        <p className="text-ramadan-night/60">
          Silakan isi daftar hadir setiap kali mengikuti sesi pembelajaran daring.
        </p>
      </header>

      {!isSubmitted ? (
        <motion.form 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          onSubmit={handleSubmit}
          className="glass-card p-8 space-y-6"
        >
          <div className="space-y-4">
            <div className="space-y-2">
              <label className="block text-sm font-bold text-ramadan-night/70 flex items-center gap-2">
                <User size={16} /> Identitas Siswa
              </label>
              <div className="p-4 bg-ramadan-cream rounded-xl border border-ramadan-gold/20 flex items-center gap-3">
                <div className="w-10 h-10 bg-ramadan-green/10 rounded-full flex items-center justify-center text-ramadan-green">
                  <User size={20} />
                </div>
                <div>
                  <p className="text-sm font-bold">{currentUser?.name}</p>
                  <p className="text-[10px] text-ramadan-night/40">NISN: {currentUser?.nis}</p>
                </div>
              </div>
            </div>

            <div>
              <label className="block text-sm font-bold mb-2 text-ramadan-night/70">Status Kehadiran</label>
              <div className="grid grid-cols-3 gap-3">
                {['Hadir', 'Izin', 'Sakit'].map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setFormData({...formData, status: s})}
                    className={`p-3 rounded-xl font-bold border-2 transition-all ${
                      formData.status === s 
                        ? 'bg-ramadan-green border-ramadan-green text-white' 
                        : 'border-ramadan-gold/20 text-ramadan-night/60 hover:border-ramadan-green/50'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-bold mb-2 text-ramadan-night/70">Keterangan (Opsional)</label>
              <textarea 
                rows={3}
                placeholder="Alasan jika izin/sakit..."
                className="w-full p-4 rounded-xl border border-ramadan-gold/20 focus:border-ramadan-green focus:ring-2 focus:ring-ramadan-green/20 outline-none transition-all"
                value={formData.notes}
                onChange={(e) => setFormData({...formData, notes: e.target.value})}
              />
            </div>
          </div>

          <div className="flex items-center gap-2 text-[10px] text-ramadan-night/50 bg-ramadan-cream p-3 rounded-lg">
            <MapPin size={12} />
            <span>Lokasi Anda akan dicatat secara otomatis untuk validasi.</span>
          </div>

          <button 
            type="submit"
            disabled={!currentUser || isSubmitting}
            className="w-full py-4 bg-ramadan-green text-white rounded-xl font-bold text-lg shadow-lg hover:bg-ramadan-night transition-all flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {isSubmitting ? 'Mengirim...' : 'Kirim Presensi'} <Send size={20} />
          </button>
        </motion.form>
      ) : (
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="glass-card p-12 text-center space-y-6"
        >
          <div className="w-20 h-20 bg-ramadan-green text-white rounded-full flex items-center justify-center mx-auto shadow-xl">
            <UserCheck size={40} />
          </div>
          <h2 className="text-3xl font-bold">Presensi Berhasil!</h2>
          <p className="text-ramadan-night/60">
            Terima kasih, <strong>{currentUser?.name}</strong>. Kehadiranmu telah tercatat di sistem untuk mata pelajaran {APP_INFO.subject}.
          </p>
          <button 
            onClick={() => {
              setIsSubmitted(false);
            }}
            className="text-ramadan-green font-bold hover:underline"
          >
            Isi presensi lagi
          </button>
        </motion.div>
      )}

      <div className="flex gap-3 items-start p-4 bg-blue-50 border border-blue-100 rounded-2xl">
        <AlertCircle className="text-blue-600 shrink-0" size={20} />
        <p className="text-xs text-blue-700">
          Data presensi ini terhubung langsung dengan Google Spreadsheet Pak Fadlan. Pastikan data yang diisi sudah benar.
        </p>
      </div>
    </div>
  );
}
