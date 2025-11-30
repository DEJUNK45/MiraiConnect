import { LKP, Lesson, JobOption } from './types';

export const JOB_OPTIONS: JobOption[] = [
  { id: 'kaigo', label: 'Kaigo (Perawat)', iconName: 'Heart', desc: 'Fokus istilah medis & komunikasi lansia.' },
  { id: 'kenshuu', label: 'Kenshuu (Konstruksi)', iconName: 'Hammer', desc: 'Fokus keselamatan kerja & alat berat.' },
  { id: 'it', label: 'IT / Engineering', iconName: 'Laptop', desc: 'Fokus istilah teknis & budaya kantor.' },
  { id: 'nogyo', label: 'Pertanian', iconName: 'Sprout', desc: 'Fokus instruksi penanaman & panen.' },
];

export const LKP_DATA: LKP[] = [
  {
    id: 1,
    name: "LPK Sakura Mandiri",
    location: "Jl. Soekarno Hatta No. 45, Bandung",
    rating: 4.8,
    reviews: 124,
    verifiedLevel: "Elite",
    specialty: ["Kaigo (Perawat)", "Manufaktur"],
    successRate: "98% Berangkat",
    cost: "Rp 5.000.000 (Daftar)",
    description: "SO Resmi dengan koneksi ke 50+ Rumah Sakit di Kanto. Kami menyediakan pelatihan intensif yang terintegrasi dengan kebutuhan industri di Jepang.",
    images: [
      "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=1000&auto=format&fit=crop", // Campus
      "https://images.unsplash.com/photo-1577896851231-70ef18881754?q=80&w=1000&auto=format&fit=crop", // Classroom
      "https://images.unsplash.com/photo-1519452635265-7b1fbfd1e4e0?q=80&w=1000&auto=format&fit=crop", // Students
      "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?q=80&w=1000&auto=format&fit=crop"  // Dorm
    ],
    facilities: ["Asrama Gratis 3 Bulan", "Lab Bahasa Multimedia", "Wifi 24 Jam", "Masjid", "Kantin Halal", "Ruang Konseling"],
    programs: [
      {
        title: "Paket Tokutei Ginou Kaigo (Nursing)",
        duration: "4 - 6 Bulan Intensif",
        levelTarget: "N4 + Skill Test",
        quota: 15,
        totalCost: "Rp 15.000.000 (Bisa dicicil)",
        features: ["Pelatihan Bahasa N5-N4", "Pelatihan Skill Kaigo", "Interview Matching", "Visa Processing"]
      },
      {
        title: "Persiapan Magang Manufaktur",
        duration: "3 Bulan",
        levelTarget: "N5 - N4",
        quota: 20,
        totalCost: "Rp 8.000.000",
        features: ["Fisik & Disiplin", "Bahasa Dasar", "Matching User"]
      }
    ]
  },
  {
    id: 2,
    name: "Gakkou Teknik Jaya",
    location: "Jl. Darmo No. 12, Surabaya",
    rating: 4.5,
    reviews: 89,
    verifiedLevel: "Verified",
    specialty: ["Konstruksi", "Pengelasan"],
    successRate: "92% Berangkat",
    cost: "Rp 3.500.000 (Daftar)",
    description: "Fokus pelatihan fisik dan bahasa teknis teknik sipil. Instruktur kami adalah mantan pekerja konstruksi di Jepang.",
    images: [
      "https://images.unsplash.com/photo-1581094794329-cd1361ddee2d?q=80&w=1000&auto=format&fit=crop", // Construction
      "https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=1000&auto=format&fit=crop", // Welding
      "https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=1000&auto=format&fit=crop" // Classroom
    ],
    facilities: ["Workshop Pengelasan", "Lapangan Fisik", "Kantin", "Alat Berat Simulator"],
    programs: [
      {
        title: "Program Magang Konstruksi",
        duration: "3 Bulan",
        levelTarget: "N5",
        quota: 30,
        totalCost: "Rp 7.500.000",
        features: ["Sertifikasi Las", "Bahasa Teknik", "Asrama"]
      }
    ]
  },
  {
    id: 3,
    name: "Nihon Go Center",
    location: "Jl. Malioboro No. 88, Yogyakarta",
    rating: 4.9,
    reviews: 210,
    verifiedLevel: "Elite",
    specialty: ["Hospitality", "Pertanian"],
    successRate: "99% Berangkat",
    cost: "Rp 4.500.000 (Daftar)",
    description: "Pelatihan intensif asrama dengan native speaker. Kami menekankan pada percakapan natural dan budaya kerja.",
    images: [
      "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?q=80&w=1000&auto=format&fit=crop", // Study
      "https://images.unsplash.com/photo-1560493676-04071c5f467b?q=80&w=1000&auto=format&fit=crop", // Agriculture
      "https://images.unsplash.com/photo-1492538368677-f6e0afe31dcc?q=80&w=1000&auto=format&fit=crop" // Meeting
    ],
    facilities: ["Native Speaker Teacher", "Ruang Multimedia", "Asrama AC", "Kebun Praktek", "Perpustakaan"],
    programs: [
      {
        title: "Tokutei Ginou Pertanian",
        duration: "4 Bulan",
        levelTarget: "N4",
        quota: 10,
        totalCost: "Rp 12.000.000",
        features: ["Praktek Lapangan", "Bahasa Intensif", "Job Matching"]
      },
      {
        title: "Engineering / IT Class",
        duration: "6 Bulan",
        levelTarget: "N3",
        quota: 5,
        totalCost: "Rp 18.000.000",
        features: ["Business Japanese", "IT Vocab", "Interview Training"]
      }
    ]
  }
];

export const ALL_LESSONS: Lesson[] = [
  { id: 1, title: "Perkenalan Diri (Jikoshoukai)", level: "N5", type: "Speaking", category: "General" },
  { id: 2, title: "Kosakata Alat Berat", level: "N4", type: "Vocab", category: "Konstruksi" },
  { id: 3, title: "Istilah Medis Dasar", level: "N4", type: "Vocab", category: "Kaigo" },
  { id: 4, title: "Etika Email Bisnis", level: "N3", type: "Writing", category: "IT" },
  { id: 5, title: "Laporan Harian (Nippo)", level: "N3", type: "Writing", category: "General" },
  { id: 6, title: "Simulasi Interview Tokutei", level: "N4", type: "AI Roleplay", category: "General" },
];