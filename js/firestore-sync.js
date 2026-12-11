(function () {
  var db = null;
  var fsMod = null;
  var authMod = null;
  var currentUser = null;
  var initPromise = null;

  function initFirestore() {
    if (initPromise) return initPromise;
    initPromise = Promise.all([
      fetch('firebase-applet-config.json').then(function (r) {
        if (!r.ok) throw new Error('Config tidak ditemukan');
        return r.json();
      }),
      import('https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js'),
      import('https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js'),
      import('https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js'),
    ]).then(function (res) {
      var config = res[0];
      var appMod = res[1];
      authMod = res[2];
      fsMod = res[3];
      var app = appMod.getApps().length ? appMod.getApps()[0] : appMod.initializeApp(config);
      db = fsMod.getFirestore(app);
      if (!currentUser && authMod.getAuth(app).currentUser) {
        currentUser = authMod.getAuth(app).currentUser;
      }
      return db;
    });
    return initPromise;
  }

  function loadFromFirestore(user) {
    if (!user) return;
    initFirestore()
      .then(function () {
        return fsMod.getDoc(fsMod.doc(db, 'users', user.uid));
      })
      .then(function (snap) {
        if (!snap || !snap.exists()) return;
        var data = snap.data();
        var namaEl = document.getElementById('daftarNama');
        var emailEl = document.getElementById('daftarEmail');
        var wilayahEl = document.getElementById('daftarWilayah');
        var notifEl = document.getElementById('daftarNotifikasi');
        if (namaEl && !namaEl.dataset.dirty && data.nama) namaEl.value = data.nama;
        if (emailEl && !emailEl.dataset.dirty && data.email) emailEl.value = data.email;
        if (wilayahEl && !wilayahEl.dataset.dirty && data.wilayah) wilayahEl.value = data.wilayah;
        if (notifEl && !notifEl.dataset.dirty && typeof data.notifikasi === 'boolean') {
          notifEl.checked = data.notifikasi;
        }
      })
      .catch(function () {});
  }

  window.addEventListener('simet:auth-changed', function (e) {
    currentUser = e && e.detail ? e.detail.user : null;
    if (currentUser) loadFromFirestore(currentUser);
  });

  document.addEventListener('DOMContentLoaded', function () {
    var formCard = document.getElementById('daftarFormCard');
    if (!formCard) return;

    formCard.addEventListener('submit', function () {
      var namaEl = document.getElementById('daftarNama');
      var emailEl = document.getElementById('daftarEmail');
      var wilayahEl = document.getElementById('daftarWilayah');
      var notifEl = document.getElementById('daftarNotifikasi');
      var formAlert = document.getElementById('daftarFormAlert');
      var successDesc = document.getElementById('daftarSuccessDesc');

      var nama = namaEl ? namaEl.value.trim() : '';
      var email = emailEl ? emailEl.value.trim() : '';
      var wilayah = wilayahEl ? wilayahEl.value : 'Jawa Tengah';
      var notifikasi = notifEl ? notifEl.checked : true;

      if (!nama || !email.includes('@')) return;

      initFirestore()
        .then(function () {
          if (!currentUser) return;
          var payload = {
            uid: currentUser.uid,
            nama: nama,
            email: email,
            wilayah: wilayah,
            notifikasi: notifikasi,
            updatedAt: new Date().toISOString(),
          };
          return fsMod.setDoc(fsMod.doc(db, 'users', currentUser.uid), payload, { merge: true }).then(function () {
            if (successDesc) {
              successDesc.innerHTML =
                'Profil keanggotaan Anda untuk wilayah pemantauan <strong>' +
                wilayah +
                '</strong> telah tersimpan di database cloud dengan email <span class="mono">' +
                email +
                '</span>' +
                (notifikasi ? ' (notifikasi peringatan dini aktif).' : '.');
            }
          });
        })
        .catch(function (err) {
          if (formAlert) {
            formAlert.textContent =
              err && err.code === 'permission-denied'
                ? 'Izin Firestore ditolak. Pastikan Rules di Firebase Console sudah dipublikasikan.'
                : 'Gagal menyimpan ke database cloud: ' + (err && err.message ? err.message : '');
            formAlert.classList.remove('hidden');
          }
        });
    });
  });
})();
