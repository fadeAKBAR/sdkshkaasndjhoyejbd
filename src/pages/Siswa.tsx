
import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { UserPlus, Trash2, Search, Users } from 'lucide-react';
import { Student } from '../types';
import { INITIAL_STUDENTS } from '../constants';

export default function Siswa() {
  const [students, setStudents] = useState<Student[]>(() => {
    const saved = localStorage.getItem('tjkt_students');
    return saved ? JSON.parse(saved) : INITIAL_STUDENTS;
  });
  const [searchTerm, setSearchTerm] = useState('');
  const [newStudent, setNewStudent] = useState({ name: '', nis: '' });

  useEffect(() => {
    localStorage.setItem('tjkt_students', JSON.stringify(students));
  }, [students]);

  const addStudent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newStudent.name || !newStudent.nis) return;
    const student: Student = {
      id: Date.now().toString(),
      name: newStudent.name,
      nis: newStudent.nis
    };
    setStudents([...students, student]);
    setNewStudent({ name: '', nis: '' });
  };

  const removeStudent = (id: string) => {
    setStudents(students.filter(s => s.id !== id));
  };

  const filteredStudents = students.filter(s => 
    s.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    s.nis.includes(searchTerm)
  );

  return (
    <div className="space-y-8">
      <header className="text-center max-w-2xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-bold mb-4">Daftar Siswa</h1>
        <p className="text-ramadan-night/60">
          Kelola data siswa Kelas X TJKT 3 (Axioo Class Program). Data disimpan secara lokal di browser ini.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Add Student Form */}
        <div className="lg:col-span-1">
          <form onSubmit={addStudent} className="glass-card p-6 space-y-4 sticky top-24">
            <h2 className="text-xl font-bold flex items-center gap-2">
              <UserPlus className="text-ramadan-green" size={20} />
              Tambah Siswa
            </h2>
            <div>
              <label className="block text-sm font-medium mb-1">Nama Lengkap</label>
              <input 
                type="text" 
                className="w-full p-3 rounded-lg border border-ramadan-gold/20 outline-none focus:border-ramadan-green"
                value={newStudent.name}
                onChange={(e) => setNewStudent({...newStudent, name: e.target.value})}
                placeholder="Nama Siswa"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">NIS / NISN</label>
              <input 
                type="text" 
                className="w-full p-3 rounded-lg border border-ramadan-gold/20 outline-none focus:border-ramadan-green"
                value={newStudent.nis}
                onChange={(e) => setNewStudent({...newStudent, nis: e.target.value})}
                placeholder="Nomor Induk"
              />
            </div>
            <button 
              type="submit"
              className="w-full py-3 bg-ramadan-green text-white rounded-lg font-bold hover:bg-ramadan-night transition-colors"
            >
              Simpan Siswa
            </button>
          </form>
        </div>

        {/* Student List */}
        <div className="lg:col-span-2 space-y-4">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-ramadan-night/40" size={20} />
            <input 
              type="text" 
              placeholder="Cari nama atau NIS..."
              className="w-full pl-12 pr-4 py-4 rounded-2xl glass-card outline-none focus:border-ramadan-green"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="glass-card overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead className="bg-ramadan-green/5">
                <tr>
                  <th className="p-4 font-bold text-sm">No</th>
                  <th className="p-4 font-bold text-sm">Nama Siswa</th>
                  <th className="p-4 font-bold text-sm">NIS</th>
                  <th className="p-4 font-bold text-sm text-right">Aksi</th>
                </tr>
              </thead>
              <tbody>
                {filteredStudents.length > 0 ? (
                  filteredStudents.map((student, index) => (
                    <motion.tr 
                      key={student.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="border-t border-ramadan-gold/10 hover:bg-ramadan-gold/5 transition-colors"
                    >
                      <td className="p-4 text-sm">{index + 1}</td>
                      <td className="p-4 font-medium">{student.name}</td>
                      <td className="p-4 text-sm text-ramadan-night/60">{student.nis}</td>
                      <td className="p-4 text-right">
                        <button 
                          onClick={() => removeStudent(student.id)}
                          className="p-2 text-rose-500 hover:bg-rose-50 rounded-lg transition-colors"
                        >
                          <Trash2 size={18} />
                        </button>
                      </td>
                    </motion.tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={4} className="p-12 text-center text-ramadan-night/40">
                      <Users size={48} className="mx-auto mb-4 opacity-20" />
                      <p>Belum ada data siswa.</p>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-ramadan-night/40 italic">
            * Total: {filteredStudents.length} Siswa
          </p>
        </div>
      </div>
    </div>
  );
}
