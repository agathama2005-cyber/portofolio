// ============================================
//  SEMUA ISI WEB DIEDIT DI FILE INI
//  Gambar & video taruh di folder assets/
// ============================================

// PERJALANAN: [tahun, waktu, judul, satu kalimat]
const TL = [
['2021','2021 – 2024','SMKN 1 Rejotangan, TKJ','Belajar Teknik Komputer dan Jaringan dan lulus dengan nilai akhir 88,52.'],
['2023','Okt 2023 – Feb 2024','PKL di NUSAC Computer Blitar','Memasang dan merawat 20+ komputer serta merakit dan menguji PC pelanggan.'],
['2024','2024','Sertifikasi BNSP','Meraih sertifikat kompetensi Teknisi Jaringan dan Sistem Komputer (KKNI Level II).'],
['2024','2024','Mulai kuliah di Universitas Brawijaya','Memulai S1 Teknik Komputer.'],
['2025','Apr – Des 2025','Staff Mekanikal R&D ROBOTIIK','Merancang dan membangun robot sumo 3 kg dari desain hingga prototipe fisik.'],
['2025','Agu – Nov 2025','Divisi Acara ROBOTIIK Beginner','Menyusun dan mengelola rangkaian acara bersama panitia.'],
['2025','Sep – Nov 2025','Mentor INTRIVIA HMDTIF','Mendampingi dan mengevaluasi tugas mahasiswa baru selama ospek departemen.'],
['2026','Jan 2026 – sekarang','PIC Mekanikal R&D ROBOTIIK','Membimbing anggota baru merancang mekanik robot kecil dan mengevaluasi performanya.'],
['2026','Jan – Mar 2026','Open Recruitment Staff Ahli ROBOTIIK','Menyusun jadwal interview dan Learning Week untuk calon staff ahli.'],
['2026','Jul – Agu 2026','PJ UMKM Go Digital (MMD)','Memimpin program pelatihan digital untuk 6 mitra UMKM di Desa Bululawang, Blitar.']
];

// PROYEK
//  img    : daftar foto, yang pertama jadi sampul. Contoh: ['tomatrack.jpg','tomatrack-2.jpg']
//  video  : link YouTube ('https://youtu.be/xxxx') atau file ('tomatrack.mp4'). Kosong = tombol tidak muncul
//  github : link repo. Kosong = tombol tidak muncul
const PJ = [
{ n:"TomaTrack", c:["IoT", "AI"], b:"HOLOGY 9.0 2026 · cabang HoloPaper · Finalis Top 10",
  d:"Deteksi penyakit daun tomat dengan ESP32-CAM dan MobileNetV2, akurasi 91,52%.",
  t:["ESP32-CAM", "MobileNetV2", "Dashboard"], r:"AI server, dashboard lokal, sebagian wiring, desain casing.",
  img:["hology.png"], video:'https://youtu.be/YDybzc3wLzg', github:"https://github.com/agathama2005-cyber/TomaTrack-Hology" },
{ n:"FireSentry", c:["IoT"], b:"Tugas Akhir Embedded System",
  d:"Deteksi kebakaran dini dengan 3 sensor. Deteksi api 0,40 detik (jarak 5 cm) dan stabil 3 jam.",
  t:["ESP32", "MQTT", "Telegram"], r:"Wiring dan desain enclosure 3D.",
  img:["projek-embed.png"], video:'http://drive.google.com/file/d/1e_St32k0mmm8ofYJb5waY0Yb0ZWL3c3W/view', github:"https://github.com/agathama2005-cyber/Projek-Embedded-System" },
{ n:"High Availability Web Server", c:["Infra"], b:"Tugas Akhir Administrasi Sistem Server",
  d:"Web server berketersediaan tinggi di lingkungan VirtualBox.",
  t:["Docker", "Ansible", "HAProxy", "LVM"], r:"Host VM dan load balancer HAProxy di lb-node (kelompok).",
  img:["projek-ass.png"], video:'https://drive.google.com/file/d/1SQvpDB4tGZ0_KXo_x0QhEk3m1Kcyrjij/view', laporan:'PROJEK AKHIR_ASS.pdf' },
{ n:"FICE-MPI-XGBoost", c:["AI"], b:"GEMASTIK 2026 · KTI TIK · Peserta",
  d:"Deteksi dini rumah tangga rentan (hidden poor) di Kota Malang. Recall 90,91% pada ablation study 7 konfigurasi. Proof of concept pada dataset sintetis.",
  t:["XGBoost", "SHAP", "Python"], r:"Ketua tim: mengatur alur kerja anggota dan validasi.",
  img:["gemastik.png"], video:'', kti:'KTI TIK_Minat, Nekat, Kuat.pdf', github:'https://github.com/agathama2005-cyber/CEMPI-Boost-untuk-Klasifikasi-Hidden-Poor-di-Kota-Malang' },,
{ n:"Pendeteksi Api Arduino", c:["IoT"], b:"Mikroprosesor & Mikrokontroler",
  d:"Memantau suhu dan api dengan 4 status yang tampil di LCD.",
  t:["Arduino Uno", "DHT22", "LCD I2C"], r:"Hardware, wiring, dan bantu sebagian kode.",
  img:["projek-mm.png"], video:'https://www.youtube.com/watch?v=tRZb-aqycJI', github:"https://github.com/agathama2005-cyber/Projek-Mikroprosesor-dan-Mikrokontroller" },
{ n:"Sumobot", c:["Robotik"], b:"Technocorner UGM 2025 · Top 16 nasional",
  d:"Robot tarung untuk kompetisi nasional, dirancang dan direalisasikan bersama tim.",
  t:["Fusion 360", "Mekanik"], r:"Desain 3D dan Team Lead.",
  img:["ROBOT.png"], video:'https://drive.google.com/file/d/1cbRIiyUU_2pSDj6he_G78D23N7tyETjG/view?usp=drive_link', github:"https://github.com/agathama2005-cyber/Technocorner-2025-SumoBot" },
  { n:"Vision Mamba-Depth", c:["AI"], b:"Computer Vision · 2026",
  d:"Estimasi kedalaman dari satu kamera berbasis LMDepth pada NYUDv2 (δ₁ 0,694, AbsRel 0,196).",
  t:["PyTorch","MobileNetV2","Mamba"], r:"Pipeline data, depth head, training 4 varian, dan demo kamera (tim 2 orang).",
  img:["comvis.png"], video:'', github:"https://github.com/agathama2005-cyber/Projek-Computer-Vision-Vision-Mamba-Depth-" },
];

