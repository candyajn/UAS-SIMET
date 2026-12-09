/* ============================================================================
 * DATA & LOGIKA INTERAKTIF PORTAL METEO VAULT (SIMET ME3105)
 * Satu file JavaScript utama untuk data meteorologi, grafik Chart.js, peta
 * Leaflet.js, autentikasi Google (Firebase), dan seluruh halaman multi-page.
 * ========================================================================== */

(function () {
  /* --------------------------------------------------------------------------
   * 1. DATA METEOROLOGI, KATALOG DATASET, TIM, & INDEKS PENCARIAN
   * ------------------------------------------------------------------------ */
  var MODEL_DESCRIPTIONS = {
    ECMWF: {
      fullName: 'ECMWF IFS HRES',
      gridSpacing: '9 km · Global',
      runCycle: '12 UTC',
    },
    GFS: {
      fullName: 'NOAA GFS v16',
      gridSpacing: '13 km · Global',
      runCycle: '12 UTC',
    },
    ICON: {
      fullName: 'DWD ICON Global',
      gridSpacing: '13 km · Global',
      runCycle: '12 UTC',
    },
    BMKG: {
      fullName: 'BMKG InaNWP',
      gridSpacing: '3 km · Regional',
      runCycle: '12 UTC',
    },
  };

  var STATIONS = [
    {
      id: 'blora',
      name: 'Kabupaten Blora',
      province: 'Jawa Tengah',
      coordinates: '06°58′S 111°25′E',
      lat: -6.968,
      lng: 111.418,
      elevationM: 58,
      currentTempC: 29.4,
      windKt: 18,
      windDir: 'Barat Laut',
      rainProb: 86,
      pressureHpa: 1007.8,
      humidityPct: 84,
      models: {
        ECMWF: [
          {time: '12:00', tempC: 31.8, windKt: 11, rainProb: 42, pressureHpa: 1009.4},
          {time: '15:00', tempC: 30.1, windKt: 16, rainProb: 78, pressureHpa: 1008.1},
          {time: '18:00', tempC: 26.4, windKt: 22, rainProb: 90, pressureHpa: 1007.5},
          {time: '21:00', tempC: 25.0, windKt: 14, rainProb: 68, pressureHpa: 1009.0},
          {time: '00:00', tempC: 24.3, windKt: 9, rainProb: 45, pressureHpa: 1010.2},
          {time: '03:00', tempC: 23.8, windKt: 7, rainProb: 32, pressureHpa: 1010.4},
          {time: '06:00', tempC: 25.6, windKt: 8, rainProb: 24, pressureHpa: 1011.1},
          {time: '09:00', tempC: 29.2, windKt: 10, rainProb: 28, pressureHpa: 1010.6},
        ],
        GFS: [
          {time: '12:00', tempC: 32.1, windKt: 12, rainProb: 38, pressureHpa: 1009.1},
          {time: '15:00', tempC: 30.6, windKt: 15, rainProb: 72, pressureHpa: 1008.4},
          {time: '18:00', tempC: 26.9, windKt: 20, rainProb: 84, pressureHpa: 1007.9},
          {time: '21:00', tempC: 25.4, windKt: 13, rainProb: 61, pressureHpa: 1009.2},
          {time: '00:00', tempC: 24.7, windKt: 10, rainProb: 41, pressureHpa: 1010.0},
          {time: '03:00', tempC: 24.1, windKt: 8, rainProb: 29, pressureHpa: 1010.3},
          {time: '06:00', tempC: 25.9, windKt: 9, rainProb: 22, pressureHpa: 1010.9},
          {time: '09:00', tempC: 29.5, windKt: 11, rainProb: 26, pressureHpa: 1010.4},
        ],
        ICON: [
          {time: '12:00', tempC: 31.4, windKt: 10, rainProb: 45, pressureHpa: 1009.6},
          {time: '15:00', tempC: 29.8, windKt: 17, rainProb: 81, pressureHpa: 1008.0},
          {time: '18:00', tempC: 26.0, windKt: 24, rainProb: 92, pressureHpa: 1007.2},
          {time: '21:00', tempC: 24.8, windKt: 15, rainProb: 70, pressureHpa: 1008.8},
          {time: '00:00', tempC: 24.0, windKt: 9, rainProb: 48, pressureHpa: 1009.9},
          {time: '03:00', tempC: 23.6, windKt: 7, rainProb: 35, pressureHpa: 1010.2},
          {time: '06:00', tempC: 25.3, windKt: 8, rainProb: 25, pressureHpa: 1011.0},
          {time: '09:00', tempC: 28.9, windKt: 10, rainProb: 30, pressureHpa: 1010.5},
        ],
        BMKG: [
          {time: '12:00', tempC: 31.6, windKt: 12, rainProb: 48, pressureHpa: 1009.3},
          {time: '15:00', tempC: 29.4, windKt: 18, rainProb: 86, pressureHpa: 1007.8},
          {time: '18:00', tempC: 25.8, windKt: 25, rainProb: 94, pressureHpa: 1007.1},
          {time: '21:00', tempC: 24.9, windKt: 15, rainProb: 74, pressureHpa: 1008.9},
          {time: '00:00', tempC: 24.2, windKt: 10, rainProb: 52, pressureHpa: 1010.1},
          {time: '03:00', tempC: 23.7, windKt: 8, rainProb: 34, pressureHpa: 1010.5},
          {time: '06:00', tempC: 25.5, windKt: 8, rainProb: 27, pressureHpa: 1011.2},
          {time: '09:00', tempC: 29.0, windKt: 11, rainProb: 31, pressureHpa: 1010.7},
        ],
      },
    },
    {
      id: 'semarang',
      name: 'Kota Semarang',
      province: 'Jawa Tengah',
      coordinates: '06°59′S 110°25′E',
      lat: -6.983,
      lng: 110.417,
      elevationM: 12,
      currentTempC: 30.2,
      windKt: 14,
      windDir: 'Barat',
      rainProb: 74,
      pressureHpa: 1008.5,
      humidityPct: 79,
      models: {
        ECMWF: [
          {time: '12:00', tempC: 32.4, windKt: 12, rainProb: 35, pressureHpa: 1009.6},
          {time: '15:00', tempC: 30.2, windKt: 14, rainProb: 74, pressureHpa: 1008.5},
          {time: '18:00', tempC: 27.6, windKt: 16, rainProb: 80, pressureHpa: 1008.1},
          {time: '21:00', tempC: 26.2, windKt: 11, rainProb: 55, pressureHpa: 1009.4},
          {time: '00:00', tempC: 25.5, windKt: 8, rainProb: 38, pressureHpa: 1010.3},
          {time: '03:00', tempC: 24.9, windKt: 7, rainProb: 25, pressureHpa: 1010.6},
          {time: '06:00', tempC: 26.7, windKt: 8, rainProb: 20, pressureHpa: 1011.2},
          {time: '09:00', tempC: 30.4, windKt: 10, rainProb: 22, pressureHpa: 1010.8},
        ],
        GFS: [
          {time: '12:00', tempC: 32.8, windKt: 13, rainProb: 30, pressureHpa: 1009.4},
          {time: '15:00', tempC: 30.8, windKt: 15, rainProb: 68, pressureHpa: 1008.7},
          {time: '18:00', tempC: 28.0, windKt: 15, rainProb: 76, pressureHpa: 1008.3},
          {time: '21:00', tempC: 26.6, windKt: 10, rainProb: 52, pressureHpa: 1009.5},
          {time: '00:00', tempC: 25.8, windKt: 8, rainProb: 34, pressureHpa: 1010.1},
          {time: '03:00', tempC: 25.1, windKt: 7, rainProb: 22, pressureHpa: 1010.5},
          {time: '06:00', tempC: 27.0, windKt: 9, rainProb: 18, pressureHpa: 1011.0},
          {time: '09:00', tempC: 30.7, windKt: 11, rainProb: 21, pressureHpa: 1010.6},
        ],
        ICON: [
          {time: '12:00', tempC: 32.0, windKt: 11, rainProb: 38, pressureHpa: 1009.8},
          {time: '15:00', tempC: 29.9, windKt: 15, rainProb: 76, pressureHpa: 1008.4},
          {time: '18:00', tempC: 27.2, windKt: 17, rainProb: 82, pressureHpa: 1007.9},
          {time: '21:00', tempC: 25.9, windKt: 12, rainProb: 58, pressureHpa: 1009.2},
          {time: '00:00', tempC: 25.2, windKt: 9, rainProb: 40, pressureHpa: 1010.1},
          {time: '03:00', tempC: 24.7, windKt: 7, rainProb: 28, pressureHpa: 1010.4},
          {time: '06:00', tempC: 26.4, windKt: 8, rainProb: 21, pressureHpa: 1011.1},
          {time: '09:00', tempC: 30.1, windKt: 10, rainProb: 24, pressureHpa: 1010.7},
        ],
        BMKG: [
          {time: '12:00', tempC: 32.1, windKt: 12, rainProb: 40, pressureHpa: 1009.5},
          {time: '15:00', tempC: 30.0, windKt: 15, rainProb: 78, pressureHpa: 1008.4},
          {time: '18:00', tempC: 27.4, windKt: 18, rainProb: 84, pressureHpa: 1007.8},
          {time: '21:00', tempC: 26.0, windKt: 12, rainProb: 60, pressureHpa: 1009.3},
          {time: '00:00', tempC: 25.3, windKt: 9, rainProb: 42, pressureHpa: 1010.2},
          {time: '03:00', tempC: 24.8, windKt: 7, rainProb: 26, pressureHpa: 1010.5},
          {time: '06:00', tempC: 26.5, windKt: 8, rainProb: 20, pressureHpa: 1011.2},
          {time: '09:00', tempC: 30.2, windKt: 11, rainProb: 23, pressureHpa: 1010.8},
        ],
      },
    },
    {
      id: 'bandung',
      name: 'Kota Bandung',
      province: 'Jawa Barat',
      coordinates: '06°55′S 107°36′E',
      lat: -6.917,
      lng: 107.6,
      elevationM: 768,
      currentTempC: 23.6,
      windKt: 9,
      windDir: 'Barat Daya',
      rainProb: 79,
      pressureHpa: 1010.4,
      humidityPct: 86,
      models: {
        ECMWF: [
          {time: '12:00', tempC: 26.1, windKt: 8, rainProb: 52, pressureHpa: 1011.2},
          {time: '15:00', tempC: 23.6, windKt: 9, rainProb: 79, pressureHpa: 1010.4},
          {time: '18:00', tempC: 21.4, windKt: 10, rainProb: 82, pressureHpa: 1010.2},
          {time: '21:00', tempC: 20.1, windKt: 6, rainProb: 60, pressureHpa: 1011.4},
          {time: '00:00', tempC: 19.2, windKt: 5, rainProb: 38, pressureHpa: 1012.0},
          {time: '03:00', tempC: 18.6, windKt: 4, rainProb: 26, pressureHpa: 1012.1},
          {time: '06:00', tempC: 20.4, windKt: 5, rainProb: 20, pressureHpa: 1012.6},
          {time: '09:00', tempC: 24.3, windKt: 7, rainProb: 30, pressureHpa: 1012.1},
        ],
        GFS: [
          {time: '12:00', tempC: 26.5, windKt: 9, rainProb: 48, pressureHpa: 1011.0},
          {time: '15:00', tempC: 24.0, windKt: 10, rainProb: 74, pressureHpa: 1010.5},
          {time: '18:00', tempC: 21.8, windKt: 11, rainProb: 77, pressureHpa: 1010.3},
          {time: '21:00', tempC: 20.5, windKt: 7, rainProb: 54, pressureHpa: 1011.3},
          {time: '00:00', tempC: 19.5, windKt: 5, rainProb: 34, pressureHpa: 1011.9},
          {time: '03:00', tempC: 18.9, windKt: 5, rainProb: 22, pressureHpa: 1012.0},
          {time: '06:00', tempC: 20.8, windKt: 6, rainProb: 18, pressureHpa: 1012.5},
          {time: '09:00', tempC: 24.6, windKt: 8, rainProb: 28, pressureHpa: 1012.0},
        ],
        ICON: [
          {time: '12:00', tempC: 25.8, windKt: 8, rainProb: 55, pressureHpa: 1011.3},
          {time: '15:00', tempC: 23.3, windKt: 10, rainProb: 81, pressureHpa: 1010.3},
          {time: '18:00', tempC: 21.1, windKt: 10, rainProb: 84, pressureHpa: 1010.0},
          {time: '21:00', tempC: 19.8, windKt: 6, rainProb: 62, pressureHpa: 1011.2},
          {time: '00:00', tempC: 19.0, windKt: 5, rainProb: 40, pressureHpa: 1011.9},
          {time: '03:00', tempC: 18.4, windKt: 4, rainProb: 29, pressureHpa: 1012.0},
          {time: '06:00', tempC: 20.1, windKt: 5, rainProb: 22, pressureHpa: 1012.5},
          {time: '09:00', tempC: 24.0, windKt: 7, rainProb: 32, pressureHpa: 1012.0},
        ],
        BMKG: [
          {time: '12:00', tempC: 26.0, windKt: 9, rainProb: 56, pressureHpa: 1011.1},
          {time: '15:00', tempC: 23.5, windKt: 10, rainProb: 83, pressureHpa: 1010.2},
          {time: '18:00', tempC: 21.3, windKt: 11, rainProb: 85, pressureHpa: 1010.0},
          {time: '21:00', tempC: 20.0, windKt: 7, rainProb: 64, pressureHpa: 1011.3},
          {time: '00:00', tempC: 19.1, windKt: 5, rainProb: 41, pressureHpa: 1012.0},
          {time: '03:00', tempC: 18.5, windKt: 4, rainProb: 27, pressureHpa: 1012.2},
          {time: '06:00', tempC: 20.3, windKt: 5, rainProb: 21, pressureHpa: 1012.7},
          {time: '09:00', tempC: 24.1, windKt: 7, rainProb: 31, pressureHpa: 1012.2},
        ],
      },
    },
  ];

  var DATASET_CATALOG = [
    {
      id: 'copernicus-era5',
      provider: 'Copernicus Climate Data Store',
      title: 'Copernicus (ERA5)',
      summary:
        'Dataset reanalisis atmosfer global resolusi 0.25° per jam sejak 1940 untuk analisis iklim historis dan dinamika sinoptik.',
      variables: 'Suhu 2m, kelembapan, angin 10m (u/v), tekanan permukaan, presipitasi',
      format: 'NetCDF4 · GRIB2',
      resolution: '~0.25° · Per Jam',
      temporalRange: '1940 – Sekarang',
      access: 'Akun gratis + API key (.cdsapirc)',
      category: 'Reanalisis',
      logoPath: 'img/copernicus.png',
      sourceUrl: 'https://cds.climate.copernicus.eu',
      tutorialSteps: [
        {
          stepTitle: '1. Buat Akun Copernicus CDS',
          instruction:
            'Buka cds.climate.copernicus.eu lalu daftar akun gratis dan setujui Terms of Use untuk dataset ERA5.',
        },
        {
          stepTitle: '2. Salin Personal Access Token',
          instruction:
            'Masuk ke menu Profile Anda untuk menyalin URL endpoint dan API Key yang akan disimpan ke file ~/.cdsapirc.',
        },
        {
          stepTitle: '3. Pilih Variabel & Domain Wilayah',
          instruction:
            'Tentukan variabel (misal 10m_u_component_of_wind, total_precipitation) dan bounding box wilayah Indonesia [North, West, South, East].',
        },
        {
          stepTitle: '4. Unduh & Olah di Google Colab',
          instruction:
            'Gunakan pustaka cdsapi dan xarray pada skrip Google Colab untuk mengunduh format NetCDF lalu memvisualisasikannya.',
        },
      ],
      colabTitle: 'Google Colab · Unduh & Plot Angin 10m ERA5',
      colabSnippet: `!pip install -q cdsapi xarray netCDF4 matplotlib

import cdsapi, xarray as xr, matplotlib.pyplot as plt

# Simpan kredensial CDS Anda di ~/.cdsapirc sebelum menjalankan
c = cdsapi.Client()
c.retrieve(
    'reanalysis-era5-single-levels',
    {
        'product_type': 'reanalysis',
        'variable': ['10m_u_component_of_wind', '10m_v_component_of_wind', 'total_precipitation'],
        'year': '2026', 'month': '12', 'day': '01',
        'time': ['09:00', '12:00'],
        'area': [-5.5, 109.5, -8.5, 113.0], # Jawa Tengah & Blora
        'data_format': 'netcdf',
    },
    'era5_blora_20261201.nc'
)

ds = xr.open_dataset('era5_blora_20261201.nc')
(ds['tp'].isel(valid_time=0) * 1000).plot(cmap='Blues')
plt.title('Total Presipitasi ERA5 (mm) - 01 Des 2026')
plt.show()`,
    },
    {
      id: 'nasa-gpm-imerg',
      provider: 'NASA GES DISC',
      title: 'NASA GPM IMERG',
      summary:
        'Estimasi curah hujan berbasis konstelasi satelit Global Precipitation Measurement dengan resolusi tinggi tiap 30 menit.',
      variables: 'Presipitasi (mm/jam), estimasi intensitas hujan',
      format: 'HDF5 · NetCDF4',
      resolution: '~0.1° · 30 Menit',
      temporalRange: '2000 – Sekarang',
      access: 'Akun NASA Earthdata Login',
      category: 'Satelit',
      logoPath: 'img/gpm-imerg.png',
      sourceUrl: 'https://gpm.nasa.gov',
      tutorialSteps: [
        {
          stepTitle: '1. Registrasi NASA Earthdata',
          instruction:
            'Buat akun gratis di urs.earthdata.nasa.gov lalu aktifkan aplikasi "NASA GESDISC DATA ARCHIVE" di pengaturan akun.',
        },
        {
          stepTitle: '2. Pilih Produk IMERG',
          instruction:
            'Gunakan produk GPM_3IMERGHH (half-hourly) untuk analisis kejadian hujan lebat berdurasi singkat atau GPM_3IMERGM untuk bulanan.',
        },
        {
          stepTitle: '3. Autentikasi di Colab dengan earthaccess',
          instruction:
            'Paket Python earthaccess memudahkan login dan pencarian file HDF5 langsung tanpa mengunduh seluruh arsip global.',
        },
      ],
      colabTitle: 'Google Colab · Ekstrak Curah Hujan GPM IMERG',
      colabSnippet: `!pip install -q earthaccess xarray h5netcdf matplotlib

import earthaccess, xarray as xr, matplotlib.pyplot as plt

earthaccess.login() # Masukkan username & password NASA Earthdata
results = earthaccess.search_data(
    short_name='GPM_3IMERGHH',
    temporal=('2026-12-01 08:00', '2026-12-01 11:00'),
    bounding_box=(110.5, -7.8, 112.0, -6.5)
)

files = earthaccess.open(results[:2])
ds = xr.open_mfdataset(files, group='Grid')
rain = ds['precipitation'].isel(time=0).T
rain.plot(cmap='YlGnBu')
plt.title('Laju Presipitasi GPM IMERG (mm/jam)')
plt.show()`,
    },
    {
      id: 'chirps',
      provider: 'Climate Hazards Center · UCSB',
      title: 'CHIRPS',
      summary:
        'Gabungan citra satelit inframerah dan data stasiun penakar hujan untuk analisis curah hujan harian dan pemantauan kekeringan.',
      variables: 'Curah hujan daratan (mm/hari)',
      format: 'GeoTIFF · NetCDF',
      resolution: '~0.05° · Harian',
      temporalRange: '1981 – Sekarang',
      access: 'Terbuka (tanpa login)',
      category: 'Satelit',
      logoPath: 'img/chirps.png',
      sourceUrl: 'https://chc.ucsb.edu/data/chirps',
      tutorialSteps: [
        {
          stepTitle: '1. Akses Direktori Data Terbuka UCSB',
          instruction:
            'Kunjungi chc.ucsb.edu/data/chirps dan pilih versi CHIRPS v2.0 (global_daily atau indonesia/asia).',
        },
        {
          stepTitle: '2. Pilih Format NetCDF atau GeoTIFF',
          instruction:
            'Untuk analisis time-series multi-tahun di Python, pilih file NetCDF per tahun; untuk QGIS pilih GeoTIFF.',
        },
        {
          stepTitle: '3. Potong Wilayah Indonesia',
          instruction:
            'Gunakan metode .sel(latitude=slice(...), longitude=slice(...)) di xarray agar ukuran data ringan di Google Colab.',
        },
      ],
      colabTitle: 'Google Colab · Unduh & Potong CHIRPS Harian',
      colabSnippet: `!pip install -q xarray netCDF4 requests matplotlib

import requests, xarray as xr, matplotlib.pyplot as plt

url = "https://data.chc.ucsb.edu/products/CHIRPS-2.0/global_daily/netcdf/p05/chirps-v2.0.2025.days_p05.nc"
with requests.get(url, stream=True) as r:
    with open("chirps_2025.nc", "wb") as f:
        for chunk in r.iter_content(chunk_size=1024*1024):
            f.write(chunk)

ds = xr.open_dataset("chirps_2025.nc")
jawa = ds['precip'].sel(latitude=slice(-8.8, -5.8), longitude=slice(105.0, 114.5))
jawa.mean(dim='time').plot(cmap='viridis')
plt.title('Rata-rata Hujan Harian CHIRPS Pulau Jawa')
plt.show()`,
    },
    {
      id: 'nasa-merra2',
      provider: 'NASA GMAO · GES DISC',
      title: 'NASA MERRA-2',
      summary:
        'Reanalisis atmosfer modern NASA yang mengasimilasi observasi satelit dan parameter aerosol untuk studi iklim & kualitas udara.',
      variables: 'Suhu, angin, uap air, ketebalan optik aerosol (AOD)',
      format: 'NetCDF4',
      resolution: '~0.5° × 0.625° · Per Jam',
      temporalRange: '1980 – Sekarang',
      access: 'Akun NASA Earthdata',
      category: 'Reanalisis',
      logoPath: '',
      sourceUrl: 'https://disc.gsfc.nasa.gov',
      tutorialSteps: [
        {
          stepTitle: '1. Gunakan Akun Earthdata yang Sama',
          instruction:
            'MERRA-2 berada di portal GES DISC NASA sehingga memakai akun Earthdata Login yang sama dengan GPM IMERG.',
        },
        {
          stepTitle: '2. Kenali Kode Koleksi (Short Name)',
          instruction:
            'Gunakan M2T1NXSLV untuk variabel permukaan per jam (suhu 2m, angin) atau M2T1NXAER untuk aerosol.',
        },
        {
          stepTitle: '3. Buka Langsung via Stream di Colab',
          instruction:
            'Pustaka earthaccess memungkinkan pembacaan langsung ke xarray tanpa mengunduh file besar ke drive.',
        },
      ],
      colabTitle: 'Google Colab · Baca Data Permukaan MERRA-2',
      colabSnippet: `!pip install -q earthaccess xarray netCDF4 matplotlib

import earthaccess, xarray as xr

earthaccess.login()
results = earthaccess.search_data(
    short_name='M2T1NXSLV',
    temporal=('2026-12-01', '2026-12-01'),
)
files = earthaccess.open(results[:1])
ds = xr.open_mfdataset(files)
t2m_jawa = (ds['T2M'].sel(lat=slice(-9, -5), lon=slice(105, 115)) - 273.15)
print(t2m_jawa.mean(dim='time'))`,
    },
    {
      id: 'noaa-gfs',
      provider: 'NOAA NCEP',
      title: 'NOAA GFS',
      summary:
        'Model prakiraan cuaca numerik global dari NCEP NOAA yang terbit 4 siklus per hari (00, 06, 12, 18 UTC) secara terbuka.',
      variables: 'Hampir semua variabel atmosfer (suhu, CAPE, angin, curah hujan)',
      format: 'GRIB2 · OPeNDAP',
      resolution: '0.25° · 4×/Hari',
      temporalRange: 'Real-Time +16 Hari',
      access: 'Terbuka (NOMADS / AWS)',
      category: 'Model NWP',
      logoPath: 'img/noaa-gfs.jfif',
      sourceUrl: 'https://nco.ncep.noaa.gov',
      tutorialSteps: [
        {
          stepTitle: '1. Pilih Siklus Run Model (UTC)',
          instruction:
            'Model GFS dijalankan setiap 00, 06, 12, dan 18 UTC (WIB = UTC + 7 jam).',
        },
        {
          stepTitle: '2. Gunakan OPeNDAP atau AWS S3',
          instruction:
            'Melalui server NOMADS OPeNDAP atau bucket AWS Open Data, Anda dapat mengambil subset wilayah Jawa langsung tanpa mengunduh GRIB penuh.',
        },
        {
          stepTitle: '3. Konversi & Plot di Colab',
          instruction:
            'Gunakan xarray + cfgrib (untuk file GRIB2) atau langsung akses NetCDF melalui OPeNDAP URL.',
        },
      ],
      colabTitle: 'Google Colab · Akses Prakiraan GFS via OPeNDAP',
      colabSnippet: `!pip install -q xarray netCDF4 matplotlib

import xarray as xr, matplotlib.pyplot as plt

# Contoh akses OPeNDAP NOAA NOMADS (sesuaikan tanggal YYYYMMDD & siklus 00/06/12/18)
url = "https://nomads.ncep.noaa.gov/dods/gfs_0p25/gfs20261201/gfs_0p25_12z"
ds = xr.open_dataset(url)

# Ambil suhu 2m wilayah Jawa pada langkah waktu pertama (konversi K -> °C)
t2m = ds['tmp2m'].isel(time=0).sel(lat=slice(-9, -5), lon=slice(105, 115)) - 273.15
t2m.plot(cmap='coolwarm')
plt.title('Prakiraan Suhu 2m NOAA GFS (°C)')
plt.show()`,
    },
    {
      id: 'ecmwf-open-data',
      provider: 'ECMWF',
      title: 'ECMWF Open Data',
      summary:
        'Luaran prakiraan cuaca numerik resolusi 0.25° dari European Centre for Medium-Range Weather Forecasts secara gratis dan terbuka.',
      variables: 'Suhu 2m, angin 10m, tekanan permukaan laut (MSL), geopotensial 500 hPa',
      format: 'GRIB2',
      resolution: '0.25° · 4×/Hari',
      temporalRange: 'Real-Time +10 Hari',
      access: 'Terbuka (tanpa API key)',
      category: 'Model NWP',
      logoPath: 'img/ecmwf.png',
      sourceUrl: 'https://www.ecmwf.int',
      tutorialSteps: [
        {
          stepTitle: '1. Instal Pustaka ecmwf-opendata',
          instruction:
            'ECMWF menyediakan paket Python resmi ecmwf-opendata yang tidak memerlukan login atau token.',
        },
        {
          stepTitle: '2. Tentukan Parameter & Langkah Jam',
          instruction:
            'Pilih parameter seperti 2t (suhu 2m), 10u/10v (angin), msl (tekanan), serta step prakiraan (0, 3, 6, ..., 72 jam).',
        },
        {
          stepTitle: '3. Baca GRIB2 dengan cfgrib',
          instruction:
            'Setelah file .grib2 diunduh di Colab, buka dengan xr.open_dataset(file, engine="cfgrib") untuk plotting.',
        },
      ],
      colabTitle: 'Google Colab · Unduh Prakiraan ECMWF Open Data',
      colabSnippet: `!pip install -q ecmwf-opendata xarray cfgrib eccodes matplotlib

from ecmwf.opendata import Client
import xarray as xr, matplotlib.pyplot as plt

client = Client(source="ecmwf")
client.retrieve(
    step=24,
    type="fc",
    param=["2t", "msl"],
    target="ecmwf_fc_24h.grib2"
)

ds = xr.open_dataset("ecmwf_fc_24h.grib2", engine="cfgrib",
                     filter_by_keys={'shortName': '2t'})
t2m_id = (ds['t2m'].sel(latitude=slice(-5, -9), longitude=slice(105, 115)) - 273.15)
t2m_id.plot(cmap='RdYlBu_r')
plt.title('Prakiraan Suhu 2m ECMWF (+24 jam)')
plt.show()`,
    },
    {
      id: 'jma-himawari',
      provider: 'JMA · JAXA P-Tree System',
      title: 'JMA Himawari',
      summary:
        'Citra satelit geostasioner Himawari-8/9 wilayah Asia-Pasifik dan Indonesia setiap 10 menit untuk memantau pertumbuhan awan konvektif.',
      variables: 'Kanal Visible, Inframerah (IR1/IR2), Water Vapor (WV)',
      format: 'NetCDF · HSD',
      resolution: 'Asia-Pasifik · 10 Menit',
      temporalRange: '2015 – Sekarang',
      access: 'Registrasi gratis JAXA P-Tree (FTP/SFTP)',
      category: 'Satelit',
      logoPath: 'img/file-zilla.png',
      sourceUrl: 'https://www.eorc.jaxa.jp/ptree',
      tutorialSteps: [
        {
          stepTitle: '1. Daftar Akun JAXA P-Tree',
          instruction:
            'Kunjungi eorc.jaxa.jp/ptree dan ajukan registrasi pengguna riset untuk memperoleh username dan password FTP.',
        },
        {
          stepTitle: '2. Unduh via FileZilla atau Python ftplib',
          instruction:
            'Hubungkan ke ftp.ptree.jaxa.jp (atau akses folder /jma/netcdf/) untuk mengambil file NetCDF setiap 10 menit.',
        },
        {
          stepTitle: '3. Plot Suhu Kecerahan Awan (Band 13 IR)',
          instruction:
            'Di Google Colab, buka variabel tbb_13 (Kelvin) dan tandai nilai rendah (< 220 K) sebagai puncak awan Cumulonimbus dingin.',
        },
      ],
      colabTitle: 'Google Colab · Unduh & Plot Kanal IR Himawari',
      colabSnippet: `!pip install -q xarray netCDF4 matplotlib

from ftplib import FTP
import xarray as xr, matplotlib.pyplot as plt

# Contoh koneksi ke JAXA P-Tree FTP (isi kredensial akun JAXA Anda)
ftp = FTP("ftp.ptree.jaxa.jp")
ftp.login(user="USER_JAXA", passwd="PASSWORD_JAXA")
ftp.cwd("/jma/netcdf/202612/01")

filename = "NC_H09_20261201_0900_R21_FLDK.02401_02401.nc"
with open(filename, "wb") as f:
    ftp.retrbinary(f"RETR {filename}", f.write)
ftp.quit()

ds = xr.open_dataset(filename)
ir = ds['tbb_13'].sel(latitude=slice(-5, -9), longitude=slice(105, 115))
ir.plot(cmap='Greys')
plt.title('Suhu Kecerahan Puncak Awan Himawari-9 Band 13 (K)')
plt.show()`,
    },
    {
      id: 'bmkg-data-online',
      provider: 'BMKG Indonesia',
      title: 'BMKG Data Online / Open Data',
      summary:
        'Observasi sinoptik harian stasiun meteorologi BMKG serta API prakiraan cuaca terbuka tingkat kecamatan/kelurahan se-Indonesia.',
      variables: 'Suhu udara, curah hujan, angin, kelembapan relatif, deskripsi cuaca',
      format: 'JSON · CSV · XLSX',
      resolution: 'Stasiun & Kecamatan Indonesia',
      temporalRange: 'Historis & Real-Time +3 Hari',
      access: 'Open Data API gratis · Data Online perlu akun',
      category: 'Observasi & API',
      logoPath: 'img/bmkg.png',
      sourceUrl: 'https://dataonline.bmkg.go.id',
      tutorialSteps: [
        {
          stepTitle: '1. Bedakan Data Online & API Terbuka',
          instruction:
            'Untuk data historis stasiun (CSV/Excel), login di dataonline.bmkg.go.id. Untuk prakiraan real-time JSON, gunakan api.bmkg.go.id tanpa login.',
        },
        {
          stepTitle: '2. Cari Kode Wilayah adm4',
          instruction:
            'Kode adm4 merujuk pada kode desa/kelurahan Kemendagri (misalnya 33.16.09.1001 untuk wilayah Kab. Blora).',
        },
        {
          stepTitle: '3. Parsing JSON ke Pandas DataFrame',
          instruction:
            'Gunakan pustaka requests dan pandas di Google Colab untuk mengubah respon JSON BMKG menjadi tabel siap grafik.',
        },
      ],
      colabTitle: 'Google Colab · Ambil Prakiraan Terbuka BMKG JSON',
      colabSnippet: `!pip install -q requests pandas matplotlib

import requests, pandas as pd, matplotlib.pyplot as plt

# Kode adm4 wilayah Kab. Blora, Jawa Tengah
url = "https://api.bmkg.go.id/publik/prakiraan-cuaca?adm4=33.16.09.1001"
data = requests.get(url, timeout=15).json()

records = []
for slot in data["data"][0]["cuaca"]:
    records.extend(slot)

df = pd.DataFrame(records)[["local_datetime", "t", "hu", "ws", "wd", "weather_desc"]]
print(df.head(8))

df.plot(x="local_datetime", y="t", kind="line", marker="o", legend=False)
plt.xticks(rotation=45)
plt.title("Prakiraan Suhu Udara BMKG Kab. Blora (°C)")
plt.tight_layout()
plt.show()`,
    },
    {
      id: 'open-meteo',
      provider: 'Open-Meteo API',
      title: 'Open-Meteo',
      summary:
        'Agregator API meteorologi gratis tanpa API key yang menggabungkan model ECMWF, GFS, ICON, serta arsip cuaca historis ERA5.',
      variables: 'Cuaca historis & prakiraan (suhu, hujan, angin, radiasi, tekanan)',
      format: 'JSON · CSV',
      resolution: '1–25 km · Per Jam',
      temporalRange: '1940 – +16 Hari',
      access: 'API gratis, tanpa API key',
      category: 'Observasi & API',
      logoPath: 'img/open-meteo.png',
      sourceUrl: 'https://open-meteo.com',
      tutorialSteps: [
        {
          stepTitle: '1. Tentukan Koordinat Lintang & Bujur',
          instruction:
            'Siapkan koordinat lokasi riset Anda (misalnya Kab. Blora: latitude=-6.968, longitude=111.418).',
        },
        {
          stepTitle: '2. Pilih Endpoint Forecast atau Archive',
          instruction:
            'Gunakan v1/forecast untuk prakiraan multi-model atau archive-api.open-meteo.com/v1/archive untuk data historis.',
        },
        {
          stepTitle: '3. Panggil API dari Google Colab',
          instruction:
            'Cukup gunakan requests.get() tanpa API key untuk langsung memperoleh data per jam dalam format JSON.',
        },
      ],
      colabTitle: 'Google Colab · Ambil Data Multi-Model Open-Meteo',
      colabSnippet: `!pip install -q requests pandas matplotlib

import requests, pandas as pd, matplotlib.pyplot as plt

params = {
    "latitude": -6.968,
    "longitude": 111.418,
    "hourly": "temperature_2m,precipitation_probability,wind_speed_10m",
    "timezone": "Asia/Jakarta"
}
resp = requests.get("https://api.open-meteo.com/v1/forecast", params=params, timeout=15).json()
df = pd.DataFrame(resp["hourly"])
print(df.head())

df.iloc[:24].plot(x="time", y="temperature_2m", title="Suhu 2m Open-Meteo (Kab. Blora)")
plt.xticks(rotation=45)
plt.tight_layout()
plt.show()`,
    },
  ];

  // Anggota Kelompok 7 SIMET — HANYA Nama dan NIM (tanpa peran / andil web)
  var TEAM_MEMBERS = [
    {id: 'dev-1', name: 'Candya Juni Wirautami', nim: '12824035', initials: 'CJ', photo: 'img/candya.jpeg'},
    {id: 'dev-2', name: 'Azkia Nayla', nim: '12824036', initials: 'AN', photo: 'img/azkia.png'},
    {id: 'dev-3', name: 'Darrel Aswa Ramadhan', nim: '12824037', initials: 'DA', photo: 'img/darrel.jpeg'},
    {id: 'dev-4', name: 'Trinity W F Paendong', nim: '12824039', initials: 'TP', photo: 'img/nity.jpeg'},
    {id: 'dev-5', name: 'Zahira Viola Alyadhieta', nim: '12824040', initials: 'ZV', photo: 'img/viola.jpg'},
    {id: 'dev-6', name: 'Keisha Emelia Isabel', nim: '12824041', initials: 'KE', photo: 'img/keisha.jpeg'},
    {id: 'dev-7', name: 'Joy Rachel S. Sinaga', nim: '12824066', initials: 'JR', photo: 'img/joy.jpeg'},
  ];

  var BLORA_PHENOMENON = {
    location: 'Kabupaten Blora, Jawa Tengah',
    timestamp: '01 Des 2026 · 16:15 WIB (Sore)',
    severity: 'Siaga Cuaca Ekstrem',
    headline: 'Angin Kencang & Hujan Lebat Disertai Pohon Tumbang di Kabupaten Blora',
    summary:
      'Pertumbuhan awan konvektif Cumulonimbus yang cepat pada sore hari memicu hujan intensitas lebat dan hembusan angin kencang (downburst lokal), mengakibatkan sejumlah pohon tumbang serta gangguan arus transportasi di koridor jalan utama Kabupaten Blora.',
    impacts: [
      'Hembusan angin kencang sesaat terpantau mencapai 24–28 knot',
      'Curah hujan berintensitas lebat dalam durasi singkat (15:45–17:10 WIB)',
      'Pohon tumbang di beberapa ruas jalan penghubung antarkecamatan',
      'Gangguan transportasi darat akibat jarak pandang menurun dan hambatan badan jalan',
    ],
    timeline: [
      {
        timeWib: '14:30 WIB',
        phase: 'Pemanasan Permukaan & Konvergensi',
        detail:
          'Suhu permukaan mencapai 31.6°C dengan kelembapan relatif tinggi (>78%), mendukung labilitas atmosfer kuat di Jawa Tengah bagian timur.',
        tempC: '31.6 °C',
        windKt: '11 kt',
        rainRate: '0 mm/jam',
      },
      {
        timeWib: '15:45 WIB',
        phase: 'Fase Matang Sel Cumulonimbus',
        detail:
          'Citra satelit Himawari dan model resolusi tinggi menunjukkan puncak awan dingin berkembang cepat di atas wilayah Kabupaten Blora.',
        tempC: '29.4 °C',
        windKt: '18 kt',
        rainRate: '18 mm/jam',
      },
      {
        timeWib: '16:15 WIB',
        phase: 'Puncak Angin Kencang & Hujan Lebat',
        detail:
          'Terjadi hujan lebat dan hembusan angin kencang yang menyebabkan pohon tumbang serta gangguan transportasi lokal.',
        tempC: '26.2 °C',
        windKt: '25 kt',
        rainRate: '42 mm/jam',
      },
      {
        timeWib: '17:30 WIB',
        phase: 'Fase Peluruhan & Stabilisasi',
        detail:
          'Intensitas hujan menurun menjadi hujan ringan, suhu udara turun hingga 25.8°C, dan kondisi berangsur kondusif.',
        tempC: '25.8 °C',
        windKt: '12 kt',
        rainRate: '4 mm/jam',
      },
    ],
  };

  var SEARCH_INDEX = [
    {
      id: 'search-blora-alert',
      title: 'Cuaca Ekstrem Kab. Blora (01 Des 2026)',
      subtitle: 'Angin kencang, hujan lebat, pohon tumbang, gangguan transportasi',
      category: 'Fenomena Terkini',
      href: 'FenomenaTerkini.html',
    },
  ]
    .concat(
      DATASET_CATALOG.map(function (ds) {
        return {
          id: 'search-ds-' + ds.id,
          title: ds.title + ' — ' + ds.provider,
          subtitle: ds.category + ' · ' + ds.resolution + ' · Tutorial & Colab',
          category: 'Library Data',
          href: 'LibraryData.html?dataset=' + encodeURIComponent(ds.id),
        };
      }),
    )
    .concat(
      STATIONS.map(function (s) {
        return {
          id: 'search-station-' + s.id,
          title: 'Prakiraan Ensemble ' + s.name,
          subtitle: s.province + ' · ECMWF, GFS, ICON, BMKG · ' + s.currentTempC.toFixed(1) + '°C',
          category: 'Cuaca Terkini',
          href: 'CuacaTerkini.html?station=' + encodeURIComponent(s.id),
        };
      }),
    )
    .concat([
      {
        id: 'search-team',
        title: 'Kelompok 7 SIMET — Tentang Kami',
        subtitle: 'Daftar nama dan NIM pengembang Meteo Vault',
        category: 'Tentang Kami',
        href: 'TentangKami.html',
      },
      {
        id: 'search-profil',
        title: 'Profil & Pencarian Utama Portal',
        subtitle: 'Identitas Meteo Vault dan akses cepat portal',
        category: 'Profil Portal',
        href: 'timlogo.html',
      },
    ]);

  /* --------------------------------------------------------------------------
   * 2. FUNGSI UMUM (ESCAPE HTML, NAVBAR MOBILE, PENCARIAN, CHART.JS, CLOUD SQL)
   * ------------------------------------------------------------------------ */
  var activeCharts = {};

  function getCssVar(name, fallback) {
    if (typeof window === 'undefined' || !document.documentElement) return fallback;
    var val = window.getComputedStyle(document.documentElement).getPropertyValue(name);
    return val && val.trim() ? val.trim() : fallback;
  }

  function escapeHtml(text) {
    return String(text == null ? '' : text)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function initNavbarMobile() {
    var menuBtn = document.getElementById('mobileMenuBtn');
    var sidebar = document.getElementById('mobileDrawer');
    var backdrop = document.getElementById('sidebarBackdrop');
    var closeBtn = document.getElementById('sidebarCloseBtn');
    if (!menuBtn || !sidebar) return;

    var openIcon = document.getElementById('menuIconOpen');
    var closeIcon = document.getElementById('menuIconClose');

    function setSidebarOpen(shouldOpen) {
      if (shouldOpen) {
        sidebar.classList.add('open');
        sidebar.classList.remove('hidden');
        sidebar.setAttribute('aria-hidden', 'false');
        if (backdrop) backdrop.classList.remove('hidden');
        menuBtn.setAttribute('aria-expanded', 'true');
        if (openIcon) openIcon.classList.add('hidden');
        if (closeIcon) closeIcon.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
      } else {
        sidebar.classList.remove('open');
        sidebar.setAttribute('aria-hidden', 'true');
        if (backdrop) backdrop.classList.add('hidden');
        menuBtn.setAttribute('aria-expanded', 'false');
        if (openIcon) openIcon.classList.remove('hidden');
        if (closeIcon) closeIcon.classList.add('hidden');
        document.body.style.overflow = '';
      }
    }

    menuBtn.addEventListener('click', function () {
      var isOpen = sidebar.classList.contains('open');
      setSidebarOpen(!isOpen);
    });

    if (closeBtn) {
      closeBtn.addEventListener('click', function () {
        setSidebarOpen(false);
      });
    }

    if (backdrop) {
      backdrop.addEventListener('click', function () {
        setSidebarOpen(false);
      });
    }

    sidebar.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        setSidebarOpen(false);
      });
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && sidebar.classList.contains('open')) {
        setSidebarOpen(false);
      }
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth >= 1024 && sidebar.classList.contains('open')) {
        setSidebarOpen(false);
      }
    });

    initSearchBox({
      formId: 'sidebarSearchForm',
      inputId: 'sidebarSearchInput',
      clearBtnId: 'sidebarSearchClear',
      dropdownId: 'sidebarSearchDropdown',
    });
  }

  function hydrateAdvisoryFromPortalData() {
    fetch('/api/portal-data')
      .then(function (resp) {
        return resp.ok ? resp.json() : null;
      })
      .then(function (data) {
        if (!data) return;
        window.__SIMET_PORTAL_DATA = data;
        window.dispatchEvent(new CustomEvent('simet:portal-data', {detail: data}));

        if (Array.isArray(data.phenomena) && data.phenomena.length > 0) {
          var latest = data.phenomena[0];
          var tsEl = document.getElementById('advisoryTimestamp');
          var titleEl = document.getElementById('advisoryTitle');
          var locEl = document.getElementById('advisoryLocation');
          if (tsEl && latest.waktuKejadian) tsEl.textContent = latest.waktuKejadian;
          if (titleEl && latest.judul) titleEl.textContent = latest.judul;
          if (locEl && latest.lokasi) locEl.textContent = latest.lokasi;
        }
      })
      .catch(function () {
        // Fallback otomatis ke konten default halaman
      });
  }

  function initSearchBox(opts) {
    var input = document.getElementById(opts.inputId);
    var dropdown = document.getElementById(opts.dropdownId);
    var clearBtn = opts.clearBtnId ? document.getElementById(opts.clearBtnId) : null;
    var form = opts.formId ? document.getElementById(opts.formId) : null;
    if (!input || !dropdown) return;

    function getMatches(raw) {
      var q = raw.trim().toLowerCase();
      if (!q) return [];
      return SEARCH_INDEX.filter(function (entry) {
        return (
          entry.title.toLowerCase().includes(q) ||
          entry.subtitle.toLowerCase().includes(q) ||
          entry.category.toLowerCase().includes(q)
        );
      }).slice(0, 6);
    }

    function renderDropdown() {
      var raw = input.value;
      var trimmed = raw.trim();

      if (clearBtn) {
        if (raw) clearBtn.classList.remove('hidden');
        else clearBtn.classList.add('hidden');
      }

      if (!trimmed) {
        dropdown.classList.add('hidden');
        dropdown.innerHTML = '';
        return;
      }

      var matches = getMatches(raw);
      dropdown.classList.remove('hidden');

      if (matches.length === 0) {
        dropdown.innerHTML =
          '<p class="search-empty">Tidak ada hasil untuk &ldquo;' +
          escapeHtml(raw) +
          '&rdquo;. Coba kata kunci seperti <span class="mono">ERA5</span>, <span class="mono">Himawari</span>, atau <span class="mono">Blora</span>.</p>';
        return;
      }

      var html = '<ul>';
      matches.forEach(function (item) {
        html +=
          '<li>' +
          '<a href="' +
          escapeHtml(item.href) +
          '" class="search-result-item">' +
          '<div>' +
          '<p class="search-result-title">' +
          escapeHtml(item.title) +
          '</p>' +
          '<p class="search-result-sub">' +
          escapeHtml(item.subtitle) +
          '</p>' +
          '</div>' +
          '<span class="search-result-cat">' +
          escapeHtml(item.category) +
          ' &rarr;</span>' +
          '</a>' +
          '</li>';
      });
      html += '</ul>';
      dropdown.innerHTML = html;
    }

    input.addEventListener('input', renderDropdown);

    if (clearBtn) {
      clearBtn.addEventListener('click', function () {
        input.value = '';
        renderDropdown();
        input.focus();
      });
    }

    if (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var matches = getMatches(input.value);
        if (matches.length > 0) {
          window.location.href = matches[0].href;
        }
      });
    }

    document.addEventListener('click', function (e) {
      if (!dropdown.contains(e.target) && e.target !== input) {
        dropdown.classList.add('hidden');
      }
    });
  }

  function renderEnsembleChart(canvasId, series, opts) {
    var canvas = document.getElementById(canvasId);
    if (!canvas || typeof window.Chart === 'undefined') return;

    if (activeCharts[canvasId]) {
      activeCharts[canvasId].destroy();
    }

    var labels = series.map(function (d) {
      return d.time;
    });
    var temps = series.map(function (d) {
      return d.tempC;
    });
    var rainProbs = series.map(function (d) {
      return d.rainProb;
    });

    var statusEl = opts && opts.statusElId ? document.getElementById(opts.statusElId) : null;

    var tempColor = getCssVar('--chart-temp-color', '#1D4ED8');
    var rainColor = getCssVar('--chart-rain-color', '#0284C7');
    var rainFillTop = getCssVar('--chart-rain-fill-top', 'rgba(2, 132, 199, 0.22)');
    var rainFillBottom = getCssVar('--chart-rain-fill-bottom', 'rgba(2, 132, 199, 0.01)');
    var whiteBorder = getCssVar('--bg-white', '#FFFFFF');
    var tickColor = getCssVar('--chart-tick-color', '#64748b');
    var gridColor = getCssVar('--chart-grid-color', '#E2E8F0');
    var bodyColor = getCssVar('--ink-body', '#334155');
    var softColor = getCssVar('--ink-soft', '#94a3b8');
    var monoFont = getCssVar('--font-mono', "'IBM Plex Mono', monospace");

    var ctx = canvas.getContext('2d');
    var gradient = ctx.createLinearGradient(0, 0, 0, canvas.height || 220);
    gradient.addColorStop(0, rainFillTop);
    gradient.addColorStop(1, rainFillBottom);

    activeCharts[canvasId] = new window.Chart(ctx, {
      type: 'line',
      data: {
        labels: labels,
        datasets: [
          {
            label: 'Suhu (°C)',
            data: temps,
            yAxisID: 'yTemp',
            borderColor: tempColor,
            backgroundColor: tempColor,
            borderWidth: 2.5,
            tension: 0.3,
            pointRadius: 3.5,
            pointHoverRadius: 5.5,
            pointBackgroundColor: tempColor,
            pointBorderColor: whiteBorder,
            pointBorderWidth: 1.5,
          },
          {
            label: 'Peluang Hujan (%)',
            data: rainProbs,
            yAxisID: 'yRain',
            borderColor: rainColor,
            backgroundColor: gradient,
            fill: true,
            borderWidth: 2,
            borderDash: [5, 4],
            tension: 0.3,
            pointRadius: 2.5,
            pointHoverRadius: 4.5,
            pointBackgroundColor: rainColor,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        interaction: {
          mode: 'index',
          intersect: false,
        },
        plugins: {
          legend: {
            display: false,
          },
          tooltip: {
            callbacks: {
              afterBody: function (items) {
                var idx = items[0] ? items[0].dataIndex : -1;
                if (idx >= 0 && series[idx]) {
                  return (
                    'Angin: ' +
                    series[idx].windKt +
                    ' kt · Tekanan: ' +
                    series[idx].pressureHpa.toFixed(1) +
                    ' hPa'
                  );
                }
                return '';
              },
            },
          },
        },
        onHover: function (_event, elements) {
          if (!statusEl) return;
          if (elements && elements.length > 0) {
            var point = series[elements[0].index];
            if (point) {
              statusEl.textContent =
                point.time +
                ' WIB · ' +
                point.tempC.toFixed(1) +
                '°C · ' +
                point.rainProb +
                '% hujan · ' +
                point.windKt +
                ' kt';
              statusEl.style.color = bodyColor;
              return;
            }
          }
          statusEl.textContent = 'Arahkan kursor ke grafik untuk detail';
          statusEl.style.color = softColor;
        },
        scales: {
          x: {
            grid: {
              display: false,
            },
            ticks: {
              font: {
                family: monoFont,
                size: 11,
              },
              color: tickColor,
            },
          },
          yTemp: {
            type: 'linear',
            position: 'left',
            grid: {
              color: gridColor,
            },
            ticks: {
              callback: function (val) {
                return val + '°';
              },
              font: {
                family: monoFont,
                size: 10,
              },
              color: tickColor,
            },
          },
          yRain: {
            type: 'linear',
            position: 'right',
            min: 0,
            max: 100,
            grid: {
              drawOnChartArea: false,
            },
            ticks: {
              stepSize: 50,
              callback: function (val) {
                return val + '%';
              },
              font: {
                family: monoFont,
                size: 10,
              },
              color: tickColor,
            },
          },
        },
      },
    });
  }

  /* --------------------------------------------------------------------------
   * 3. AUTENTIKASI GOOGLE (FIREBASE WEB SDK VIA DYNAMIC ESM IMPORT)
   * ------------------------------------------------------------------------ */
  var authInstance = null;
  var googleProvider = null;
  var firebaseAuthMod = null;
  var authInitPromise = null;
  var signingIn = false;

  var authState = {
    user: null,
    token: null,
    profile: null,
    ready: false,
  };

  function updateNavAuthLabel(user) {
    var label = user ? 'Akun Anggota' : 'Daftar';
    var cta = document.getElementById('navAuthCta');
    var sidebarCta = document.getElementById('sidebarAuthCta');
    if (cta) cta.textContent = label;
    if (sidebarCta) sidebarCta.textContent = label;
  }

  function broadcastAuth() {
    window.dispatchEvent(
      new CustomEvent('simet:auth-changed', {
        detail: {
          user: authState.user,
          token: authState.token,
          profile: authState.profile,
          ready: authState.ready,
        },
      }),
    );
  }

  function loadLocalProfile(uid) {
    try {
      var raw = window.localStorage.getItem('simet_profile_' + uid);
      return raw ? JSON.parse(raw) : null;
    } catch (_e) {
      return null;
    }
  }

  function saveLocalProfile(uid, profile) {
    try {
      window.localStorage.setItem('simet_profile_' + uid, JSON.stringify(profile));
    } catch (_e) {
      // Abaikan jika storage diblokir browser
    }
  }

  function loadFirebasePublicConfig() {
    return fetch('/api/firebase-public-config')
      .then(function (resp) {
        if (!resp.ok) throw new Error('Backend config tidak tersedia');
        return resp.json();
      })
      .catch(function () {
        return fetch('firebase-applet-config.json').then(function (resp) {
          if (!resp.ok) throw new Error('Konfigurasi autentikasi belum tersedia.');
          return resp.json();
        });
      });
  }

  function ensureAuthInitialized() {
    if (authInitPromise) return authInitPromise;

    authInitPromise = Promise.all([
      loadFirebasePublicConfig(),
      import('https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js'),
      import('https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js'),
    ])
      .then(function (results) {
        var config = results[0];
        var appMod = results[1];
        firebaseAuthMod = results[2];

        var app = appMod.getApps().length ? appMod.getApps()[0] : appMod.initializeApp(config);
        authInstance = firebaseAuthMod.getAuth(app);
        googleProvider = new firebaseAuthMod.GoogleAuthProvider();
        googleProvider.setCustomParameters({prompt: 'select_account'});

        firebaseAuthMod.onAuthStateChanged(authInstance, function (firebaseUser) {
          if (!firebaseUser) {
            authState.user = null;
            authState.token = null;
            authState.profile = null;
            authState.ready = true;
            updateNavAuthLabel(null);
            broadcastAuth();
            return;
          }

          authState.user = firebaseUser;
          updateNavAuthLabel(firebaseUser);
          firebaseUser
            .getIdToken()
            .then(function (token) {
              authState.token = token;
              return fetch('/api/me', {
                headers: {Authorization: 'Bearer ' + token},
              });
            })
            .then(function (meResp) {
              if (meResp && meResp.ok) return meResp.json();
              return {user: loadLocalProfile(firebaseUser.uid)};
            })
            .then(function (data) {
              authState.profile = (data && data.user) || loadLocalProfile(firebaseUser.uid);
              authState.ready = true;
              broadcastAuth();
            })
            .catch(function () {
              authState.profile = loadLocalProfile(firebaseUser.uid);
              authState.ready = true;
              broadcastAuth();
            });
        });

        return authInstance;
      })
      .catch(function (err) {
        authInitPromise = null;
        throw err;
      });

    return authInitPromise;
  }

  function signInWithGoogle() {
    if (signingIn) return Promise.resolve({error: ''});
    signingIn = true;

    return ensureAuthInitialized()
      .then(function () {
        return firebaseAuthMod.signInWithPopup(authInstance, googleProvider);
      })
      .then(function (result) {
        authState.user = result.user;
        updateNavAuthLabel(result.user);
        return result.user.getIdToken().then(function (token) {
          authState.token = token;
          return fetch('/api/me', {
            headers: {Authorization: 'Bearer ' + token},
          })
            .then(function (r) {
              return r.ok ? r.json() : {user: loadLocalProfile(result.user.uid)};
            })
            .catch(function () {
              return {user: loadLocalProfile(result.user.uid)};
            })
            .then(function (data) {
              authState.profile = (data && data.user) || loadLocalProfile(result.user.uid);
              authState.ready = true;
              broadcastAuth();
              return {user: result.user, token: token, profile: authState.profile, error: ''};
            });
        });
      })
      .catch(function (err) {
        var code = err && err.code ? err.code : '';
        if (code === 'auth/popup-closed-by-user' || code === 'auth/cancelled-popup-request') {
          return {
            error:
              'Jendela masuk Google ditutup sebelum proses selesai. Silakan klik tombol masuk kembali untuk melanjutkan.',
          };
        }
        if (code === 'auth/popup-blocked') {
          return {
            error:
              'Popup masuk Google diblokir oleh browser. Mohon izinkan pop-up untuk situs ini lalu coba lagi.',
          };
        }
        if (code === 'auth/unauthorized-domain') {
          var host = window.location && window.location.hostname ? window.location.hostname : 'domain ini';
          return {
            error:
              'Domain "' + host + '" belum diizinkan di Firebase Console (Authentication → Settings → Authorized domains).',
          };
        }
        if (code === 'auth/operation-not-allowed') {
          return {
            error:
              'Provider Google Sign-In belum diaktifkan di Firebase Console (Authentication → Sign-in method).',
          };
        }
        return {error: 'Gagal masuk dengan Google. Silakan coba beberapa saat lagi.'};
      })
      .finally(function () {
        signingIn = false;
      });
  }

  function signOutUser() {
    return ensureAuthInitialized()
      .then(function () {
        return firebaseAuthMod.signOut(authInstance);
      })
      .then(function () {
        authState.user = null;
        authState.token = null;
        authState.profile = null;
        updateNavAuthLabel(null);
        broadcastAuth();
      });
  }

  /* --------------------------------------------------------------------------
   * 4. INISIALISASI TIAP HALAMAN BERDASARKAN ELEMEN DOM
   * ------------------------------------------------------------------------ */
  function initHomePage() {
    if (!document.getElementById('homeModelTabs')) return;

    var bloraStation = STATIONS[0];
    var selectedModel = 'ECMWF';

    initSearchBox({
      formId: 'heroSearchForm',
      inputId: 'heroSearchInput',
      clearBtnId: 'heroSearchClear',
      dropdownId: 'heroSearchDropdown',
    });

    function updateHomeEnsemble(modelKey) {
      selectedModel = modelKey;
      var activeSeries = bloraStation.models[modelKey];
      var peakPoint = activeSeries[2];
      var meta = MODEL_DESCRIPTIONS[modelKey];

      var descEl = document.getElementById('homeModelDesc');
      var cycleEl = document.getElementById('homeModelCycle');
      var tempEl = document.getElementById('homeTempPeak');
      var windEl = document.getElementById('homeWindPeak');
      var rainEl = document.getElementById('homeRainPeak');
      var pressEl = document.getElementById('homePressPeak');

      if (descEl) {
        descEl.textContent =
          'Cuplikan kondisi suhu udara, kecepatan angin, dan peluang hujan dari gabungan model ' +
          meta.fullName +
          ' (' +
          meta.gridSpacing +
          ').';
      }
      if (cycleEl) cycleEl.textContent = 'Siklus ' + meta.runCycle;
      if (tempEl) tempEl.innerHTML = peakPoint.tempC.toFixed(1) + ' <span class="kpi-unit">°C</span>';
      if (windEl) windEl.innerHTML = peakPoint.windKt + ' <span class="kpi-unit">kt</span>';
      if (rainEl) rainEl.innerHTML = peakPoint.rainProb + ' <span class="kpi-unit">%</span>';
      if (pressEl) {
        pressEl.innerHTML = peakPoint.pressureHpa.toFixed(1) + ' <span class="kpi-unit">hPa</span>';
      }

      document.querySelectorAll('#homeModelTabs [data-model]').forEach(function (btn) {
        var active = btn.getAttribute('data-model') === modelKey;
        btn.setAttribute('aria-selected', active ? 'true' : 'false');
        if (active) btn.classList.add('active');
        else btn.classList.remove('active');
      });

      renderEnsembleChart('ensembleChartHome', activeSeries, {
        statusElId: 'homeChartStatus',
      });
    }

    document.querySelectorAll('#homeModelTabs [data-model]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        updateHomeEnsemble(btn.getAttribute('data-model'));
      });
    });

    updateHomeEnsemble(selectedModel);

    window.addEventListener('simet:portal-data', function (e) {
      var data = e.detail;
      if (!data || !Array.isArray(data.phenomena) || data.phenomena.length === 0) return;
      var latest = data.phenomena[0];
      var stripTime = document.getElementById('summarySorotanTime');
      var cardTime = document.getElementById('homeHighlightTime');
      var cardHeadline = document.getElementById('homeHighlightHeadline');
      var cardSummary = document.getElementById('homeHighlightSummary');

      if (stripTime && latest.waktuKejadian) stripTime.textContent = latest.waktuKejadian;
      if (cardTime && latest.waktuKejadian) cardTime.textContent = latest.waktuKejadian;
      if (cardHeadline && latest.judul) cardHeadline.textContent = latest.judul;
      if (cardSummary && latest.ringkasan) cardSummary.textContent = latest.ringkasan;
    });
  }

  function initCuacaPage() {
    var formCari = document.getElementById('form-cari-wilayah');
    var canvasEl = document.getElementById('grafik-diurnal');
    if (!formCari || !canvasEl) return;

    var LOKASI_DEFAULT = {
      nama: 'Bandung',
      sub: 'Jawa Barat, Indonesia',
      countryCode: 'ID',
      lat: -6.9175,
      lon: 107.6191,
      tz: 'Asia/Jakarta',
    };

    var STATION_PRESETS = {
      bandung: LOKASI_DEFAULT,
      blora: {
        nama: 'Kabupaten Blora',
        sub: 'Jawa Tengah, Indonesia',
        countryCode: 'ID',
        lat: -6.9689,
        lon: 111.4186,
        tz: 'Asia/Jakarta',
      },
      semarang: {
        nama: 'Semarang',
        sub: 'Jawa Tengah, Indonesia',
        countryCode: 'ID',
        lat: -6.9667,
        lon: 110.4167,
        tz: 'Asia/Jakarta',
      },
      magelang: {
        nama: 'Magelang',
        sub: 'Jawa Tengah, Indonesia',
        countryCode: 'ID',
        lat: -7.4706,
        lon: 110.2178,
        tz: 'Asia/Jakarta',
      },
    };

    var KONFIG_MODEL = {
      ecmwf: {
        label: 'ECMWF',
        judulGrafik: 'Profil Diurnal 24 Jam (ECMWF IFS HRES)',
        domain: '',
      },
      gfs: {
        label: 'GFS',
        judulGrafik: 'Profil Diurnal 24 Jam (NOAA GFS)',
        domain: '&models=gfs_seamless',
      },
      icon: {
        label: 'ICON',
        judulGrafik: 'Profil Diurnal 24 Jam (DWD ICON)',
        domain: '&models=icon_seamless',
      },
      bmkg: {
        label: 'BMKG',
        judulGrafik: 'Profil Diurnal 24 Jam (Referensi Wilayah BMKG)',
        domain: '',
      },
    };

    var params = new URLSearchParams(window.location.search);
    var reqStation = (params.get('station') || '').toLowerCase();
    var hasExplicitStation = Object.prototype.hasOwnProperty.call(STATION_PRESETS, reqStation);

    var lokasiAktif = hasExplicitStation
      ? Object.assign({}, STATION_PRESETS[reqStation])
      : Object.assign({}, LOKASI_DEFAULT);
    var modelAktif = 'ecmwf';
    var chartInstance = null;
    var sedangMemuat = false;

    var metaKoordinat = document.getElementById('meta-koordinat');
    var judulWilayah = document.getElementById('judul-wilayah');
    var statusRingkas = document.getElementById('status-ringkas');
    var pesanError = document.getElementById('pesan-error');

    var metrikSuhu = document.getElementById('metrik-suhu');
    var metrikAngin = document.getElementById('metrik-angin');
    var metrikArahAngin = document.getElementById('metrik-arah-angin');
    var metrikHujan = document.getElementById('metrik-hujan');
    var metrikTekanan = document.getElementById('metrik-tekanan');
    var metrikKelembapan = document.getElementById('metrik-kelembapan');

    var judulGrafik = document.getElementById('judul-grafik');
    var subjudulGrafik = document.getElementById('subjudul-grafik');
    var judulTabel = document.getElementById('judul-tabel');
    var isiTabel3Jam = document.getElementById('isi-tabel-3jam');

    var panelGrafikTabel = document.getElementById('panel-grafik-tabel');
    var panelPetaWindy = document.getElementById('panel-peta-windy');
    var judulPetaWindy = document.getElementById('judul-peta-windy');
    var iframeWindy = document.getElementById('iframe-windy');

    var inputWilayah = document.getElementById('input-wilayah');
    var btnLokasiSaya = document.getElementById('btn-lokasi-saya');
    var btnModeGrafik = document.getElementById('btn-mode-grafik');
    var btnModePeta = document.getElementById('btn-mode-peta');
    var btnBmkg = document.querySelector('.model-btn[data-model="bmkg"]');
    var btnEcmwf = document.querySelector('.model-btn[data-model="ecmwf"]');

    function arahAnginIndonesia(deg) {
      if (deg === undefined || deg === null || Number.isNaN(deg)) return '--';
      var arah = ['Utara', 'Timur Laut', 'Timur', 'Tenggara', 'Selatan', 'Barat Daya', 'Barat', 'Barat Laut'];
      return arah[Math.round(deg / 45) % 8];
    }

    function kmhKeKnot(kmh) {
      return Math.round((kmh || 0) / 1.852);
    }

    function formatLintangBujur(lat, lon) {
      var ns = lat >= 0 ? 'N' : 'S';
      var ew = lon >= 0 ? 'E' : 'W';
      return Math.abs(lat).toFixed(2) + '°' + ns + ' ' + Math.abs(lon).toFixed(2) + '°' + ew;
    }

    function adalahWilayahIndonesia(loc) {
      if (!loc) return true;
      if (loc.countryCode) return loc.countryCode.toUpperCase() === 'ID';
      return /indonesia/i.test(loc.sub || '');
    }

    function sesuaikanTombolModel(loc) {
      var diIndonesia = adalahWilayahIndonesia(loc);
      if (btnBmkg) {
        btnBmkg.classList.toggle('hidden', !diIndonesia);
      }

      if (!diIndonesia && modelAktif === 'bmkg') {
        modelAktif = 'ecmwf';
        document.querySelectorAll('.model-btn').forEach(function (b) {
          b.classList.remove('active');
        });
        if (btnEcmwf) btnEcmwf.classList.add('active');
      }
    }

    function sorotPintasanWilayah(namaKota) {
      var target = String(namaKota || '').trim().toLowerCase();
      document.querySelectorAll('.btn-wilayah').forEach(function (btn) {
        var kota = String(btn.getAttribute('data-kota') || '').trim().toLowerCase();
        var cocok = target === kota || (target.indexOf('blora') !== -1 && kota.indexOf('blora') !== -1);
        btn.classList.toggle('active', cocok);
      });
    }

    function tampilError(msg) {
      if (!pesanError) return;
      pesanError.textContent = msg;
      pesanError.classList.remove('hidden');
    }

    function sembunyiError() {
      if (!pesanError) return;
      pesanError.classList.add('hidden');
      pesanError.textContent = '';
    }

    function sinkronkanWindy(loc) {
      if (judulPetaWindy) {
        judulPetaWindy.textContent = 'Peta Interaktif Windy — ' + loc.nama;
      }
      if (iframeWindy) {
        var targetSrc =
          'https://embed.windy.com/embed.html?type=map&location=coordinates&metricRain=mm&metricTemp=%C2%B0C&metricWind=kt&zoom=8&overlay=wind&product=ecmwf&level=surface&lat=' +
          encodeURIComponent(loc.lat) +
          '&lon=' +
          encodeURIComponent(loc.lon);
        if (iframeWindy.getAttribute('src') !== targetSrc) {
          iframeWindy.setAttribute('src', targetSrc);
        }
      }
    }

    function renderGrafikDiurnal(labels, suhuArr, hujanArr) {
      if (typeof window.Chart === 'undefined') return;
      var ctx = canvasEl.getContext('2d');
      if (chartInstance) {
        chartInstance.destroy();
      }

      var tempLineColor = getCssVar('--chart-temp-color', '#1d4ed8');
      var tempFillColor = getCssVar('--chart-temp-fill', 'rgba(29, 78, 216, 0.08)');
      var rainLineColor = getCssVar('--chart-rain-color', '#0284c7');
      var rainAreaColor = getCssVar('--chart-rain-area', 'rgba(14, 165, 233, 0.16)');

      chartInstance = new window.Chart(ctx, {
        type: 'line',
        data: {
          labels: labels,
          datasets: [
            {
              label: 'Suhu (°C)',
              data: suhuArr,
              yAxisID: 'ySuhu',
              borderColor: tempLineColor,
              backgroundColor: tempFillColor,
              borderWidth: 2.5,
              tension: 0.35,
              pointRadius: 2.5,
              fill: false,
            },
            {
              label: 'Peluang Hujan (%)',
              data: hujanArr,
              yAxisID: 'yHujan',
              borderColor: rainLineColor,
              backgroundColor: rainAreaColor,
              borderWidth: 2,
              borderDash: [4, 4],
              tension: 0.35,
              pointRadius: 2,
              fill: true,
            },
          ],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          interaction: { mode: 'index', intersect: false },
          plugins: {
            legend: { position: 'top', align: 'start' },
          },
          scales: {
            ySuhu: {
              type: 'linear',
              position: 'left',
              ticks: {
                callback: function (v) {
                  return v + '°';
                },
              },
            },
            yHujan: {
              type: 'linear',
              position: 'right',
              min: 0,
              max: 100,
              grid: { drawOnChartArea: false },
              ticks: {
                callback: function (v) {
                  return v + '%';
                },
              },
            },
          },
        },
      });
    }

    function renderTabel3Jam(times, suhuArr, anginArr, hujanArr, tekananArr, startIdx) {
      if (!isiTabel3Jam) return;
      var rows = [];
      for (var i = startIdx; i < Math.min(startIdx + 24, times.length); i += 3) {
        var jam = String(times[i] || '').slice(11, 16);
        var suhu = suhuArr[i] != null ? Number(suhuArr[i]).toFixed(1) : '--.-';
        var anginKt = anginArr[i] != null ? kmhKeKnot(anginArr[i]) : '--';
        var hujan = hujanArr[i] != null ? hujanArr[i] : 0;
        var tekanan = tekananArr[i] != null ? Number(tekananArr[i]).toFixed(1) : '----.-';

        rows.push(
          '<tr>' +
            '<td class="time-col">' + escapeHtml(jam) + '</td>' +
            '<td>' + escapeHtml(suhu) + ' &deg;C</td>' +
            '<td>' + escapeHtml(anginKt) + ' kt</td>' +
            '<td class="rain-col">' + escapeHtml(hujan) + '%</td>' +
            '<td>' + escapeHtml(tekanan) + ' hPa</td>' +
          '</tr>',
        );
      }
      isiTabel3Jam.innerHTML =
        rows.join('') ||
        '<tr><td colspan="5" style="text-align:center;padding:1.25rem;color:var(--ink-muted);">Tidak ada data</td></tr>';
    }

    async function cariLokasi(query) {
      var trimmed = query.trim().toLowerCase();
      if (trimmed === 'bandung') {
        return Object.assign({}, LOKASI_DEFAULT);
      }
      var res = await fetch(
        'https://geocoding-api.open-meteo.com/v1/search?name=' +
          encodeURIComponent(query.trim()) +
          '&count=1&language=id&format=json',
      );
      if (!res.ok) throw new Error('Gagal mencari wilayah.');
      var data = await res.json();
      if (!data.results || data.results.length === 0) {
        throw new Error('Wilayah "' + query + '" tidak ditemukan.');
      }
      var item = data.results[0];
      return {
        nama: item.name,
        sub: [item.admin1, item.country].filter(Boolean).join(', '),
        countryCode: item.country_code || '',
        lat: item.latitude,
        lon: item.longitude,
        tz: item.timezone || 'auto',
      };
    }

    async function namaWilayahDariKoordinat(lat, lon) {
      try {
        var res = await fetch(
          'https://geocoding-api.open-meteo.com/v1/reverse?latitude=' +
            encodeURIComponent(lat) +
            '&longitude=' +
            encodeURIComponent(lon) +
            '&count=1&language=id&format=json',
        );
        if (res.ok) {
          var data = await res.json();
          if (data.results && data.results.length > 0) {
            var item = data.results[0];
            var namaKota =
              item.city || item.name || item.locality || item.district || item.admin3 || item.admin2;
            if (namaKota) {
              return {
                nama: namaKota,
                sub: [item.admin1, item.country].filter(Boolean).join(', ') || 'Indonesia',
                countryCode: item.country_code || '',
              };
            }
          }
        }
      } catch (e) {
        // lanjut fallback reverse geocode
      }

      try {
        var resBdc = await fetch(
          'https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=' +
            encodeURIComponent(lat) +
            '&longitude=' +
            encodeURIComponent(lon) +
            '&localityLanguage=id',
        );
        if (resBdc.ok) {
          var bdc = await resBdc.json();
          var bdcKota = bdc.city || bdc.locality || bdc.principalSubdivision;
          if (bdcKota) {
            return {
              nama: bdcKota,
              sub: [bdc.principalSubdivision, bdc.countryName].filter(Boolean).join(', ') || 'Indonesia',
              countryCode: bdc.countryCode || '',
            };
          }
        }
      } catch (e2) {
        // fallback ke default
      }

      return Object.assign({}, LOKASI_DEFAULT);
    }

    async function muatDataCuaca(loc, modelKey, updateMap) {
      if (sedangMemuat) return;
      sedangMemuat = true;
      sembunyiError();

      lokasiAktif = loc || lokasiAktif;
      modelAktif = modelKey || modelAktif;
      sesuaikanTombolModel(lokasiAktif);
      sorotPintasanWilayah(lokasiAktif.nama);

      var cfg = KONFIG_MODEL[modelAktif] || KONFIG_MODEL.ecmwf;

      if (judulWilayah) {
        judulWilayah.textContent = 'Pantauan & Prakiraan Atmosfer — ' + lokasiAktif.nama;
      }
      if (statusRingkas) {
        statusRingkas.textContent = lokasiAktif.sub + ' • Memperbarui data (' + cfg.label + ')...';
      }

      try {
        var url =
          'https://api.open-meteo.com/v1/forecast?latitude=' +
          encodeURIComponent(lokasiAktif.lat) +
          '&longitude=' +
          encodeURIComponent(lokasiAktif.lon) +
          '&current=temperature_2m,relative_humidity_2m,surface_pressure,wind_speed_10m,wind_direction_10m&hourly=temperature_2m,precipitation_probability,wind_speed_10m,surface_pressure&timezone=' +
          encodeURIComponent(lokasiAktif.tz || 'auto') +
          '&forecast_days=2' +
          cfg.domain;

        var res = await fetch(url);
        if (!res.ok) throw new Error('Gagal mengambil data atmosfer.');
        var data = await res.json();

        var curr = data.current || {};
        var elevasi = data.elevation !== undefined ? Math.round(data.elevation) + ' m' : '-- m';
        if (metaKoordinat) {
          metaKoordinat.textContent =
            'Ensemble Forecast • ' + formatLintangBujur(lokasiAktif.lat, lokasiAktif.lon) + ' • Elevasi ' + elevasi;
        }

        if (metrikSuhu) {
          metrikSuhu.textContent =
            curr.temperature_2m !== undefined ? Number(curr.temperature_2m).toFixed(1) : '--.-';
        }
        if (metrikAngin) {
          metrikAngin.textContent =
            curr.wind_speed_10m !== undefined ? String(kmhKeKnot(curr.wind_speed_10m)) : '--';
        }
        if (metrikArahAngin) {
          metrikArahAngin.textContent = '• ' + arahAnginIndonesia(curr.wind_direction_10m);
        }
        if (metrikTekanan) {
          metrikTekanan.textContent =
            curr.surface_pressure !== undefined ? Number(curr.surface_pressure).toFixed(1) : '----.-';
        }
        if (metrikKelembapan) {
          metrikKelembapan.textContent =
            curr.relative_humidity_2m !== undefined ? String(Math.round(curr.relative_humidity_2m)) : '--';
        }

        var hourly = data.hourly || {};
        var times = Array.isArray(hourly.time) ? hourly.time : [];
        var temps = Array.isArray(hourly.temperature_2m) ? hourly.temperature_2m : [];
        var rains = Array.isArray(hourly.precipitation_probability) ? hourly.precipitation_probability : [];
        var winds = Array.isArray(hourly.wind_speed_10m) ? hourly.wind_speed_10m : [];
        var press = Array.isArray(hourly.surface_pressure) ? hourly.surface_pressure : [];

        var idxNow = times.length
          ? Math.max(
              0,
              times.findIndex(function (t) {
                return t >= (curr.time || '');
              }),
            )
          : 0;
        var hujanNow = rains[idxNow] != null ? rains[idxNow] : 0;
        if (metrikHujan) metrikHujan.textContent = String(hujanNow);

        var endIdx = Math.min(idxNow + 24, times.length);
        var labels24 = times.slice(idxNow, endIdx).map(function (t) {
          return String(t).slice(11, 16);
        });
        var suhu24 = temps.slice(idxNow, endIdx);
        var hujan24 = rains.slice(idxNow, endIdx);

        if (judulGrafik) judulGrafik.textContent = cfg.judulGrafik;
        if (judulTabel) judulTabel.textContent = 'Tabel Prakiraan Per 3 Jam (' + cfg.label + ')';
        if (subjudulGrafik) {
          subjudulGrafik.textContent =
            lokasiAktif.sub + ' • Update: ' + String(curr.time || '').replace('T', ' ');
        }
        if (statusRingkas) {
          statusRingkas.textContent = lokasiAktif.sub + ' • Model ' + cfg.label;
        }

        renderGrafikDiurnal(labels24, suhu24, hujan24);
        renderTabel3Jam(times, temps, winds, rains, press, idxNow);

        if (updateMap !== false) {
          sinkronkanWindy(lokasiAktif);
        }
      } catch (err) {
        tampilError((err && err.message) || 'Terjadi kesalahan saat memuat data cuaca.');
      } finally {
        sedangMemuat = false;
      }
    }

    formCari.addEventListener('submit', async function (e) {
      e.preventDefault();
      var q = inputWilayah ? inputWilayah.value.trim() : '';
      if (!q) {
        tampilError('Masukkan nama kota atau daerah terlebih dahulu.');
        return;
      }
      try {
        var loc = await cariLokasi(q);
        await muatDataCuaca(loc, modelAktif, true);
      } catch (err) {
        tampilError((err && err.message) || 'Wilayah tidak ditemukan.');
      }
    });

    document.querySelectorAll('.btn-wilayah').forEach(function (btn) {
      btn.addEventListener('click', async function () {
        var kota = this.getAttribute('data-kota');
        if (inputWilayah) inputWilayah.value = kota;
        try {
          var loc = await cariLokasi(kota);
          await muatDataCuaca(loc, modelAktif, true);
        } catch (err) {
          tampilError((err && err.message) || 'Gagal memuat kota.');
        }
      });
    });

    document.querySelectorAll('.model-btn').forEach(function (btn) {
      btn.addEventListener('click', async function () {
        document.querySelectorAll('.model-btn').forEach(function (b) {
          b.classList.remove('active');
        });
        this.classList.add('active');
        await muatDataCuaca(lokasiAktif, this.getAttribute('data-model'), false);
      });
    });

    if (btnLokasiSaya) {
      btnLokasiSaya.addEventListener('click', function () {
        if (!navigator.geolocation) {
          tampilError('Browser tidak mendukung deteksi lokasi.');
          return;
        }
        if (statusRingkas) statusRingkas.textContent = 'Mendeteksi lokasi...';
        navigator.geolocation.getCurrentPosition(
          async function (pos) {
            var info = await namaWilayahDariKoordinat(pos.coords.latitude, pos.coords.longitude);
            await muatDataCuaca(
              {
                nama: info.nama,
                sub: info.sub,
                countryCode: info.countryCode,
                lat: pos.coords.latitude,
                lon: pos.coords.longitude,
                tz: 'auto',
              },
              modelAktif,
              true,
            );
          },
          function () {
            tampilError('Izin lokasi ditolak. Silakan cari wilayah secara manual.');
            muatDataCuaca(LOKASI_DEFAULT, modelAktif, false);
          },
          { enableHighAccuracy: false, timeout: 4000, maximumAge: 600000 },
        );
      });
    }

    if (btnModeGrafik) {
      btnModeGrafik.addEventListener('click', function () {
        btnModeGrafik.classList.add('active');
        if (btnModePeta) btnModePeta.classList.remove('active');
        if (panelGrafikTabel) panelGrafikTabel.classList.remove('hidden');
        if (panelPetaWindy) {
          panelPetaWindy.classList.remove('hidden');
        }
        if (panelGrafikTabel) {
          panelGrafikTabel.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    }

    if (btnModePeta) {
      btnModePeta.addEventListener('click', function () {
        btnModePeta.classList.add('active');
        if (btnModeGrafik) btnModeGrafik.classList.remove('active');
        if (panelPetaWindy) {
          panelPetaWindy.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    }

    muatDataCuaca(lokasiAktif, 'ecmwf', hasExplicitStation).then(function () {
      if (!hasExplicitStation && navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
          async function (pos) {
            var info = await namaWilayahDariKoordinat(pos.coords.latitude, pos.coords.longitude);
            await muatDataCuaca(
              {
                nama: info.nama,
                sub: info.sub,
                countryCode: info.countryCode,
                lat: pos.coords.latitude,
                lon: pos.coords.longitude,
                tz: 'auto',
              },
              modelAktif,
              true,
            );
          },
          function () {},
          { enableHighAccuracy: false, timeout: 4000, maximumAge: 600000 },
        );
      }
    });
  }

  function initLibraryPage() {
    var gridEl = document.getElementById('catalogGrid');
    if (!gridEl) return;

    var activeFilter = 'Semua';
    var searchQuery = '';
    var activeDataset = null;
    var activeModalMode = 'tutorial';

    var emptyEl = document.getElementById('catalogEmpty');
    var emptyQueryEl = document.getElementById('catalogEmptyQuery');
    var countEl = document.getElementById('catalogCount');
    var searchInput = document.getElementById('librarySearchInput');
    var resetBtn = document.getElementById('resetLibraryFilterBtn');

    var modalEl = document.getElementById('datasetModal');
    var modalCloseBtn = document.getElementById('modalCloseBtn');
    var modalTabTutorial = document.getElementById('modalTabTutorial');
    var modalTabColab = document.getElementById('modalTabColab');
    var modalBodyEl = document.getElementById('modalBodyContent');

    function getFiltered() {
      var q = searchQuery.trim().toLowerCase();
      return DATASET_CATALOG.filter(function (d) {
        var matchCat = activeFilter === 'Semua' || d.category === activeFilter;
        var matchQuery =
          !q ||
          d.title.toLowerCase().includes(q) ||
          d.provider.toLowerCase().includes(q) ||
          d.variables.toLowerCase().includes(q) ||
          d.summary.toLowerCase().includes(q);
        return matchCat && matchQuery;
      });
    }

    function renderCatalog() {
      var items = getFiltered();
      if (countEl) {
        countEl.textContent = 'Menampilkan ' + items.length + ' dari ' + DATASET_CATALOG.length + ' sumber data';
      }

      document.querySelectorAll('#categoryTabGroup [data-cat]').forEach(function (btn) {
        if (btn.getAttribute('data-cat') === activeFilter) btn.classList.add('active');
        else btn.classList.remove('active');
      });

      if (items.length === 0) {
        gridEl.classList.add('hidden');
        if (emptyEl) emptyEl.classList.remove('hidden');
        if (emptyQueryEl) emptyQueryEl.textContent = searchQuery;
        return;
      }

      if (emptyEl) emptyEl.classList.add('hidden');
      gridEl.classList.remove('hidden');
      gridEl.innerHTML = items
        .map(function (ds) {
          var logoHtml = ds.logoPath
            ? '<img src="' +
              escapeHtml(ds.logoPath) +
              '" alt="Logo ' +
              escapeHtml(ds.title) +
              '" loading="lazy" onerror="this.style.display=\'none\';this.nextElementSibling.classList.remove(\'hidden\');">' +
              '<span class="logo-fallback-pill hidden">' +
              escapeHtml(ds.title) +
              '</span>'
            : '<span class="logo-fallback-pill">' + escapeHtml(ds.title) + '</span>';

          return (
            '<article class="dataset-card">' +
              '<div>' +
                '<div class="dataset-logo-box">' + logoHtml + '</div>' +
                '<div class="dataset-body">' +
                  '<div>' +
                    '<p class="mono" style="font-size:0.75rem;color:var(--ink-muted);">' +
                      escapeHtml(ds.category) + ' · ' + escapeHtml(ds.provider) +
                    '</p>' +
                    '<h2 style="font-size:1.125rem;font-weight:700;margin-top:0.125rem;">' + escapeHtml(ds.title) + '</h2>' +
                    '<p style="font-size:0.875rem;color:var(--ink-secondary);margin-top:0.375rem;line-height:1.55;">' + escapeHtml(ds.summary) + '</p>' +
                  '</div>' +
                  '<dl class="dataset-specs">' +
                    '<div class="dataset-spec-row"><dt>Variabel</dt><dd>' + escapeHtml(ds.variables) + '</dd></div>' +
                    '<div class="dataset-spec-row"><dt>Resolusi</dt><dd class="mono">' + escapeHtml(ds.resolution) + '</dd></div>' +
                    '<div class="dataset-spec-row"><dt>Akses</dt><dd>' + escapeHtml(ds.access) + '</dd></div>' +
                  '</dl>' +
                '</div>' +
              '</div>' +
              '<div class="dataset-card-footer">' +
                '<div style="display:flex;align-items:center;gap:0.5rem;">' +
                  '<button type="button" class="btn-secondary btn-sm" data-open-id="' + escapeHtml(ds.id) + '" data-mode="tutorial">Tutorial Web</button>' +
                  '<button type="button" class="btn-primary btn-sm" data-open-id="' + escapeHtml(ds.id) + '" data-mode="colab">Script Colab</button>' +
                '</div>' +
                '<a href="' + escapeHtml(ds.sourceUrl) + '" target="_blank" rel="noreferrer" style="font-size:0.75rem;font-weight:600;color:var(--ink-secondary);">Web &#8599;</a>' +
              '</div>' +
            '</article>'
          );
        })
        .join('');
    }

    function renderModalContent() {
      if (!activeDataset || !modalEl || !modalBodyEl) return;

      var catEl = document.getElementById('modalDatasetMeta');
      var titleEl = document.getElementById('modal-dataset-title');
      if (catEl) catEl.textContent = activeDataset.category + ' · ' + activeDataset.provider;
      if (titleEl) titleEl.textContent = activeDataset.title;

      if (activeModalMode === 'tutorial') {
        modalTabTutorial.classList.add('active');
        modalTabColab.classList.remove('active');

        var stepsHtml = activeDataset.tutorialSteps
          .map(function (step) {
            return (
              '<div class="tutorial-step-box">' +
                '<h3 style="font-size:0.875rem;font-weight:700;">' + escapeHtml(step.stepTitle) + '</h3>' +
                '<p style="font-size:0.875rem;color:var(--ink-secondary);margin-top:0.25rem;line-height:1.55;">' + escapeHtml(step.instruction) + '</p>' +
              '</div>'
            );
          })
          .join('');

        modalBodyEl.innerHTML =
          '<div style="display:flex;flex-direction:column;gap:0.75rem;">' + stepsHtml + '</div>' +
          '<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:0.75rem;padding-top:0.5rem;">' +
            '<span class="mono" style="font-size:0.75rem;color:var(--ink-muted);">Format: ' + escapeHtml(activeDataset.format) + '</span>' +
            '<a href="' + escapeHtml(activeDataset.sourceUrl) + '" target="_blank" rel="noreferrer" class="btn-primary btn-sm">Buka Portal ' + escapeHtml(activeDataset.title) + ' &#8599;</a>' +
          '</div>';
      } else {
        modalTabColab.classList.add('active');
        modalTabTutorial.classList.remove('active');

        modalBodyEl.innerHTML =
          '<div class="code-block-wrap">' +
            '<div class="code-block-top">' +
              '<span class="mono" style="font-size:0.75rem;color:var(--ink-on-dark-muted);">' + escapeHtml(activeDataset.colabTitle) + '</span>' +
              '<button type="button" id="copySnippetBtn" class="code-copy-btn">Salin Skrip</button>' +
            '</div>' +
            '<pre class="code-pre"><code>' + escapeHtml(activeDataset.colabSnippet) + '</code></pre>' +
          '</div>' +
          '<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:0.75rem;">' +
            '<p style="font-size:0.75rem;color:var(--ink-muted);">Tempel kode di atas pada sel baru di Google Colab lalu jalankan.</p>' +
            '<a href="https://colab.research.google.com/" target="_blank" rel="noreferrer" class="btn-dark">Buka Google Colab &#8599;</a>' +
          '</div>';

        var copyBtn = document.getElementById('copySnippetBtn');
        if (copyBtn) {
          copyBtn.addEventListener('click', function () {
            if (navigator.clipboard && navigator.clipboard.writeText) {
              navigator.clipboard.writeText(activeDataset.colabSnippet).then(function () {
                copyBtn.textContent = 'Tersalin ✓';
                setTimeout(function () {
                  copyBtn.textContent = 'Salin Skrip';
                }, 2000);
              });
            }
          });
        }
      }
    }

    function openModal(datasetId, mode) {
      var found = DATASET_CATALOG.find(function (d) {
        return d.id === datasetId;
      });
      if (!found || !modalEl) return;
      activeDataset = found;
      activeModalMode = mode || 'tutorial';
      renderModalContent();
      modalEl.classList.remove('hidden');
    }

    function closeModal() {
      if (modalEl) modalEl.classList.add('hidden');
      activeDataset = null;
    }

    gridEl.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-open-id]');
      if (!btn) return;
      openModal(btn.getAttribute('data-open-id'), btn.getAttribute('data-mode'));
    });

    document.querySelectorAll('#categoryTabGroup [data-cat]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        activeFilter = btn.getAttribute('data-cat');
        renderCatalog();
      });
    });

    if (searchInput) {
      searchInput.addEventListener('input', function () {
        searchQuery = searchInput.value;
        renderCatalog();
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        activeFilter = 'Semua';
        searchQuery = '';
        if (searchInput) searchInput.value = '';
        renderCatalog();
      });
    }

    if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeModal);
    if (modalEl) {
      modalEl.addEventListener('click', function (e) {
        if (e.target === modalEl) closeModal();
      });
    }
    if (modalTabTutorial) {
      modalTabTutorial.addEventListener('click', function () {
        activeModalMode = 'tutorial';
        renderModalContent();
      });
    }
    if (modalTabColab) {
      modalTabColab.addEventListener('click', function () {
        activeModalMode = 'colab';
        renderModalContent();
      });
    }

    renderCatalog();

    var params = new URLSearchParams(window.location.search);
    var initialDs = params.get('dataset');
    if (initialDs) {
      openModal(initialDs, 'colab');
    }
  }

  function initFenomenaPage() {
    var gridHujan = document.getElementById('grid-hujan');
    var canvasGrafik = document.getElementById('grafikFenomena');
    if (!gridHujan && !canvasGrafik) return;

    var daftarBerita = {
      hujan: [
        {
          sumber: 'Kompas • Cuaca Sepekan',
          tanggal: '08 Des 2026',
          judul: 'BMKG Prakirakan Banyak Wilayah Berpotensi Hujan Lebat hingga 14 Desember',
          ringkasan:
            'Dinamika atmosfer skala regional meningkatkan pertumbuhan awan konvektif dan potensi hujan lebat di sejumlah provinsi.',
          gambar: 'img/hujan_1.jpg',
          link: 'https://www.kompas.com/tren/read/2026/12/08/173000965/bmkg-prakirakan-banyak-wilayah-berpotensi-hujan-lebat-hingga-14-desember',
        },
        {
          sumber: 'BMKG • Prospek Cuaca',
          tanggal: '08 Des 2026',
          judul: 'Prakiraan Cuaca Indonesia Sepekan Periode 8–14 Desember 2026',
          ringkasan:
            'Indonesia memasuki periode musim hujan sehingga kesiapsiagaan menghadapi potensi cuaca ekstrem perlu ditingkatkan.',
          gambar: 'img/hujan_2.jpg',
          link: 'https://www.bmkg.go.id/cuaca/potensi-hujan-sepekan/prakiraan-cuaca-indonesia-sepekan-periode-8-14-desember-2026-indonesia-memasuki-periode-musim-hujan-kesiapsiagaan-hadapi-cuaca-perlu-ditingkatkan',
        },
        {
          sumber: 'Banten TV • Dinamika Atmosfer',
          tanggal: 'Desember 2026',
          judul: 'MJO dan Gelombang Rossby Picu Potensi Hujan Lebat, Ini Wilayah Waspada',
          ringkasan:
            'Interaksi MJO fase basah dan gelombang Rossby Ekuatorial memperkuat suplai uap air dan pembentukan awan hujan.',
          gambar: 'img/hujan_3.jpg',
          link: 'https://bantentv.com/berita/mjo-dan-gelombang-rossby-picu-potensi-hujan-lebat-ini-wilayah-yang-perlu-waspada/',
        },
        {
          sumber: 'Antara • Info Bencana',
          tanggal: 'Desember 2026',
          judul: 'BNPB: 19 Kejadian Bencana Baru Didominasi Banjir Selama Akhir Pekan',
          ringkasan:
            'Curah hujan intensitas tinggi memicu luapan sungai dan genangan banjir di berbagai wilayah Indonesia.',
          gambar: 'img/hujan_4.jpg',
          link: 'https://www.antaranews.com/berita/5904735/bnpb-19-kejadian-bencana-baru-didominasi-banjir-selama-akhir-pekan',
        },
        {
          sumber: 'Lentera Today • Gerakan Tanah',
          tanggal: 'Desember 2026',
          judul: 'Sebanyak 505 Kecamatan di Jabar Berpotensi Terjadi Gerakan Tanah',
          ringkasan:
            'Akumulasi curah hujan tinggi pada Desember 2026 meningkatkan kerentanan tanah longsor di wilayah perbukitan Jawa Barat.',
          gambar: 'img/hujan_5.jpg',
          link: 'https://lenteratoday.com/post/item/241798/Sebanyak-505-Kecamatan-di-Jabar-Berpotensi-Terjadi-Gerakan-Tanah-pada-Desember-2026',
        },
        {
          sumber: 'BPBA Aceh • Banjir & Longsor',
          tanggal: 'Desember 2026',
          judul: 'Banjir dan Tanah Longsor Terjadi di Aceh Tengah, Jalan Nasional Sempat Lumpuh',
          ringkasan:
            'Hujan lebat memicu longsoran material tebing yang menutup akses Jalan Nasional Takengon–Blangkejeren.',
          gambar: 'img/hujan_6.jpg',
          link: 'https://bpba.acehprov.go.id/berita/kategori/bencana/banjir-dan-tanah-longsor-terjadi-di-aceh-tengah-jalan-nasional-takengonblangkejeren-sempat-lumpuh-total',
        },
      ],
      angin: [
        {
          sumber: 'Disway Muria • Blora',
          tanggal: 'Desember 2026',
          judul: 'Awal Desember Sudah 4 Kali Pohon Tumbang di Blora, BPBD Minta Warga Waspada',
          ringkasan:
            'Hujan lebat disertai hembusan angin kencang berulang kali menumbangkan pohon dan mengganggu akses transportasi di Blora.',
          gambar: 'img/angin_1.jpg',
          link: 'https://jateng.disway.id/disway-muria/read/727082/awal-desember-sudah-4-kali-pohon-tumbang-di-blora-bpbd-minta-warga-waspada',
        },
        {
          sumber: 'Lingkar Jateng • Pancaroba',
          tanggal: 'Desember 2026',
          judul: '18 Pohon Tumbang Terjadi di Blora Selama Pancaroba, Masyarakat Diminta Waspada',
          ringkasan:
            'Labilitas atmosfer tinggi memicu pertumbuhan awan Cumulonimbus yang menghasilkan embusan downdraft kuat.',
          gambar: 'img/angin_2.jpg',
          link: 'https://lingkarjateng.id/18-pohon-tumbang-terjadi-di-blora-selama-pancaroba-masyarakat-diminta-waspada/',
        },
        {
          sumber: 'Surya Indonesia • Puting Beliung',
          tanggal: '09 Des 2026',
          judul: 'Angin Puting Beliung Terjang Gunungsari, Atap Rumah Warga Beterbangan',
          ringkasan:
            'Pusaran angin konvektif berdurasi singkat merusak bagian atap permukiman warga saat cuaca ekstrem melanda.',
          gambar: 'img/angin_3.jpg',
          link: 'https://suryaindonesia.net/2026/12/09/angin-puting-beliung-terjang-gunungsari-atap-rumah-warga-beterbangan/',
        },
        {
          sumber: 'Jatimnesia • Ponorogo',
          tanggal: 'Desember 2026',
          judul: 'Puting Beliung Rusak Puluhan Rumah Warga Ponorogo',
          ringkasan:
            'Pemanasan permukaan kuat memicu arus naik (updraft) dan pusaran angin kencang yang merusak bangunan warga.',
          gambar: 'img/angin_4.jpg',
          link: 'https://jatimnesia.com/puting-beliung-rusak-puluhan-rumah-warga-ponorogo/',
        },
        {
          sumber: 'Liputan6 • Hujan Es & Angin',
          tanggal: 'Desember 2026',
          judul: 'Dampak Terjangan Hujan Es dan Angin Kencang di Malang',
          ringkasan:
            'Awan Cumulonimbus dengan puncak sangat dingin memicu fenomena hujan es (hail) disertai angin kencang lokal.',
          gambar: 'img/angin_5.jpg',
          link: 'https://www.liputan6.com/regional/read/8350960/dampak-terjangan-hujan-es-dan-angin-kencang-di-malang',
        },
      ],
      maritim: [
        {
          sumber: 'Detik Jateng • Gelombang Tinggi',
          tanggal: 'Desember 2026',
          judul: 'Waspada Gelombang Tinggi 2,5 Meter di Laut Selatan Jateng hingga 11 Desember',
          ringkasan:
            'Pola angin dan sirkulasi di Samudra Hindia membangkitkan gelombang tinggi di perairan selatan Jawa Tengah.',
          gambar: 'img/gelombang_1.jpg',
          link: 'https://www.detik.com/jateng/berita/d-8787535/waspada-gelombang-tinggi-2-5-meter-di-laut-selatan-jateng-hingga-11-desember',
        },
        {
          sumber: 'Kompas TV • Bibit Siklon',
          tanggal: '04 Des 2026',
          judul: 'Bibit Siklon Tropis 90S dan 93B Berdampak Hujan Lebat dan Gelombang Tinggi',
          ringkasan:
            'Keberadaan dua bibit siklon tropis memicu belokan angin serta peningkatan tinggi gelombang di perairan Indonesia.',
          gambar: 'img/gelombang_2.jpg',
          link: 'https://www.kompas.tv/info-publik/705695/bibit-siklon-tropis-90s-dan-93b-berdampak-hujan-lebat-dan-gelombang-tinggi-hingga-4-desember-2026',
        },
        {
          sumber: 'Radar Jogja • Siklon Tropis',
          tanggal: '06 Des 2026',
          judul: 'BMKG Pantau Siklon Tropis Bertrand dan Bibit 92W, Simak Dampaknya',
          ringkasan:
            'Sistem tekanan rendah di sekitar perairan Indonesia memberikan dampak tidak langsung berupa gelombang tinggi dan hujan.',
          gambar: 'img/gelombang_3.jpg',
          link: 'https://radarjogja.jawapos.com/nusantara/2612060015/bmkg-pantau-siklon-tropis-bertrand-dan-bibit-92w-simak-pergerakannya-bagi-cuaca-indonesia',
        },
      ],
    };

    function renderNewsGroup(gridId, badgeId, listData, colorClass, labelPlaceholder, kataKunci) {
      var container = document.getElementById(gridId);
      var badgeEl = document.getElementById(badgeId);
      if (!container) return 0;

      var filtered = listData.filter(function (item) {
        if (!kataKunci) return true;
        return (
          item.judul.toLowerCase().includes(kataKunci) ||
          item.ringkasan.toLowerCase().includes(kataKunci) ||
          item.sumber.toLowerCase().includes(kataKunci)
        );
      });

      if (badgeEl) {
        badgeEl.textContent = filtered.length + ' Berita';
      }

      if (filtered.length === 0) {
        container.innerHTML =
          '<p class="news-empty">Tidak ada berita pada kategori ini untuk kata kunci "' +
          escapeHtml(kataKunci) +
          '".</p>';
        return 0;
      }

      var fallbackBase = 'https://placehold.co/600x320/1e293b/ffffff?text=' + encodeURIComponent(labelPlaceholder);
      container.innerHTML = filtered
        .map(function (item) {
          return (
            '<a href="' +
            escapeHtml(item.link) +
            '" target="_blank" rel="noopener noreferrer" class="news-card-link">' +
              '<article class="news-card">' +
                '<img src="' +
                escapeHtml(item.gambar) +
                '" alt="' +
                escapeHtml(item.judul) +
                '" class="news-card-img" loading="lazy" onerror="this.onerror=null;this.src=\'' +
                escapeHtml(fallbackBase) +
                '\';" />' +
                '<div class="news-card-body">' +
                  '<div class="news-card-meta">' +
                    '<span class="news-card-source ' + escapeHtml(colorClass) + '">' + escapeHtml(item.sumber) + '</span>' +
                    '<span class="news-card-date">' + escapeHtml(item.tanggal) + '</span>' +
                  '</div>' +
                  '<h3 class="news-card-title">' + escapeHtml(item.judul) + '</h3>' +
                  '<p class="news-card-summary">' + escapeHtml(item.ringkasan) + '</p>' +
                '</div>' +
              '</article>' +
            '</a>'
          );
        })
        .join('');

      return filtered.length;
    }

    function tampilkanSemua(kataKunci) {
      var q = String(kataKunci || '').toLowerCase().trim();
      var total = 0;
      total += renderNewsGroup('grid-hujan', 'badge-hujan', daftarBerita.hujan, 'blue', 'Hujan Ekstrem & Banjir', q);
      total += renderNewsGroup('grid-angin', 'badge-angin', daftarBerita.angin, 'amber', 'Angin Kencang & Puting Beliung', q);
      total += renderNewsGroup('grid-maritim', 'badge-maritim', daftarBerita.maritim, 'rose', 'Gelombang Tinggi & Siklon', q);

      var countInfo = document.getElementById('filterCountInfo');
      if (countInfo) {
        countInfo.textContent = q
          ? 'Ditemukan ' + total + ' berita untuk "' + kataKunci.trim() + '"'
          : 'Menampilkan 14 berita cuaca';
      }
    }

    if (canvasGrafik && typeof window.Chart !== 'undefined') {
      if (activeCharts['grafikFenomena']) {
        activeCharts['grafikFenomena'].destroy();
      }
      var ctx = canvasGrafik.getContext('2d');
      var barRain = getCssVar('--chart-bar-rain', '#1d4ed8');
      var barWind = getCssVar('--chart-bar-wind', '#f59e0b');
      var barMarine = getCssVar('--chart-bar-marine', '#dc2626');
      activeCharts['grafikFenomena'] = new window.Chart(ctx, {
        type: 'bar',
        data: {
          labels: ['Jul 2026', 'Agu 2026', 'Sep 2026', 'Okt 2026', 'Nov 2026', 'Des 2026'],
          datasets: [
            {
              label: 'Hujan Ekstrem & Banjir',
              data: [12, 15, 22, 34, 48, 52],
              backgroundColor: barRain,
              borderRadius: 6,
            },
            {
              label: 'Angin Kencang & Puting Beliung',
              data: [8, 10, 18, 29, 35, 31],
              backgroundColor: barWind,
              borderRadius: 6,
            },
            {
              label: 'Gelombang Tinggi & Rob',
              data: [14, 16, 12, 19, 24, 28],
              backgroundColor: barMarine,
              borderRadius: 6,
            },
          ],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          devicePixelRatio: 2,
          plugins: {
            legend: { position: 'bottom' },
          },
          scales: {
            y: {
              beginAtZero: true,
              title: { display: true, text: 'Jumlah Kejadian Tercatat' },
            },
          },
        },
      });
    }

    tampilkanSemua('');

    var filterInput = document.getElementById('filterInput');
    if (filterInput) {
      filterInput.addEventListener('input', function (e) {
        tampilkanSemua(e.target.value);
      });
    }
  }

  function initTentangPage() {
    var slideViewEl = document.getElementById('teamSlideView');
    if (!slideViewEl) return;

    var slides = [TEAM_MEMBERS.slice(0, 3), TEAM_MEMBERS.slice(3, 6), TEAM_MEMBERS.slice(6, 7)];
    var slideIdx = 0;
    var showAll = false;

    var tabSlideBtn = document.getElementById('teamTabSlide');
    var tabAllBtn = document.getElementById('teamTabAll');
    var allViewEl = document.getElementById('teamAllView');
    var slideCardsEl = document.getElementById('teamSlideCards');
    var allCardsEl = document.getElementById('teamAllCards');
    var prevBtn = document.getElementById('slidePrevBtn');
    var nextBtn = document.getElementById('slideNextBtn');
    var dotsEl = document.getElementById('slideDots');

    function renderCard(member, largeAvatar) {
      var sizeStyle = largeAvatar
        ? 'width:5rem;height:5rem;font-size:1.25rem;'
        : 'width:4rem;height:4rem;font-size:1.125rem;';
      var nameStyle = largeAvatar ? 'font-size:1.125rem;' : 'font-size:1rem;';
      return (
        '<article class="team-card">' +
          '<div class="team-avatar" style="' + sizeStyle + '">' + escapeHtml(member.initials) + '</div>' +
          '<h3 style="' + nameStyle + 'font-weight:700;">' + escapeHtml(member.name) + '</h3>' +
          '<p class="mono" style="font-size:0.875rem;color:var(--ink-secondary);margin-top:0.25rem;">' + escapeHtml(member.nim) + '</p>' +
        '</article>'
      );
    }

    function renderTeam() {
      if (showAll) {
        if (tabAllBtn) tabAllBtn.classList.add('active');
        if (tabSlideBtn) tabSlideBtn.classList.remove('active');
        slideViewEl.classList.add('hidden');
        if (allViewEl) {
          allViewEl.classList.remove('hidden');
          allCardsEl.innerHTML = TEAM_MEMBERS.map(function (m) {
            return renderCard(m, false);
          }).join('');
        }
      } else {
        if (tabSlideBtn) tabSlideBtn.classList.add('active');
        if (tabAllBtn) tabAllBtn.classList.remove('active');
        if (allViewEl) allViewEl.classList.add('hidden');
        slideViewEl.classList.remove('hidden');
        if (slideCardsEl) {
          slideCardsEl.innerHTML = slides[slideIdx]
            .map(function (m) {
              return renderCard(m, true);
            })
            .join('');
        }
        if (dotsEl) {
          dotsEl.innerHTML = slides
            .map(function (_s, idx) {
              return (
                '<button type="button" class="carousel-dot' +
                (idx === slideIdx ? ' active' : '') +
                '" data-slide-idx="' +
                idx +
                '" aria-label="Pilih slide ' +
                (idx + 1) +
                '"></button>'
              );
            })
            .join('');
        }
      }
    }

    if (tabSlideBtn) tabSlideBtn.addEventListener('click', function () { showAll = false; renderTeam(); });
    if (tabAllBtn) tabAllBtn.addEventListener('click', function () { showAll = true; renderTeam(); });
    if (prevBtn) prevBtn.addEventListener('click', function () { slideIdx = (slideIdx - 1 + slides.length) % slides.length; renderTeam(); });
    if (nextBtn) nextBtn.addEventListener('click', function () { slideIdx = (slideIdx + 1) % slides.length; renderTeam(); });
    if (dotsEl) {
      dotsEl.addEventListener('click', function (e) {
        var dot = e.target.closest('[data-slide-idx]');
        if (!dot) return;
        slideIdx = Number(dot.getAttribute('data-slide-idx'));
        renderTeam();
      });
    }

    renderTeam();
  }

  function initProfilPage() {
    if (!document.getElementById('profilSearchForm')) return;
    initSearchBox({
      formId: 'profilSearchForm',
      inputId: 'profilSearchInput',
      dropdownId: 'profilSearchDropdown',
    });
  }

  function initDaftarPage() {
    var loginCard = document.getElementById('daftarLoginCard');
    if (!loginCard) return;

    var formCard = document.getElementById('daftarFormCard');
    var successCard = document.getElementById('daftarSuccessCard');

    var signInBtn = document.getElementById('daftarGoogleBtn');
    var signOutBtn = document.getElementById('daftarSignOutBtn');
    var editProfileBtn = document.getElementById('daftarEditBtn');
    var authAlert = document.getElementById('daftarAuthAlert');
    var formAlert = document.getElementById('daftarFormAlert');

    var inputNama = document.getElementById('daftarNama');
    var inputEmail = document.getElementById('daftarEmail');
    var inputWilayah = document.getElementById('daftarWilayah');
    var inputNotifikasi = document.getElementById('daftarNotifikasi');
    var userEmailSpan = document.getElementById('daftarUserEmail');
    var saveBtn = document.getElementById('daftarSubmitBtn');

    var successNameEl = document.getElementById('daftarSuccessName');
    var successDescEl = document.getElementById('daftarSuccessDesc');

    var activeToken = null;
    var showSuccess = false;

    function setBanner(el, msg) {
      if (!el) return;
      if (msg) {
        el.textContent = msg;
        el.classList.remove('hidden');
      } else {
        el.classList.add('hidden');
      }
    }

    function renderView(state) {
      var user = state && state.user ? state.user : null;
      var profile = state && state.profile ? state.profile : null;
      activeToken = state && state.token ? state.token : null;

      if (!user) {
        showSuccess = false;
        loginCard.classList.remove('hidden');
        if (formCard) formCard.classList.add('hidden');
        if (successCard) successCard.classList.add('hidden');
        return;
      }

      if (userEmailSpan) userEmailSpan.textContent = user.email || '';
      if (inputNama && !inputNama.dataset.dirty) {
        inputNama.value = (profile && profile.nama) || user.displayName || '';
      }
      if (inputEmail && !inputEmail.dataset.dirty) {
        inputEmail.value = (profile && profile.email) || user.email || '';
      }
      if (inputWilayah && profile && profile.wilayah && !inputWilayah.dataset.dirty) {
        inputWilayah.value = profile.wilayah;
      }
      if (inputNotifikasi && profile && typeof profile.notifikasi === 'boolean' && !inputNotifikasi.dataset.dirty) {
        inputNotifikasi.checked = profile.notifikasi;
      }

      if (showSuccess) {
        loginCard.classList.add('hidden');
        if (formCard) formCard.classList.add('hidden');
        if (successCard) successCard.classList.remove('hidden');
      } else {
        loginCard.classList.add('hidden');
        if (successCard) successCard.classList.add('hidden');
        if (formCard) formCard.classList.remove('hidden');
      }
    }

    [inputNama, inputEmail, inputWilayah, inputNotifikasi].forEach(function (el) {
      if (!el) return;
      el.addEventListener('input', function () { el.dataset.dirty = '1'; });
      el.addEventListener('change', function () { el.dataset.dirty = '1'; });
    });

    renderView(authState);
    window.addEventListener('simet:auth-changed', function (e) {
      renderView(e.detail);
    });

    if (signInBtn) {
      signInBtn.addEventListener('click', function () {
        setBanner(authAlert, '');
        signInBtn.disabled = true;
        signInBtn.textContent = 'Membuka Jendela Google...';
        signInWithGoogle().then(function (res) {
          signInBtn.disabled = false;
          signInBtn.textContent = 'Lanjutkan dengan Google';
          if (res && res.error) setBanner(authAlert, res.error);
          renderView(authState);
        });
      });
    }

    if (signOutBtn) {
      signOutBtn.addEventListener('click', function () {
        [inputNama, inputEmail, inputWilayah, inputNotifikasi].forEach(function (el) {
          if (el) delete el.dataset.dirty;
        });
        signOutUser();
      });
    }

    if (editProfileBtn) {
      editProfileBtn.addEventListener('click', function () {
        showSuccess = false;
        renderView(authState);
      });
    }

    if (formCard) {
      formCard.addEventListener('submit', function (e) {
        e.preventDefault();
        if (!activeToken) {
          setBanner(formAlert, 'Silakan masuk dengan Google terlebih dahulu.');
          return;
        }

        var nama = inputNama ? inputNama.value.trim() : '';
        var email = inputEmail ? inputEmail.value.trim() : '';
        var wilayah = inputWilayah ? inputWilayah.value : 'Jawa Tengah';
        var notifikasi = inputNotifikasi ? inputNotifikasi.checked : true;

        if (!nama || !email.includes('@')) {
          setBanner(formAlert, 'Mohon lengkapi nama lengkap dan alamat email yang valid.');
          return;
        }

        setBanner(formAlert, '');
        if (saveBtn) {
          saveBtn.disabled = true;
          saveBtn.textContent = 'Menyimpan...';
        }

        var payload = {nama: nama, email: email, wilayah: wilayah, notifikasi: notifikasi};

        fetch('/api/daftar', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: 'Bearer ' + activeToken,
          },
          body: JSON.stringify(payload),
        })
          .then(function (resp) {
            if (resp.status === 404 || resp.status === 405) {
              // Hosting statis (seperti GitHub Pages) tanpa backend Node
              if (authState.user && authState.user.uid) {
                saveLocalProfile(authState.user.uid, payload);
              }
              authState.profile = payload;
              return {user: payload};
            }
            return resp.json().then(function (data) {
              if (!resp.ok) throw new Error(data.error || 'Gagal menyimpan pendaftaran.');
              return data;
            });
          })
          .catch(function (err) {
            // Jika server backend tidak berjalan (misalnya dibuka via GitHub Pages)
            if (err && err.name === 'TypeError' && authState.user && authState.user.uid) {
              saveLocalProfile(authState.user.uid, payload);
              authState.profile = payload;
              return {user: payload};
            }
            throw err;
          })
          .then(function () {
            if (authState.user && authState.user.uid) {
              saveLocalProfile(authState.user.uid, payload);
            }
            if (successNameEl) successNameEl.textContent = 'Terima kasih, ' + nama + '.';
            if (successDescEl) {
              successDescEl.innerHTML =
                'Profil keanggotaan Anda untuk wilayah pemantauan <strong>' +
                escapeHtml(wilayah) +
                '</strong> telah disimpan dengan email <span class="mono">' +
                escapeHtml(email) +
                '</span>' +
                (notifikasi ? ' (notifikasi peringatan dini aktif).' : '.');
            }
            showSuccess = true;
            renderView(authState);
          })
          .catch(function (err) {
            setBanner(formAlert, err.message || 'Gagal menyimpan data keanggotaan.');
          })
          .finally(function () {
            if (saveBtn) {
              saveBtn.disabled = false;
              saveBtn.textContent = 'Simpan Pendaftaran';
            }
          });
      });
    }
  }

  /* --------------------------------------------------------------------------
   * 5. BOOTSTRAP PORTAL
   * ------------------------------------------------------------------------ */
  document.addEventListener('DOMContentLoaded', function () {
    initNavbarMobile();
    hydrateAdvisoryFromPortalData();

    initHomePage();
    initCuacaPage();
    initLibraryPage();
    initFenomenaPage();
    initTentangPage();
    initProfilPage();
    initDaftarPage();

    ensureAuthInitialized().catch(function () {
      authState.ready = true;
      broadcastAuth();
    });
  });

  window.SIMET_DATA = {
    MODEL_DESCRIPTIONS: MODEL_DESCRIPTIONS,
    STATIONS: STATIONS,
    DATASET_CATALOG: DATASET_CATALOG,
    TEAM_MEMBERS: TEAM_MEMBERS,
    BLORA_PHENOMENON: BLORA_PHENOMENON,
    SEARCH_INDEX: SEARCH_INDEX,
  };
})();
