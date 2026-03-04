
import { Schedule } from './types';

export const APP_INFO = {
  subject: "Dasar-dasar Kejuruan TJKT (DKK)",
  teacher: "Fadlan Akbar, S.Pd., Gr.",
  school: "SMKN 3 SOPPENG",
  class: "X TJKT 3 (Axioo Class Program)",
  period: "Ramadhan 1447 H / 2026 M",
  googleSheetUrl: "https://script.google.com/macros/s/AKfycbzgS9ZoGHA4KCVt9Wj1lVHNY89DplU9D5ZRNJhmNbd_a2w_oglgohf5oOHrA21qMY2F/exec"
};

export const SCHEDULE: Schedule[] = [
  { day: "Rabu", date: "4 Maret 2026", hours: 2, topic: "Pengenalan Sistem Operasi & Sejarah" },
  { day: "Kamis", date: "5 Maret 2026", hours: 10, topic: "Instalasi Windows & Manajemen File" },
  { day: "Rabu", date: "11 Maret 2026", hours: 2, topic: "Pengenalan Linux & Open Source" },
  { day: "Kamis", date: "12 Maret 2026", hours: 10, topic: "Instalasi Linux & Troubleshooting" }
];

export const OS_DATA = [
  {
    id: "windows",
    name: "Microsoft Windows",
    history: "Windows dimulai dari proyek Interface Manager oleh Bill Gates di Microsoft pada tahun 1981. Versi pertama, Windows 1.0, dirilis pada 1985 sebagai shell grafis untuk MS-DOS. Seiring waktu, Windows berevolusi menjadi sistem operasi mandiri yang paling banyak digunakan di dunia untuk komputer pribadi.",
    features: ["Antarmuka Grafis (GUI)", "Plug and Play", "Multitasking", "Dukungan Software Luas"],
    installationSteps: [
      "Siapkan media instalasi (USB Bootable Windows).",
      "Atur BIOS/UEFI untuk booting dari USB.",
      "Pilih bahasa, waktu, dan input keyboard.",
      "Klik 'Install Now' dan masukkan product key (jika ada).",
      "Pilih tipe instalasi 'Custom: Install Windows only'.",
      "Partisi harddisk sesuai kebutuhan.",
      "Tunggu proses penyalinan file selesai.",
      "Lakukan konfigurasi awal (Region, User, Password)."
    ],
    image: "https://picsum.photos/seed/windows/800/400"
  },
  {
    id: "linux",
    name: "Linux (Ubuntu/Debian)",
    history: "Linux diciptakan oleh Linus Torvalds pada tahun 1991 sebagai kernel gratis dan open-source. Terinspirasi oleh MINIX, Linux kini hadir dalam berbagai distribusi (distro) seperti Ubuntu, Debian, Fedora, dan Arch Linux.",
    features: ["Open Source", "Keamanan Tinggi", "Ringan & Stabil", "Bebas Lisensi Berbayar"],
    installationSteps: [
      "Unduh ISO distro Linux (misal: Ubuntu).",
      "Buat USB Bootable menggunakan Rufus atau BalenaEtcher.",
      "Boot dari USB dan pilih 'Try or Install Ubuntu'.",
      "Pilih bahasa dan layout keyboard.",
      "Pilih tipe instalasi (Normal atau Minimal).",
      "Atur partisi (Gunakan 'Erase disk' untuk pemula).",
      "Pilih lokasi zona waktu.",
      "Buat akun pengguna dan password."
    ],
    image: "https://picsum.photos/seed/linux/800/400"
  },
  {
    id: "macos",
    name: "macOS",
    history: "macOS adalah sistem operasi berbasis Unix yang dikembangkan oleh Apple Inc. Berawal dari NeXTSTEP, macOS dikenal dengan stabilitas dan desain antarmuka yang elegan khusus untuk perangkat keras Mac.",
    features: ["Ekosistem Apple", "Berbasis Unix", "Desain Premium", "Optimasi Hardware-Software"],
    installationSteps: [
      "Gunakan Recovery Mode (Command + R saat startup).",
      "Pilih 'Reinstall macOS' dari menu utilities.",
      "Klik 'Continue' dan setujui syarat ketentuan.",
      "Pilih disk tujuan instalasi.",
      "Tunggu proses pengunduhan dan instalasi selesai.",
      "Setup asisten untuk konfigurasi akun iCloud dan lainnya."
    ],
    image: "https://picsum.photos/seed/macos/800/400"
  }
];

