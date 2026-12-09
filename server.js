import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import path from 'path';
import {fileURLToPath} from 'url';
import firebaseConfig from './firebase-applet-config.json' with {type: 'json'};
import {
  createPhenomenonReport,
  getLatestPhenomena,
  getLibraryCatalogFromDb,
  getOrCreateUser,
  getStationSnapshotsFromDb,
  updateUserRegistration,
} from './src/db/queries.js';
import {requireAuth} from './src/middleware/auth.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(express.json());

// Konfigurasi publik Firebase Auth untuk klien HTML/JS
app.get('/api/firebase-public-config', (_req, res) => {
  res.json({
    apiKey: firebaseConfig.apiKey,
    authDomain: firebaseConfig.authDomain,
    projectId: firebaseConfig.projectId,
    storageBucket: firebaseConfig.storageBucket,
    messagingSenderId: firebaseConfig.messagingSenderId,
    appId: firebaseConfig.appId,
  });
});

// Endpoint publik untuk membaca data cuaca terkini, fenomena, dan katalog dari Cloud SQL
app.get('/api/portal-data', async (_req, res) => {
  try {
    const [phenomena, datasets, stations] = await Promise.all([
      getLatestPhenomena(),
      getLibraryCatalogFromDb(),
      getStationSnapshotsFromDb(),
    ]);
    res.json({phenomena, datasets, stations});
  } catch (error) {
    console.error('Failed to fetch portal data:', error);
    res.status(500).json({error: error.message || 'Gagal memuat data portal.'});
  }
});

// Sinkronisasi profil pengguna Google yang masuk ke tabel users
app.get('/api/me', requireAuth, async (req, res) => {
  try {
    const email = req.user.email || `${req.user.uid}@simet.local`;
    const user = await getOrCreateUser(req.user.uid, email, req.user.name || null);
    res.json({user});
  } catch (error) {
    console.error('Failed to sync user profile:', error);
    res.status(500).json({error: error.message || 'Gagal menyinkronkan profil pengguna.'});
  }
});

// Simpan / perbarui data pendaftaran anggota ke PostgreSQL
app.post('/api/daftar', requireAuth, async (req, res) => {
  try {
    const {nama, email, wilayah, notifikasi} = req.body || {};
    if (!nama || typeof nama !== 'string' || !nama.trim()) {
      return res.status(400).json({error: 'Nama lengkap wajib diisi.'});
    }
    const cleanEmail =
      typeof email === 'string' && email.includes('@')
        ? email.trim()
        : req.user.email || `${req.user.uid}@simet.local`;
    const cleanWilayah =
      typeof wilayah === 'string' && wilayah.trim() ? wilayah.trim() : 'Jawa Tengah';

    const user = await updateUserRegistration({
      uid: req.user.uid,
      email: cleanEmail,
      nama: nama.trim(),
      wilayah: cleanWilayah,
      notifikasi: Boolean(notifikasi),
    });

    res.json({user});
  } catch (error) {
    console.error('Failed to save registration:', error);
    res.status(500).json({error: error.message || 'Gagal menyimpan pendaftaran.'});
  }
});

// Tambah laporan fenomena cuaca baru ke tabel fenomena_cuaca
app.post('/api/fenomena', requireAuth, async (req, res) => {
  try {
    const {judul, lokasi, waktuKejadian, ringkasan, tingkat} = req.body || {};
    if (!judul || !lokasi || !waktuKejadian || !ringkasan) {
      return res
        .status(400)
        .json({error: 'Judul, lokasi, waktu kejadian, dan ringkasan wajib diisi.'});
    }

    const slug = `${lokasi
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '')}-${Date.now()}`;

    const report = await createPhenomenonReport({
      slug,
      judul: String(judul).trim(),
      lokasi: String(lokasi).trim(),
      waktuKejadian: String(waktuKejadian).trim(),
      ringkasan: String(ringkasan).trim(),
      tingkat: typeof tingkat === 'string' && tingkat.trim() ? tingkat.trim() : 'Waspada Cuaca',
      reportedByUid: req.user.uid,
    });

    res.status(201).json({report});
  } catch (error) {
    console.error('Failed to create phenomenon report:', error);
    res.status(500).json({error: error.message || 'Gagal menyimpan laporan fenomena.'});
  }
});

// Sajikan file statis (css/, img/, js/) dan halaman multi-page HTML dari root proyek
const distDir = path.resolve(__dirname, 'dist');
const useDist = process.env.NODE_ENV === 'production' && fs.existsSync(distDir);

if (useDist) {
  app.use(express.static(distDir));
} else {
  app.use('/css', express.static(path.join(__dirname, 'css')));
  app.use('/img', express.static(path.join(__dirname, 'img')));
  app.use('/js', express.static(path.join(__dirname, 'js')));
  app.use('/assets', express.static(path.join(__dirname, 'public', 'assets')));
}

const HTML_PAGES = [
  'index.html',
  'LibraryData.html',
  'CuacaTerkini.html',
  'FenomenaTerkini.html',
  'TentangKami.html',
  'timlogo.html',
  'daftar.html',
];

app.get('/', (_req, res) => {
  const baseDir = useDist ? distDir : __dirname;
  res.sendFile(path.join(baseDir, 'index.html'));
});

for (const page of HTML_PAGES) {
  app.get(`/${page}`, (_req, res) => {
    const baseDir = useDist ? distDir : __dirname;
    res.sendFile(path.join(baseDir, page));
  });
}

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Meteorologist Web - SIMET running on http://0.0.0.0:${PORT}`);
});
