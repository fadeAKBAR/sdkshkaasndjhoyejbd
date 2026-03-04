
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { HelpCircle, Trophy, CheckCircle2, XCircle, Send, User, ChevronRight, ChevronLeft, RefreshCcw } from 'lucide-react';
import { QUIZ_QUESTIONS, APP_INFO, INITIAL_STUDENTS } from '../constants';
import { Student } from '../types';

export default function Kuis() {
  const [currentUser, setCurrentUser] = useState<Student | null>(null);
  const [quizState, setQuizState] = useState<'intro' | 'active' | 'result'>('intro');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<number[]>([]);
  const [score, setScore] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    const savedUser = localStorage.getItem('tjkt_current_user');
    if (savedUser) {
      setCurrentUser(JSON.parse(savedUser));
    }
  }, []);

  const startQuiz = () => {
    if (!currentUser) return;
    setQuizState('active');
    setCurrentQuestionIndex(0);
    setUserAnswers([]);
    setScore(0);
    setIsSubmitted(false);
  };

  const handleAnswer = (optionIndex: number) => {
    const newAnswers = [...userAnswers];
    newAnswers[currentQuestionIndex] = optionIndex;
    setUserAnswers(newAnswers);
  };

  const nextQuestion = () => {
    if (currentQuestionIndex < QUIZ_QUESTIONS.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      calculateScore();
    }
  };

  const prevQuestion = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };

  const calculateScore = () => {
    let correctCount = 0;
    userAnswers.forEach((answer, index) => {
      if (answer === QUIZ_QUESTIONS[index].correctAnswer) {
        correctCount++;
      }
    });
    const finalScore = (correctCount / QUIZ_QUESTIONS.length) * 100;
    setScore(finalScore);
    setQuizState('result');
  };

  const submitToSpreadsheet = async () => {
    if (!currentUser) return;
    setIsSubmitting(true);
    
    try {
      const payload = {
        type: 'quiz',
        studentName: currentUser.name,
        studentNis: currentUser.nis,
        score: score.toFixed(0),
        timestamp: new Date().toISOString(),
        subject: APP_INFO.subject
      };

      if (APP_INFO.googleSheetUrl && !APP_INFO.googleSheetUrl.includes('YOUR_SCRIPT_ID')) {
        await fetch(APP_INFO.googleSheetUrl, {
          method: 'POST',
          mode: 'no-cors', // Common for Google Apps Script
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
      } else {
        // Simulation delay if no real URL
        await new Promise(resolve => setTimeout(resolve, 1500));
      }
      
      setIsSubmitted(true);
    } catch (error) {
      console.error('Error submitting score:', error);
      alert('Gagal mengirim skor. Silakan coba lagi atau hubungi guru.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (quizState === 'intro') {
    return (
      <div className="max-w-2xl mx-auto space-y-8">
        <header className="text-center">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">Kuis Ramadhan TJKT</h1>
          <p className="text-ramadan-night/60 italic">
            "Barang siapa yang menempuh jalan untuk mencari ilmu, maka Allah akan memudahkan baginya jalan menuju surga." (HR. Muslim)
          </p>
        </header>

        <div className="glass-card p-8 space-y-6">
          <div className="space-y-4">
            <h2 className="text-xl font-bold flex items-center gap-2">
              <User className="text-ramadan-green" />
              Identitas Siswa
            </h2>
            <div className="p-4 bg-ramadan-cream rounded-xl border border-ramadan-gold/20 flex items-center gap-3">
              <div className="w-10 h-10 bg-ramadan-green/10 rounded-full flex items-center justify-center text-ramadan-green">
                <User size={20} />
              </div>
              <div className="text-left">
                <p className="text-sm font-bold">{currentUser?.name}</p>
                <p className="text-[10px] text-ramadan-night/40">NISN: {currentUser?.nis}</p>
              </div>
            </div>
          </div>

          <div className="bg-ramadan-gold/5 p-4 rounded-xl space-y-3">
            <h3 className="font-bold text-sm flex items-center gap-2">
              <HelpCircle size={16} />
              Aturan Kuis:
            </h3>
            <ul className="text-xs space-y-1 text-ramadan-night/70">
              <li>• Terdapat {QUIZ_QUESTIONS.length} soal pilihan ganda.</li>
              <li>• Skor maksimal adalah 100.</li>
              <li>• Hasil akan dikirim langsung ke spreadsheet guru.</li>
            </ul>
          </div>

          <button
            onClick={startQuiz}
            className="w-full py-4 bg-ramadan-green text-white rounded-xl font-bold text-lg shadow-lg hover:bg-ramadan-night transition-all"
          >
            Mulai Kuis Sekarang
          </button>
        </div>
      </div>
    );
  }

  if (quizState === 'active') {
    const currentQuestion = QUIZ_QUESTIONS[currentQuestionIndex];
    const progress = ((currentQuestionIndex + 1) / QUIZ_QUESTIONS.length) * 100;

    return (
      <div className="max-w-3xl mx-auto space-y-6">
        <div className="flex justify-between items-center px-2">
          <div className="text-sm font-bold text-ramadan-green">
            Soal {currentQuestionIndex + 1} dari {QUIZ_QUESTIONS.length}
          </div>
          <div className="text-xs font-medium text-ramadan-night/40">
            Siswa: {currentUser?.name}
          </div>
        </div>

        <div className="w-full h-2 bg-ramadan-gold/10 rounded-full overflow-hidden">
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            className="h-full bg-ramadan-green"
          />
        </div>

        <motion.div 
          key={currentQuestionIndex}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="glass-card p-8 space-y-8"
        >
          <h2 className="text-2xl font-bold leading-tight">
            {currentQuestion.question}
          </h2>

          <div className="grid grid-cols-1 gap-3">
            {currentQuestion.options.map((option, i) => (
              <button
                key={i}
                onClick={() => handleAnswer(i)}
                className={`p-5 rounded-2xl text-left border-2 transition-all flex items-center gap-4 ${
                  userAnswers[currentQuestionIndex] === i
                    ? 'bg-ramadan-green/5 border-ramadan-green text-ramadan-green font-bold'
                    : 'border-ramadan-gold/10 hover:border-ramadan-gold hover:bg-ramadan-gold/5'
                }`}
              >
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 font-bold ${
                   userAnswers[currentQuestionIndex] === i ? 'bg-ramadan-green text-white' : 'bg-ramadan-gold/10 text-ramadan-gold'
                }`}>
                  {String.fromCharCode(65 + i)}
                </div>
                <span>{option}</span>
              </button>
            ))}
          </div>
        </motion.div>

        <div className="flex justify-between pt-4">
          <button
            onClick={prevQuestion}
            disabled={currentQuestionIndex === 0}
            className="flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-ramadan-green hover:bg-ramadan-green/5 disabled:opacity-30"
          >
            <ChevronLeft size={20} /> Sebelumnya
          </button>
          <button
            onClick={nextQuestion}
            disabled={userAnswers[currentQuestionIndex] === undefined}
            className="flex items-center gap-2 px-8 py-3 bg-ramadan-green text-white rounded-xl font-bold shadow-lg hover:bg-ramadan-night transition-all disabled:opacity-50"
          >
            {currentQuestionIndex === QUIZ_QUESTIONS.length - 1 ? 'Selesai' : 'Berikutnya'} <ChevronRight size={20} />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto text-center space-y-8">
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="glass-card p-12 space-y-8"
      >
        <div className="relative inline-block">
          <Trophy size={80} className="text-ramadan-gold mx-auto" />
          <motion.div 
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.5, type: 'spring' }}
            className="absolute -top-2 -right-2 bg-ramadan-green text-white w-10 h-10 rounded-full flex items-center justify-center font-bold shadow-lg"
          >
            {score === 100 ? '⭐' : '✓'}
          </motion.div>
        </div>

        <div>
          <h2 className="text-3xl font-bold mb-2">Hasil Kuis Anda</h2>
          <p className="text-ramadan-night/60">Bagus sekali, {currentUser?.name}!</p>
        </div>

        <div className="text-6xl font-black text-ramadan-green">
          {score.toFixed(0)}
        </div>

        <div className="grid grid-cols-2 gap-4 text-sm">
          <div className="bg-ramadan-green/5 p-4 rounded-2xl">
            <p className="text-ramadan-night/40 uppercase font-bold text-[10px] tracking-widest mb-1">Benar</p>
            <p className="text-2xl font-bold text-ramadan-green">{(score / 100) * QUIZ_QUESTIONS.length}</p>
          </div>
          <div className="bg-rose-50 p-4 rounded-2xl">
            <p className="text-ramadan-night/40 uppercase font-bold text-[10px] tracking-widest mb-1">Salah</p>
            <p className="text-2xl font-bold text-rose-500">{QUIZ_QUESTIONS.length - (score / 100) * QUIZ_QUESTIONS.length}</p>
          </div>
        </div>

        {!isSubmitted ? (
          <button
            onClick={submitToSpreadsheet}
            disabled={isSubmitting}
            className="w-full py-4 bg-ramadan-green text-white rounded-xl font-bold text-lg shadow-lg hover:bg-ramadan-night transition-all flex items-center justify-center gap-2"
          >
            {isSubmitting ? 'Mengirim...' : 'Kirim Skor ke Guru'} <Send size={20} />
          </button>
        ) : (
          <div className="bg-emerald-50 border border-emerald-200 p-4 rounded-xl flex items-center justify-center gap-3 text-emerald-700 font-bold">
            <CheckCircle2 size={24} />
            Skor Berhasil Terkirim ke Spreadsheet!
          </div>
        )}

        <button
          onClick={() => setQuizState('intro')}
          className="flex items-center gap-2 mx-auto text-ramadan-night/40 font-bold hover:text-ramadan-green transition-colors"
        >
          <RefreshCcw size={18} /> Ulangi Kuis
        </button>
      </motion.div>

      <div className="text-xs text-ramadan-night/40">
        Mata Pelajaran: {APP_INFO.subject} • Guru: {APP_INFO.teacher}
      </div>
    </div>
  );
}