export const INITIAL_STUDENTS = [
  { id: "1", name: "A. MUH. FATHIR", nis: "0105724335" },
  { id: "2", name: "AHMAD DANIL SAPUTRA", nis: "0103026744" },
  { id: "3", name: "AHMAD FAJRI", nis: "0104112251" },
  { id: "4", name: "AINUM SRI MULYANI DANIAL", nis: "0102620013" },
  { id: "5", name: "AKMALYAH SHOLIHA SALSABILA", nis: "0092949665" },
  { id: "6", name: "ANDI ARKAN AFIF SUKANSIR", nis: "0103727600" },
  { id: "7", name: "ANDI NUR ALISAWATI", nis: "0099738576" },
  { id: "8", name: "Ahmad Giffari Sakawali", nis: "0104644147" },
  { id: "9", name: "Alfiandika", nis: "0091688837" },
  { id: "10", name: "FAUZAN", nis: "0098698075" },
  { id: "11", name: "FAYYADH ABYAN", nis: "0108710729" },
  { id: "12", name: "FENNY JAYA", nis: "0088624668" },
  { id: "13", name: "FIFI OCTAVIANI", nis: "0091923017" },
  { id: "14", name: "HAFIFA ANGGERENI", nis: "0106544093" },
  { id: "15", name: "MUH. ALIF FADILAH", nis: "0107762565" },
  { id: "16", name: "MUH. FADLI", nis: "0093815457" },
  { id: "17", name: "MUH. FAIQ DZAKWAN", nis: "0102950190" },
  { id: "18", name: "MUH. FIKRI AL FAQIH", nis: "3102788494" },
  { id: "19", name: "MUHAMMAD AIDIL", nis: "0094612309" },
  { id: "20", name: "MUHAMMAD FITRAH RAMADHAN", nis: "0096327223" },
  { id: "21", name: "MULIANI", nis: "0098602172" },
  { id: "22", name: "Mufly Atailah", nis: "0109340500" },
  { id: "23", name: "NURUL FADHILAH", nis: "0103703786" },
  { id: "24", name: "NURUL NABILA APRILIA", nis: "0104322278" },
  { id: "25", name: "Nasrah", nis: "0105939925" },
  { id: "26", name: "PENTI", nis: "0104147536" },
  { id: "27", name: "REZKIA RAMADHANI", nis: "0096457075" },
  { id: "28", name: "RINALDI", nis: "0101769859" },
  { id: "29", name: "RISKA AULIA", nis: "0091067971" },
  { id: "30", name: "SALWA NUR FAKHIRA", nis: "0091338482" },
  { id: "31", name: "SELVI ADRI YUNITA", nis: "0109543804" },
  { id: "32", name: "SUCI RAMADANI", nis: "0094089962" },
  { id: "33", name: "UMMIL FATMA ASARI", nis: "0095456902" },
  { id: "34", name: "VHELYZIA STANDJOEMEY SOUHOKA", nis: "0101783082" }
];

export const QUIZ_QUESTIONS = [
  {
    id: 1,
    question: "Siapakah pencipta kernel Linux?",
    options: ["Bill Gates", "Steve Jobs", "Linus Torvalds", "Mark Zuckerberg"],
    correctAnswer: 2 // Index 2 is Linus Torvalds
  },
  {
    id: 2,
    question: "Versi Windows pertama yang dirilis pada tahun 1985 adalah...",
    options: ["Windows XP", "Windows 1.0", "Windows 95", "Windows 7"],
    correctAnswer: 1 // Index 1 is Windows 1.0
  },
  {
    id: 3,
    question: "Sistem operasi yang bersifat Open Source adalah...",
    options: ["Windows 11", "macOS Sonoma", "Linux Ubuntu", "iOS"],
    correctAnswer: 2 // Index 2 is Linux Ubuntu
  },
  {
    id: 4,
    question: "Apa fungsi utama dari BIOS/UEFI saat proses instalasi OS?",
    options: ["Mengedit foto", "Mengatur urutan booting", "Menghapus virus", "Membuat partisi"],
    correctAnswer: 1 // Index 1 is Mengatur urutan booting
  },
  {
    id: 5,
    question: "Distribusi Linux yang berbasis Debian adalah...",
    options: ["Fedora", "Arch Linux", "Ubuntu", "Red Hat"],
    correctAnswer: 2 // Index 2 is Ubuntu
  },
  {
    id: 6,
    question: "Istilah 'GUI' dalam sistem operasi singkatan dari...",
    options: ["Global User Interface", "Graphical User Interface", "General Utility Index", "Graphic Unit Internal"],
    correctAnswer: 1 // Index 1 is Graphical User Interface
  },
  {
    id: 7,
    question: "Sistem operasi yang dikembangkan oleh Apple Inc. khusus untuk komputer Mac adalah...",
    options: ["Android", "Windows", "macOS", "Unix"],
    correctAnswer: 2 // Index 2 is macOS
  },
  {
    id: 8,
    question: "Media yang paling umum digunakan untuk membuat bootable installer OS saat ini adalah...",
    options: ["Floppy Disk", "CD-ROM", "USB Flash Drive", "Harddisk Eksternal"],
    correctAnswer: 2 // Index 2 is USB Flash Drive
  },
  {
    id: 9,
    question: "Apa yang dimaksud dengan partisi harddisk?",
    options: ["Membersihkan debu harddisk", "Membagi ruang penyimpanan menjadi beberapa bagian", "Mempercepat putaran piringan harddisk", "Menghubungkan dua harddisk"],
    correctAnswer: 1 // Index 1 is Membagi ruang penyimpanan menjadi beberapa bagian
  },
  {
    id: 10,
    question: "Sistem operasi yang berbasis Unix dan dikenal dengan logo pinguin adalah...",
    options: ["Windows", "macOS", "Linux", "MS-DOS"],
    correctAnswer: 2 // Index 2 is Linux
  }
];
