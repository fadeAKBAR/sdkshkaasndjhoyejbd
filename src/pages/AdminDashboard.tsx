
import { useState } from 'react';
import { motion } from 'motion/react';
import { Users, FileSpreadsheet, Activity, Trophy, ExternalLink, Search, ShieldCheck } from 'lucide-react';
import { INITIAL_STUDENTS, APP_INFO } from '../constants';
import { Student } from '../types';

export default function AdminDashboard() {
  const [students] = useState<Student[]>(INITIAL_STUDENTS);
  const [searchTerm, setSearchTerm] = useState('');

  const filteredStudents = students.filter(s => 
    s.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    s.nis.includes(searchTerm)
  );

  return (
    <div className="space-y-8">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-ramadan-night text-ramadan-gold rounded-2xl flex items-center justify-center shadow-lg">
            <ShieldCheck size={28} />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-ramadan-night">Dashboard Admin</h1>
            <p className="text-ramadan-night/60 text-sm">Selamat datang kembali, Pak Fadlan Akbar.</p>
          </div>
        </div>
        <div className="flex gap-2">
          <a 
            href={APP_INFO.googleSheetUrl} 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 bg-ramadan-green text-white rounded-xl font-bold shadow-lg hover:bg-ramadan-night transition-all text-sm"
          >
            <FileSpreadsheet size={18} /> Buka Spreadsheet <ExternalLink size={14} />
          </a>
        </div>
      </header>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card p-6 flex items-center gap-4"
        >
          <div className="w-12 h-12 bg-blue-500/10 text-blue-500 rounded-xl flex items-center justify-center">
            <Users size={24} />
          </div>
          <div>
            <p className="text-[10px] font-bold text-ramadan-night/40 uppercase tracking-widest">Total Siswa</p>
            <p className="text-2xl font-bold">{students.length}</p>
          </div>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass-card p-6 flex items-center gap-4"
        >
          <div className="w-12 h-12 bg-emerald-500/10 text-emerald-500 rounded-xl flex items-center justify-center">
            <Trophy size={24} />
          </div>
          <div>
            <p className="text-[10px] font-bold text-ramadan-night/40 uppercase tracking-widest">Status Integrasi</p>
            <p className="text-sm font-bold text-emerald-600">Terhubung ke Sheets</p>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass-card p-6 flex items-center gap-4"
        >
          <div className="w-12 h-12 bg-amber-500/10 text-amber-500 rounded-xl flex items-center justify-center">
            <Activity size={24} />
          </div>
          <div>
            <p className="text-[10px] font-bold text-ramadan-night/40 uppercase tracking-widest">Mata Pelajaran</p>
            <p className="text-sm font-bold text-amber-600">DKK TJKT</p>
          </div>
        </motion.div>
      </div>

      {/* Student List */}
      <div className="glass-card overflow-hidden">
        <div className="p-6 border-b border-ramadan-gold/10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <h2 className="text-xl font-bold flex items-center gap-2">
            <Users className="text-ramadan-green" /> Daftar Siswa Terdaftar
          </h2>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-ramadan-night/30" size={18} />
            <input 
              type="text" 
              placeholder="Cari nama atau NISN..."
              className="pl-10 pr-4 py-2 rounded-lg border border-ramadan-gold/20 outline-none focus:border-ramadan-green w-full md:w-64 text-sm"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-ramadan-cream/50 text-[10px] font-bold text-ramadan-night/40 uppercase tracking-widest">
              <tr>
                <th className="px-6 py-4">No</th>
                <th className="px-6 py-4">Nama Lengkap</th>
                <th className="px-6 py-4">NISN</th>
                <th className="px-6 py-4">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ramadan-gold/10">
              {filteredStudents.map((student, index) => (
                <tr key={student.id} className="hover:bg-ramadan-cream/20 transition-colors">
                  <td className="px-6 py-4 text-sm font-medium text-ramadan-night/40">{index + 1}</td>
                  <td className="px-6 py-4 text-sm font-bold text-ramadan-night">{student.name}</td>
                  <td className="px-6 py-4 text-sm font-mono text-ramadan-night/60">{student.nis}</td>
                  <td className="px-6 py-4">
                    <button className="text-ramadan-green hover:underline text-xs font-bold">Detail</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="p-6 bg-ramadan-night text-white rounded-3xl flex flex-col md:flex-row gap-6 items-center justify-between shadow-xl">
        <div className="space-y-2 text-center md:text-left">
          <h3 className="text-xl font-bold text-ramadan-gold">Pantau Hasil Belajar Siswa</h3>
          <p className="text-sm opacity-70 max-w-md">
            Klik tombol di samping untuk melihat rekapitulasi nilai kuis, daftar hadir, dan laporan latihan siswa secara real-time di Google Spreadsheet.
          </p>
        </div>
        <a 
          href={APP_INFO.googleSheetUrl} 
          target="_blank" 
          rel="noopener noreferrer"
          className="px-8 py-4 bg-ramadan-gold text-ramadan-night rounded-2xl font-bold hover:bg-white transition-all flex items-center gap-2 shadow-lg whitespace-nowrap"
        >
          <FileSpreadsheet size={20} /> Lihat Rekap Nilai
        </a>
      </div>
    </div>
  );
}