// SERTIFIKAT: c = kategori, i = nama file di assets/
const CT = [
{c:'Kompetisi',n:'HOLOGY 9.0 2026',d:'Finalis Top 10, cabang HoloPaper',i:'sert-hology.png'},
{c:'Kompetisi',n:'Sumobot Technocorner UGM 2025',d:'Top 16 nasional',i:'sert-sumobot.png'},
{c:'Organisasi',n:'Staff Mekanikal R&D ROBOTIIK',d:'ROBOTIIK FILKOM UB, Apr – Des 2025',i:'sert-staffrobot.png'},
{c:'Organisasi',n:'Mentor INTRIVIA 2025',d:'HMDTIF FILKOM UB',i:'sert-mentor.png'},
{c:'Organisasi',n:'Staff Acara ROBOTIIK Beginner 2025',d:'Divisi Acara',i:'sert-robin25.png'},
{c:'PKL',n:'Praktik Kerja Lapangan',d:'NUSAC Computer Blitar, Okt 2023 – Feb 2024',i:'sert-pkl.png'},
{c:'Pelatihan',n:'MATLAB Onramp',d:'MathWorks, 2025',i:'sert-matlab.png'},
{c:'Pelatihan',n:'Simulink Onramp',d:'MathWorks, 2025',i:'sert-simulink-onramp.png'},
{c:'Pelatihan',n:'Simulink Fundamentals',d:'MathWorks, 2025',i:'sert-simulink-fund.png'},
{c:'Pelatihan',n:'System ComposerOnramp',d:'MathWorks, 2025',i:'sert-composer.png'},
{c:'Pelatihan',n:'Image Processing Onramp',d:'MathWorks, 2026',i:'sert-image.png'},
{c:'Sertifikasi',n:'Teknisi Jaringan dan Sistem Komputer',d:'BNSP, KKNI Level II, berlaku s.d. 2027',i:'sert-bnsp.png'}];

// SKILL
const SK = [['IoT & Embedded','ESP32 · ESP32-CAM · Arduino · MQTT · I2C · OneWire · ADC · PWM'],['Infrastruktur','Linux (dasar) · Docker · Ansible · HAProxy · VirtualBox'],['Pemrograman','C++ (Arduino/ESP32) · Python (dasar)'],['AI','Computer Vision · MobileNetV2'],['Desain & Tools','Fusion 360 · MATLAB/Simulink · Figma · Canva']];
