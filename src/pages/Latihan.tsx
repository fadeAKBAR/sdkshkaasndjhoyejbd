
import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ClipboardList, CheckCircle2, AlertCircle, Send, User } from 'lucide-react';
import { Student } from '../types';
import { APP_INFO, INITIAL_STUDENTS } from '../constants';

export default function Latihan() {
  const [currentUser, setCurrentUser] = useState<Student | null>(null);
  const [completedExercises, setCompletedExercises] = useState<number[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    const savedUser = localStorage.getItem('tjkt_current_user');
    if (savedUser) {
      setCurrentUser(JSON.parse(savedUser));
    }
  }, []);

  const exercises = [
    {
      id: 1,
      title: "Identifikasi Komponen OS",
      description: "Sebutkan dan jelaskan 3 komponen utama dalam sistem operasi komputer.",
      points: 25
    },
    {
      id: 2,
      title: "Perbandingan Windows vs Linux",
      description: "Buatlah tabel perbandingan antara Windows dan Linux dari segi lisensi, keamanan, dan kemudahan penggunaan.",
      points: 35
    },
    {
      id: 3,
      title: "Alur Instalasi",
      description: "Urutkan langkah-langkah instalasi Windows 10 yang benar dari awal hingga masuk ke desktop.",
      points: 40
    }
  ];

  const toggleExercise = (id: number) => {
    if (completedExercises.includes(id)) {
      setCompletedExercises(completedExercises.filter(exId => exId !== id));
    } else {
      setCompletedExercises([...completedExercises, id]);
    }
  };

  const handleSubmit = async () => {
    if (!currentUser || completedExercises.length === 0) return;
    setIsSubmitting(true);
    
    try {
      const payload = {
        type: 'latihan',
        studentName: currentUser.name,
        studentNis: currentUser.nis,
        completedCount: completedExercises.length,
        totalExercises: exercises.length,
        points: exercises.filter(ex => completedExercises.includes(ex.id)).reduce((acc, curr) => acc + curr.points, 0),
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
      console.error('Error submitting exercise report:', error);
      alert('Gagal mengirim laporan. Silakan coba lagi.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-8">
      <header className="text-center max-w-2xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-bold mb-4">Latihan Mandiri</h1>
        <p className="text-ramadan-night/60">
          Kerjakan latihan berikut dan tandai jika sudah selesai untuk dilaporkan ke guru.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
          {exercises.map((ex) => (
            <motion.div
              key={ex.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className={`glass-card p-6 border-l-4 transition-all ${
                completedExercises.includes(ex.id) ? 'border-ramadan-green bg-ramadan-green/5' : 'border-ramadan-gold'
              }`}
            >
              <div className="flex justify-between items-start mb-4">
                <div className={`p-2 rounded-lg ${completedExercises.includes(ex.id) ? 'bg-ramadan-green/20 text-ramadan-green' : 'bg-ramadan-gold/10 text-ramadan-gold'}`}>
                  <ClipboardList size={24} />
                </div>
                <span className="text-xs font-bold bg-ramadan-green/10 text-ramadan-green px-2 py-1 rounded">
                  {ex.points} Poin
                </span>
              </div>
              <h3 className="text-xl font-bold mb-2">{ex.title}</h3>
              <p className="text-ramadan-night/70 mb-6 text-sm leading-relaxed">{ex.description}</p>
              <button 
                onClick={() => toggleExercise(ex.id)}
                className={`w-full py-3 rounded-xl font-bold transition-all flex items-center justify-center gap-2 ${
                  completedExercises.includes(ex.id) 
                    ? 'bg-ramadan-green text-white' 
                    : 'border-2 border-ramadan-green text-ramadan-green hover:bg-ramadan-green hover:text-white'
                }`}
              >
                {completedExercises.includes(ex.id) ? <><CheckCircle2 size={18} /> Selesai</> : 'Tandai Selesai'}
              </button>
            </motion.div>
          ))}
        </div>

        <div className="space-y-6">
          <div className="glass-card p-6 space-y-6">
            <h3 className="font-bold text-lg flex items-center gap-2">
              <User className="text-ramadan-green" size={20} />
              Laporan Latihan
            </h3>
            
            <div className="space-y-2">
              <label className="text-xs font-bold text-ramadan-night/40 uppercase tracking-widest">Identitas Siswa</label>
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

            <div className="p-4 bg-ramadan-cream rounded-xl space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-ramadan-night/60">Latihan Selesai:</span>
                <span className="font-bold">{completedExercises.length} / {exercises.length}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-ramadan-night/60">Total Poin:</span>
                <span className="font-bold text-ramadan-green">
                  {exercises.filter(ex => completedExercises.includes(ex.id)).reduce((acc, curr) => acc + curr.points, 0)}
                </span>
              </div>
            </div>

            {!isSubmitted ? (
              <button
                disabled={!currentUser || completedExercises.length === 0 || isSubmitting}
                onClick={handleSubmit}
                className="w-full py-4 bg-ramadan-green text-white rounded-xl font-bold shadow-lg hover:bg-ramadan-night transition-all flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {isSubmitting ? 'Mengirim...' : 'Kirim Laporan'} <Send size={18} />
              </button>
            ) : (
              <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-xl text-emerald-700 text-center text-sm font-bold flex items-center justify-center gap-2">
                <CheckCircle2 size={18} /> Laporan Terkirim!
              </div>
            )}
          </div>

          <div className="bg-amber-50 border border-amber-200 rounded-2xl p-6 flex gap-4 items-start">
            <AlertCircle className="text-amber-600 shrink-0" size={20} />
            <div>
              <h4 className="font-bold text-amber-800 text-sm">Instruksi</h4>
              <p className="text-[11px] text-amber-700 leading-relaxed">
                Tandai latihan yang sudah kamu kerjakan di buku catatan. Laporan ini akan membantu Pak Fadlan memantau progres belajarmu secara real-time di spreadsheet.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
