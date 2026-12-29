/* PT Raja Palma - script */
    (function () {
    'use strict';
    var PORTAL = 'karyawan';
        var GAS_URL = "https://script.google.com/macros/s/AKfycbwfq5F4ysYs7H0fUxNrJ3A2fpwX0gTK87qa_HS9WMssTV0umNiLwr4zyXzC0gp-gpbG6Q/exec";
        var KT = 'hrd_token_' + PORTAL;
        var S = { token: null, peran: null, karyawan: null, hak: [], profilPromise: null };
        var NS = 'http://www.w3.org/2000/svg';
        var menuCloseTimer = null;
        var headerHideTimer = null;
        var portalAnalyticsTimer = null;
        var portalAnalyticsSedangKirim = false;
        var pengendaliHalaman = null;
        var riwayatMenuSiap = false;
        var riwayatMenu = [];
        var indeksRiwayatMenu = -1;
        var batalkanTekanLamaAktif = function () {};
        var navigasiMenuTimer = null;
        var navigasiMenuToken = 0;
        var observerRevealScroll = null;
        var observerMutasiKonten = null;
        var IKON = {
        beranda: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
        karyawan: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6"/><circle cx="17" cy="9" r="2.5"/><path d="M17.5 14c2.6.3 4.5 2.2 4.5 5"/>',
                 absensi: '<rect x="3" y="4.5" width="18" height="16" rx="2"/><path d="M3 9.5h18M8 2.5v4M16 2.5v4M8.5 15l2.5 2.5 4.5-4.5"/>',
         'kalender-libur': '<rect x="3" y="4.5" width="18" height="17" rx="2"/><path d="M3 9.5h18M8 2.5v4M16 2.5v4M8 13h.01M12 13h.01M16 13h.01M8 17h.01M12 17h.01"/>',
         administrasi: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M8 4v5m8-5v5M7 13h4m2 0h4M7 16h4m2 0h4"/>',
        disiplin: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M12 8v5M12 16.5v.01"/>',
        sop: '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V3h6v1M9 10h6M9 14h6M9 18h3"/>',
        lembur: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
        profil: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.2 3.3-7 8-7s8 2.8 8 7"/>',
        rekapan: '<path d="M4 19.5A2.5 2.5 0 016.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z"/><path d="M8 7h8M8 11h8"/>',
        akses: '<path d="M12 3 20 6v5c0 5-3.5 8-8 10-4.5-2-8-5-8-10V6z"/><path d="m8.5 12 2.3 2.3 4.8-5"/>',
        password: '<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 018 0v3M12 14v3"/>',
        opsi: '<path d="M4 6h10M4 11h10M4 16h7M16 13l3 3 3-3"/>',
        garis: '<path d="M4 6h16M4 12h16M4 18h16"/>',
                 kamera: '<path d="M14 4h-4L8 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-4z"/><circle cx="12" cy="13" r="3.5"/>',
         kapal: '<path d="M3 7 10.5 3.5 18 7l-7.5 3.5L3 7Z M3 7v9l7.5 4 2.5-1.3M10.5 10.5V20M6.7 5.2l7.5 3.5"/><circle cx="18" cy="16" r="4"/><path d="M18 13.8v2.4l1.5 1"/>',
         slip: '<path d="M6 3h12v18l-3-2-3 2-3-2-3 2V3zM9 8h6M9 12h6M9 16h3"/>',
         kalkulator: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 7h8M8 12h2m4 0h2m-8 4h2m4 0h2"/>'

        };

        var JUDUL_MODUL = { disiplin: 'Disiplin', sop: 'SOP', lembur: 'Lembur', rekapan: 'Rekapan' };
        var ID_DARI_JUDUL = { 'Profil Karyawan': 'profil', 'Ganti Password': 'password', 'Ganti Password Wajib': 'password', 'Data Karyawan': 'karyawan', 'Absensi': 'absensi', 'Lembur': 'lembur', 'Rekapan & Gaji': 'rekapan', 'Disiplin': 'disiplin', 'SOP': 'sop' };
        var DESKRIPSI_MENU = {
          beranda: 'Ringkasan portal dan akses cepat ke fitur karyawan.',
          absensi: 'Lihat kehadiran, catat dinas luar, dan periksa kalender libur.',
          lembur: 'Tinjau rincian jam lembur dan rekap berdasarkan periode.',
          rekapan: 'Lihat slip gaji dan perkiraan penghasilan berdasarkan data kerja.',
          disiplin: 'Lihat catatan dan riwayat disiplin sesuai hak akses akun Anda.',
          sop: 'Baca prosedur operasional dan panduan kerja yang tersedia.',
          karyawan: 'Telusuri direktori karyawan sesuai cakupan akses akun Anda.',
          profil: 'Periksa data profil dan informasi pribadi Anda.',
          password: 'Perbarui password untuk menjaga keamanan akun.'
        };
        var AKSI_MODUL = { disiplin: 'karyawanDisiplin', sop: 'karyawanSOP', lembur: 'karyawanLembur', rekapan: 'karyawanRekapan' };
        var TAB_MODUL = { disiplin: 'disiplin_karyawan', sop: 'sop_karyawan', lembur: 'lembur_karyawan', rekapan: 'rekapan_karyawan' };

        function $(id) { return document.getElementById(id); }
        function mulaiLoading(node) {
        if (!node) return 0;
        node._loadingRun = (node._loadingRun || 0) + 1;
        node._loadingStartedAt = Date.now();
        node.classList.remove('hidden', 'loading-selesai');
        node.setAttribute('aria-busy', 'true');
        return node._loadingRun;
        }
        function selesaikanLoading(node, hapus, run) {
        if (!node) return;
        var id = run == null ? (node._loadingRun || 0) : run;
        var sisaTampil = Math.max(0, 360 - (Date.now() - (node._loadingStartedAt || Date.now())));
        function frame(fn) { if (window.requestAnimationFrame) window.requestAnimationFrame(fn); else window.setTimeout(fn, 16); }
        window.setTimeout(function () {
          if (!node.isConnected || id !== (node._loadingRun || 0)) return;
          frame(function () { frame(function () {
            if (!node.isConnected || id !== (node._loadingRun || 0)) return;
            node.setAttribute('aria-busy', 'false');
            node.classList.add('loading-selesai');
            window.setTimeout(function () {
              if (!node.isConnected || id !== (node._loadingRun || 0)) return;
              node.classList.remove('loading-selesai');
              if (hapus) node.remove(); else node.classList.add('hidden');
            }, 240);
          }); });
        }, sisaTampil);
        } 
        function el(tag, props, kids) {
        var e = document.createElement(tag);
        if (props) Object.keys(props).forEach(function (k) {
          var v = props[k];
          if (v == null || v === false) return;
          if (k === 'text') e.textContent = v;
          else if (k === 'class') e.className = v;
          else if (k === 'value') e.value = v;
          else if (k === 'checked') e.checked = true;
          else if (k === 'on') Object.keys(v).forEach(function (ev) { e.addEventListener(ev, v[ev]); });
          else e.setAttribute(k, v === true ? '' : v);
        });
        (kids || []).forEach(function (c) {
          if (c == null) return;
          e.appendChild(typeof c === 'string' ? document.createTextNode(c) : c);
        });
        return e;
        }
        function ikon(isi) {
        var s = document.createElementNS(NS, 'svg');
        s.setAttribute('viewBox', '0 0 24 24');
        s.setAttribute('aria-hidden', 'true');
        s.innerHTML = isi;
        return s;
        }
        function btn(teks, kelas, klik) {
        var b = el('button', { type: 'button', class: 'btn ' + (kelas || ''), text: teks });
        if (klik) b.addEventListener('click', klik);
        return b;
        }
        function fieldEl(label, input, bantuan) {
        return el('label', { class: 'field' }, [el('span', { text: label }), input, bantuan ? el('small', { class: 'sub2', text: bantuan }) : null]);
        }
        function halaman(judul, sub) {
        var isi = $('isi');
        isi.innerHTML = '';
        var navAktif = document.querySelector('.nav[aria-current="page"]');
        var menuId = navAktif ? navAktif.dataset.id : ($('app').dataset.mc || '');
        if (!DESKRIPSI_MENU[menuId] && !IKON[menuId]) menuId = ID_DARI_JUDUL[judul] || menuId;
        var isiIkon = menuId === 'absensi' ? IKON.absensi : (IKON[menuId] || IKON.beranda);
        var heading = el('div', { class: 'page-heading' }, [
          el('span', { class: 'page-heading-icon', 'aria-hidden': 'true' }, [ikon(isiIkon)]),
          el('h2', { text: judul })
        ]);
        var keterangan = sub || DESKRIPSI_MENU[menuId];
        if (keterangan) heading.appendChild(el('p', { class: 'sub', text: keterangan }));
        isi.appendChild(heading);
        return isi;
        }
        function gabungTabDenganBanner(isi, tabs) {
          var heading = isi && isi.querySelector('.page-heading');
          if (!heading || !tabs) return;
          heading.classList.add('page-heading-has-tabs');
          heading.appendChild(tabs);
        }

        /* Banner modul + tab menu: tab menu melekat di bawah header saat halaman digulir (banner ikut
           menyusut jadi satu baris tab), dan halaman otomatis turun ke isi modul saat modul dipilih. */
        var bannerAktif = null, bannerUkurRO = null, bannerRaf = 0, tokenGulirIsi = 0;
        function cekBannerLengket() {
          var h = bannerAktif;
          if (!h || !h.isConnected || !h.classList.contains('strip-ready')) return;
          var atas = parseFloat(getComputedStyle(h).top) || 0;
          h.classList.toggle('is-stuck', window.scrollY > 0 && h.getBoundingClientRect().top <= atas + 0.5);
        }
        function perbaruiBannerLengket() {
          var isi = $('isi'); if (!isi) return;
          var h = isi.querySelector(':scope > .page-heading');
          if (h === bannerAktif) return;
          if (bannerUkurRO) { bannerUkurRO.disconnect(); bannerUkurRO = null; }
          bannerAktif = h;
          var tabs = h && h.querySelector(':scope > .tabs');
          if (!h || !tabs) return;
          h.classList.add('strip-ready', 'strip-init');   /* strip-init: tanpa transisi saat pengukuran awal */
          function ukur() { h.style.setProperty('--bn-hide', Math.max(0, tabs.offsetTop - 6) + 'px'); cekBannerLengket(); }
          ukur();
          requestAnimationFrame(function () { requestAnimationFrame(function () { h.classList.remove('strip-init'); }); });
          if (window.ResizeObserver) { bannerUkurRO = new ResizeObserver(ukur); bannerUkurRO.observe(h); }
        }
        function siapkanBannerLengket() {
          var isi = $('isi'); if (!isi) return;
          if (window.MutationObserver) {
            new MutationObserver(function () { requestAnimationFrame(perbaruiBannerLengket); }).observe(isi, { childList: true });
          }
          window.addEventListener('scroll', function () {
            if (!bannerRaf) bannerRaf = requestAnimationFrame(function () { bannerRaf = 0; cekBannerLengket(); });
          }, { passive: true });
          perbaruiBannerLengket();
        }
        /* Gulir otomatis ke isi modul. Menunggu konten cukup tinggi (data modul dimuat belakangan);
           berhenti jika pengguna sudah menyentuh/menggulir sendiri. */
        function gulirKeIsiModul() {
          var token = ++tokenGulirIsi, mulai = Date.now(), dibatalkan = false;
          function batal() { dibatalkan = true; }
          ['wheel', 'touchstart', 'keydown', 'pointerdown'].forEach(function (ev) {
            window.addEventListener(ev, batal, { passive: true, once: true });
          });
          function coba() {
            if (dibatalkan || token !== tokenGulirIsi) return;
            var isi = $('isi'), h = isi && isi.querySelector(':scope > .page-heading');
            if (!h || $('app').classList.contains('hidden')) return;
            var sticky = h.classList.contains('strip-ready');
            var r = h.getBoundingClientRect();
            var hdr = $('app').classList.contains('header-collapsed') || $('app').classList.contains('bar-leaving') ? 8 : 66;
            /* Posisi akhir tempat banner menempel (bukan nilai 'top' yang mungkin sedang bertransisi). */
            var atasAkhir = hdr - (parseFloat(h.style.getPropertyValue('--bn-hide')) || 0);
            var target = sticky
              ? window.scrollY + r.top - atasAkhir
              : window.scrollY + r.bottom - hdr - 6;
            var maks = document.documentElement.scrollHeight - window.innerHeight;
            if (target < 24) return;
            if (target > maks + 1) {
              if (Date.now() - mulai < 3200) setTimeout(coba, 260);
              return;
            }
            var pelan = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
            window.scrollTo({ top: target, left: 0, behavior: pelan ? 'auto' : 'smooth' });
          }
          setTimeout(coba, 460);
        }
        function siapkanAnimasiScroll() {
        var isi = $('isi');
        if (!isi || !window.IntersectionObserver || !window.MutationObserver) return;
        var pemilih = [
          '#isi > .page-heading', '#isi > .panel', '#isi > .toolbar', '#isi > .info', '#isi > .alert',
          '#isi > .tabelbungkus', '#isi > .tabs', '#isi > .beranda-welcome', '#isi > .beranda-section-title',
          '#isi > .beranda-menu-grid', '#isi > .abs-home-grid', '#isi > .lembur-view', '#isi > .payroll-pane',
          '#isi > .kalender-libur-heading', '#isi > .kalender-libur-description', '#isi > .kalender-libur-tabs',
          '#isi > .kalender-libur-list', '#isi .slip-card', '#isi .kalender-libur-card', '#isi .abs-kal-stat',
          '#isi .abs-kal-record', '#isi .payroll-calc-card', '#isi .payroll-ranking-card', '#isi .tbl tbody tr'
        ].join(',');
        var urutan = 0;
        observerRevealScroll = new IntersectionObserver(function (entries) {
          entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('scroll-revealed');
          observerRevealScroll.unobserve(entry.target);
          });
        }, { threshold: 0.08, rootMargin: '0px 0px -28px 0px' });
        function amati(akar) {
          if (akar.nodeType !== 1) return;
          var kandidat = [];
          if (akar.matches(pemilih)) kandidat.push(akar);
          Array.prototype.push.apply(kandidat, akar.querySelectorAll(pemilih));
          kandidat.forEach(function (node) {
          if (node.classList.contains('scroll-reveal')) return;
          node.classList.add('scroll-reveal');
          node.style.setProperty('--reveal-delay', (urutan++ % 5) * 45 + 'ms');
          observerRevealScroll.observe(node);
          });
        }
        amati(isi);
        observerMutasiKonten = new MutationObserver(function (mutasi) {
          mutasi.forEach(function (perubahan) {
          Array.prototype.forEach.call(perubahan.addedNodes, amati);
          });
        });
        observerMutasiKonten.observe(isi, { childList: true, subtree: true });
        }
        function panelEl(judul, kanan, kids) {
        var head = el('div', { class: 'head' }, [el('h3', { text: judul })]);
        if (kanan) head.appendChild(kanan);
        var p = el('section', { class: 'panel' }, [head]);
        (kids || []).forEach(function (k) { if (k) p.appendChild(k); });
        return p;
        }
        function tabel(headers, rows) {
        var thead = el('thead', null, [el('tr', null, headers.map(function (h) { return el('th', { text: h }); }))]);
        var tb = el('tbody');
        rows.forEach(function (r) {
          var tr = el('tr');
          r.forEach(function (c, i) {
          var td = el('td', { 'data-label': headers[i] || '' });
          if (c && c.nodeType) td.appendChild(c);
          else td.textContent = (c === '' || c == null) ? '—' : String(c);
          tr.appendChild(td);
          });
          tb.appendChild(tr);
        });
        return el('div', { class: 'tabelbungkus' }, [el('table', { class: 'tbl' }, [thead, tb])]);
        }
        function pesanError(e) { return String((e && e.message) || e).replace(/^Error:\s*/, ''); }
        function p2(n) { return ('0' + n).slice(-2); }
        function isoHari(d) { d = d || new Date(); return d.getFullYear() + '-' + p2(d.getMonth() + 1) + '-' + p2(d.getDate()); }
      /* ===== OFF PRODUKSI / MAINTENANCE / LIBUR (satu sumber kebenaran) ===== */
      var OFF_STATE = { siap: false, gagal: false, ver: 0, aturan: [], divisiByNo: Object.create(null), hlByNo: null, promise: null };

      /* Normalisasi kunci lembur dipakai bersama oleh Rekapan dan Absensi. */
      function kunciLembur(v) {
      return String(v == null ? '' : v).trim().toLowerCase();
      }

      function kunciNoAbsen(v) {
      return String(v == null ? '' : v).trim().toLowerCase().replace(/^0+(?=\d)/, '');
      }
      /* Normalisasi nilai tanggal apa pun -> 'yyyy-mm-dd'. */
      function tanggalSaja(v) {
      if (v == null || v === '') return '';
      if (v instanceof Date && !isNaN(v.getTime())) {
        return v.getFullYear() + '-' + p2(v.getMonth() + 1) + '-' + p2(v.getDate());
      }
      var s = String(v).trim();
      var m = s.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/);
      if (m) return m[1] + '-' + p2(Number(m[2])) + '-' + p2(Number(m[3]));
      return s.slice(0, 10);
      }

      /* Normalisasi kunci peta (hlByNo / divisiByNo) agar konsisten dengan kunciNoAbsen. */
      function normalisasiPetaNo(peta) {
      if (!peta) return null;
      var hasil = Object.create(null);
      if (Array.isArray(peta)) {
        peta.forEach(function (v) { hasil[kunciNoAbsen(v)] = true; });
        return hasil;
      }
      Object.keys(peta).forEach(function (k) { hasil[kunciNoAbsen(k)] = peta[k]; });
      return hasil;
      }
      /* Muat jadwal Off dari server. paksa=true -> ambil ulang (dipakai tiap membuka Cek Absensi). */
      var _reqOffId = 0;
      function muatLiburProduksi(paksa) {
      if (OFF_STATE.promise && !paksa) return OFF_STATE.promise;
      var id = ++_reqOffId;
      var p = api('karyawanLiburProduksi').then(function (r) {
        if (id !== _reqOffId) return OFF_STATE;            // abaikan respons usang
        OFF_STATE.aturan = Array.isArray(r && r.aturan) ? r.aturan : [];
        OFF_STATE.divisiByNo = normalisasiPetaNo(r && r.divisiByNo) || Object.create(null);
        OFF_STATE.hlByNo = normalisasiPetaNo(r && r.hlByNo);   // null = tidak diketahui
        OFF_STATE.siap = true; OFF_STATE.gagal = false; OFF_STATE.ver++;
        isiKamusLiburDariSheet();
        return OFF_STATE;
      }).catch(function (e) {
        OFF_STATE.promise = null;
        var m = pesanError(e);
        if (m === 'SESI_HABIS' || m === 'PERMINTAAN_DIBATALKAN') throw e;
        OFF_STATE.siap = false; OFF_STATE.gagal = true; OFF_STATE.ver++;
        return OFF_STATE;
      });
      OFF_STATE.promise = p;
      return p;
      }

      function resetOffState() {
      OFF_STATE.siap = false; OFF_STATE.gagal = false; OFF_STATE.ver++;
      OFF_STATE.aturan = []; OFF_STATE.divisiByNo = Object.create(null); OFF_STATE.hlByNo = null; OFF_STATE.promise = null;
      }
      function isiKamusLiburDariSheet() {
      (OFF_STATE.aturan || []).forEach(function (o) {
        if (!o || String(o.jenis || '').toLowerCase() !== 'libur' || o.cakupan === 'pegawai') return;
        if (!(o.divisi || []).some(function (d) { return String(d).trim() === '*'; })) return;
        var tgl = tanggalSaja(o.tanggal), alasan = String(o.alasan || '').trim();
        if (!tgl) return;
        var m = alasan.match(/^(libur nasional|cuti bersama)\s*:\s*(.*)$/i);
        if (!m) return;                       // libur perusahaan lain tetap lewat jalur "tambahan"
        if (/^cuti/i.test(m[1])) CUTI_BERSAMA[tgl] = 'Cuti Bersama ' + m[2];
        else LIBUR_NASIONAL[tgl] = m[2];
      });
      }
      /* Hari OFF = HANYA Off produksi / maintenance (sheet pengaturan_produksi_off).
      Minggu / libur nasional / cuti bersama / Jumat Aktiva BUKAN OFF: harinya dikosongkan (lihat infoLiburRutin). */
      /* Apakah aturan sheet (pengaturan_produksi_off) berlaku untuk karyawan ini. '*' = semua divisi. */
      function aturanOffKena(o, div, no) {
      if (o.cakupan === 'pegawai') {
        return !!no && (o.noAbsen || []).some(function (n) { return kunciNoAbsen(n) === no; });
      }
      return (o.divisi || []).some(function (d) {
        d = String(d || '').trim().toLowerCase();
        return d === '*' || (!!div && d === div);
      });
      }
      function infoHariOff(tgl, k) {
      tgl = String(tgl || '').trim().slice(0, 10);
      if (!/^\d{4}-\d{2}-\d{2}$/.test(tgl)) return null;
      k = k || {};
      var no = kunciNoAbsen(k.noAbsen);
      // Divisi: prioritaskan peta kanonik server, fallback ke divisi dari baris absensi.
      var divNo = OFF_STATE.divisiByNo && OFF_STATE.divisiByNo[no];
      var div = String((divNo != null && String(divNo).trim() !== '') ? divNo : (k.divisi || '')).trim().toLowerCase();
      var daftar = OFF_STATE.aturan || [];
      for (var i = 0; i < daftar.length; i++) {
        var o = daftar[i];
        if (!o) continue;
        if (tanggalSaja(o.tanggal) !== tgl) continue;
        if (String(o.jenis || '').toLowerCase() === 'libur') continue;   // libur bukan OFF
        // hlByNo: null = tidak diketahui -> jangan blokir. {} = tidak ada HL -> blokir semua.
        if (OFF_STATE.hlByNo && Object.keys(OFF_STATE.hlByNo).length && !OFF_STATE.hlByNo[no]) continue;
        if (aturanOffKena(o, div, no)) {
        var alasan = String(o.alasan || '').trim();
        return { jenis: 'produksi', ket: (alasan && alasan.toLowerCase() !== 'off') ? 'Off produksi \u2014 ' + alasan : 'Off produksi' };
        }
      }
      return null;
      }
      /* Libur rutin: libur nasional, cuti bersama, libur mingguan (Aktiva Bangunan: Jumat; divisi lain: Minggu).
      Hanya dipakai untuk MENGOSONGKAN hari tsb (tanpa baris OFF dan tanpa Alpha). Sama dengan backend absensiTanggalLibur_. */
      function infoLiburRutin(tgl, k) {
      tgl = String(tgl || '').trim().slice(0, 10);
      if (!/^\d{4}-\d{2}-\d{2}$/.test(tgl)) return null;
      var div = String((k && k.divisi) || '').trim().toLowerCase();
      var no = kunciNoAbsen(k && k.noAbsen);
      var tambahan = (OFF_STATE.aturan || []).filter(function (o) {
        return o && tanggalSaja(o.tanggal) === tgl
          && String(o.jenis || '').toLowerCase() === 'libur'
          && aturanOffKena(o, div, no);
      })[0];
      if (tambahan) return { jenis: 'libur', ket: 'Libur: ' + (String(tambahan.alasan || '').trim() || 'libur perusahaan') };
      if (LIBUR_NASIONAL[tgl]) return { jenis: 'nasional', ket: 'Libur nasional: ' + LIBUR_NASIONAL[tgl] };
      if (CUTI_BERSAMA[tgl]) return { jenis: 'cuti', ket: CUTI_BERSAMA[tgl] };
      var d0 = new Date(tgl + 'T00:00:00');
      if (isNaN(d0)) return null;
      var hari = d0.getDay();
      if (div === 'aktiva bangunan' ? hari === 5 : hari === 0) {
        return { jenis: 'mingguan', ket: hari === 5 ? 'Libur mingguan (Jumat)' : 'Libur mingguan (Minggu)' };
      }
      return null;
      }
      /* Satu pintu untuk modul absensi: OFF produksi, lalu libur rutin. */
      function statusOffTanggal(tgl, k) {
      if (OFF_STATE.gagal) return { jenis: 'unknown', ket: 'Status OFF belum dapat dimuat' };
      return infoHariOff(tgl, k) || infoLiburRutin(tgl, k);
      }
      /* Ringkasan aturan Off produksi pada satu tanggal (sudah difilter server sesuai hak akses). */
      function ringkasOffProduksi(tgl) {
      return (OFF_STATE.aturan || []).filter(function (o) { return o && o.tanggal === tgl; }).map(function (o) {
        var cakup = o.cakupan === 'pegawai' ? ((o.noAbsen || []).length + ' karyawan') : ((o.divisi || []).map(function (d) { return d === '*' ? 'Semua divisi' : d; }).join(', ') || 'divisi');
        return (o.alasan || 'Off') + ' — ' + cakup;
      });
      }
        function dmy(iso) { return iso ? String(iso).split('-').reverse().join('/') : ''; }
        function formatRupiah(n) { return 'Rp ' + Number(n || 0).toLocaleString('id-ID'); }
        function karyawanNonaktifPabrik(r) {
        r = r || {};
        var v = r.aktif;
        if (typeof v === 'boolean') return v === false;
        if (typeof v === 'number') return v === 0;
        var n = String(v == null ? '' : v).trim().toLowerCase().replace(/[ _-]+/g, ' ');
        if (['false', '0', 'nonaktif', 'tidak aktif', 'non active', 'inactive', 'no', 'tidak', 'off'].indexOf(n) >= 0) return true;
        if (['true', '1', 'aktif', 'active', 'ya', 'yes', 'on'].indexOf(n) >= 0) return false;
        // Fallback untuk data lama yang belum mengirim kolom aktif, tetapi punya tanggal nonaktif.
        return !n && !!String(r.tglNonaktif || '').trim();
        }
        function lamaKerja(dari, sampai) {
        if (!dari) return '';
        var a = new Date(dari + 'T00:00:00'), b = sampai ? new Date(sampai + 'T00:00:00') : new Date();
        if (isNaN(a) || b < a) return '';
        var bln = (b.getFullYear() - a.getFullYear()) * 12 + b.getMonth() - a.getMonth();
        if (b.getDate() < a.getDate()) bln--;
        if (bln < 0) bln = 0;
        var th = Math.floor(bln / 12);
        return (th ? th + ' tahun ' : '') + (bln % 12) + ' bulan';
        }
        function simpanToken(t) { try { if (t) sessionStorage.setItem(KT, t); else sessionStorage.removeItem(KT); } catch (e) {} }
        function bacaToken() { try { return sessionStorage.getItem(KT); } catch (e) { return null; } }
    function aturTema(gelap) {
      var tema = gelap ? 'dark' : 'light';
      var root = document.documentElement;
      var rootStyle = root.style;
      var temaSebelumnya = root.getAttribute('data-theme');
      var transisiTema = !!temaSebelumnya && temaSebelumnya !== tema;
      if (transisiTema) {
        clearTimeout(root._rpThemeTransitionTimer);
        root.classList.add('theme-transitioning');
      }
      var kunciWarna = ['bg', 'paper', 'side', 'hd', 'ac', 'ac2', 'mut'];

      if (gelap) {
        kunciWarna.forEach(function (k) {
          rootStyle.removeProperty('--' + k);
        });
      } else {
        var palet = 'sky';
        var latar = '';
        try {
          palet = localStorage.getItem('hrd_palett') || 'sky';
          latar = localStorage.getItem('hrd_latar_custom') || '';
        } catch (e) {}
        var warna = (typeof PALET_TEMA !== 'undefined' && PALET_TEMA[palet])
          || (typeof PALET_TEMA !== 'undefined' && PALET_TEMA.sky)
          || null;
        if (warna) {
          kunciWarna.forEach(function (k) {
            rootStyle.setProperty('--' + k, warna[k]);
          });
          if (latar) rootStyle.setProperty('--bg', latar);
        }
      }

      root.setAttribute('data-theme', tema);
      var label = gelap ? 'Aktifkan mode terang' : 'Aktifkan mode gelap';
      ['themeToggle', 'loginThemeToggle'].forEach(function (id) {
        var tombol = $(id);
        if (!tombol) return;
        tombol.innerHTML = '';
        var gambar = ikon(gelap
          ? '<path d="M20.985 12.486A9 9 0 1 1 11.514 3.015a7 7 0 0 0 9.471 9.471Z"/><path d="m19 2 .7 2.3L22 5l-2.3.7L19 8l-.7-2.3L16 5l2.3-.7L19 2Z"/>'
          : '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/>');
        gambar.classList.add('ikon-tema');
        tombol.appendChild(gambar);
        tombol.setAttribute('aria-label', label);
        tombol.title = label;
      });
      try { localStorage.setItem('hrd_tema', tema); } catch (e) {}
      if (transisiTema) {
        root._rpThemeTransitionTimer = setTimeout(function () {
          root.classList.remove('theme-transitioning');
          root._rpThemeTransitionTimer = null;
        }, 210);
      }
    }

        var TOAST_META = {
        success: { judul: 'Berhasil', ikon: '<path d="M20 6 9 17l-5-5"/>' },
        error: { judul: 'Gagal', ikon: '<circle cx="12" cy="12" r="9"/><path d="m15 9-6 6M9 9l6 6"/>' },
        warning: { judul: 'Perhatian', ikon: '<path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><path d="M12 9.5v4M12 17v.01"/>' },
        info: { judul: 'Informasi', ikon: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 7.5v.01"/>' }
        };
        function tutupToast(t) {
        if (!t || !t.parentNode || t.classList.contains('out')) return;
        t.classList.add('out');
        setTimeout(function () { if (t.parentNode) t.remove(); }, 230);
        }
        function toast(teks, jenis) {
        var pesan = String(teks == null ? '' : teks);
        if (pesan === 'PERMINTAAN_DIBATALKAN') return;
        var tipe = jenis || (/gagal|error|tidak dapat|tidak bisa|invalid|exception|bermasalah|ditolak|belum berhasil/i.test(pesan) ? 'error' : (/peringatan|periksa|pastikan|minimal|harus|belum lengkap|tidak ditemukan|kosong|terlebih dahulu|tidak diizinkan|izinkan/i.test(pesan) ? 'warning' : (/berhasil|tersimpan|disimpan|diperbarui|dihapus|selesai|sukses|diimpor|diekspor|terbuat|diaktifkan|dinonaktifkan|terkirim|diubah|diajukan/i.test(pesan) ? 'success' : 'info')));
        var meta = TOAST_META[tipe];
        var stack = $('toastStack');
        if (!stack) { stack = el('div', { id: 'toastStack' }); document.body.appendChild(stack); }
        while (stack.children.length >= 4) stack.firstChild.remove();
        var dur = tipe === 'error' ? 8 : 5;
        var bar = el('div', { class: 'toast-bar', style: 'animation-duration:' + dur + 's' });
        var tutup = el('button', { type: 'button', class: 'toast-close', 'aria-label': 'Tutup notifikasi' }, [ikon('<path d="M6 6l12 12M18 6 6 18"/>')]);
        var t = el('div', { class: 'toast toast-' + tipe, role: tipe === 'error' ? 'alert' : 'status' }, [
          el('div', { class: 'toast-ico', 'aria-hidden': 'true' }, [ikon(meta.ikon)]),
          el('div', { class: 'toast-body' }, [el('strong', { class: 'toast-title', text: meta.judul }), el('p', { class: 'toast-msg', text: pesan })]),
          tutup, bar
        ]);
        tutup.addEventListener('click', function () { tutupToast(t); });
        bar.addEventListener('animationend', function () { tutupToast(t); });
        setTimeout(function () { if (t.parentNode && getComputedStyle(bar).animationName === 'none') tutupToast(t); }, dur * 1000);
        stack.appendChild(t);
        }

        function pasangPerlindunganInteraksi() {
        var notifikasiTerakhir = 0;
        var tekanTimer = null;
        var titikTekan = null;

        function bisaDiedit(target) {
          return !!(target && target.closest && target.closest('input, textarea, select, [contenteditable="true"], [contenteditable=""]'));
        }
        function beriPeringatan(pesan) {
          var sekarang = Date.now();
          if (sekarang - notifikasiTerakhir < 1200) return;
          notifikasiTerakhir = sekarang;
          toast(pesan, 'warning');
        }
        function batalkanTekanLama() {
          clearTimeout(tekanTimer);
          tekanTimer = null;
          titikTekan = null;
        }
        batalkanTekanLamaAktif = batalkanTekanLama;

        document.addEventListener('contextmenu', function (e) {
          if (bisaDiedit(e.target)) return;
          e.preventDefault();
          beriPeringatan('Fitur ini tidak tersedia di halaman ini.');
        });
        document.addEventListener('selectstart', function (e) {
          if (bisaDiedit(e.target)) return;
          e.preventDefault();
          beriPeringatan('Teks pada halaman ini tidak dapat dipilih atau disalin.');
        });
        document.addEventListener('touchstart', function (e) {
          if (e.touches.length !== 1 || bisaDiedit(e.target) || (e.target.closest && e.target.closest('button, a'))) {
          batalkanTekanLama();
          return;
          }
          var sentuhan = e.touches[0];
          titikTekan = { x: sentuhan.clientX, y: sentuhan.clientY };
          clearTimeout(tekanTimer);
          tekanTimer = setTimeout(function () {
          beriPeringatan('Fitur tekan lama tidak tersedia di halaman ini.');
          batalkanTekanLama();
          }, 600);
        }, { passive: true });
        document.addEventListener('touchmove', function (e) {
          if (!titikTekan || !e.touches.length) return;
          var sentuhan = e.touches[0];
          if (Math.abs(sentuhan.clientX - titikTekan.x) > 12 || Math.abs(sentuhan.clientY - titikTekan.y) > 12) batalkanTekanLama();
        }, { passive: true });
        document.addEventListener('touchend', batalkanTekanLama, { passive: true });
        document.addEventListener('touchcancel', batalkanTekanLama, { passive: true });
        }

        function bukaModal(judul, isi, tombol, onClose) {
        var overlay = el('div', { class: 'overlay' }), tutup;
        function esk(e) { if (e.key === 'Escape') tutup(); }
        tutup = function () {
          if (!overlay.parentNode) return;
          overlay.remove();
          document.removeEventListener('keydown', esk);
          if (onClose) onClose();
        };
        var foot = el('div', { class: 'mf' }), tombolTutup = [];
        (tombol || []).forEach(function (t) {
          var b = el('button', { type: 'button', class: 'btn ' + (t.kelas || ''), text: t.teks });
          b.addEventListener('click', function () { t.klik(tutup, b); });
          if (String(t.teks || '').trim().toLowerCase() === 'tutup') tombolTutup.push(b);
          else foot.appendChild(b);
        });
        tombolTutup.forEach(function (b) { foot.appendChild(b); });
        var box = el('div', { class: 'modal', role: 'dialog', 'aria-modal': 'true', 'aria-label': judul }, [
          el('div', { class: 'mh' }, [el('h3', { text: judul })]),
          el('div', { class: 'mb' }, isi),
          foot
        ]);
        overlay.appendChild(box);
        document.body.appendChild(overlay);
        document.addEventListener('keydown', esk);
        var f = box.querySelector('input,select,textarea'); if (f) f.focus();
        return { tutup: tutup, box: box, foot: foot };
        }
        function konfirmasi(judul, teks, labelYa, bahaya) {
        return new Promise(function (selesai) {
          var ya = false;
          bukaModal(judul, [el('p', { text: teks })], [
          { teks: 'Batal', klik: function (t) { t(); } },
          { teks: labelYa, kelas: bahaya ? 'bahaya' : 'primary', klik: function (t) { ya = true; t(); } }
          ], function () { selesai(ya); });
        });
        }
        function tutupMenu() {
        document.querySelectorAll('.menu-pop').forEach(function (m) { m.classList.add('hidden'); });
        document.querySelectorAll('.menu-toggle').forEach(function (b) { b.setAttribute('aria-expanded', 'false'); });
        }
        function posisikanMenuProfil() {
        var tombol = $('profilToggle'), menu = $('profilMenu');
        if (!tombol || !menu || menu.classList.contains('hidden')) return;
        var batas = 12, rect = tombol.getBoundingClientRect();
        var lebar = menu.offsetWidth, tinggi = menu.offsetHeight;
        var vw = document.documentElement.clientWidth, vh = window.innerHeight;
        var kiri = Math.max(batas, Math.min(vw - lebar - batas, rect.left + (rect.width - lebar) / 2));
        var atas = rect.bottom + 8;
        if (atas + tinggi > vh - batas) atas = rect.top - tinggi - 8;
        atas = Math.max(batas, Math.min(vh - tinggi - batas, atas));
        menu.style.left = kiri + 'px';
        menu.style.top = atas + 'px';
        }

        function fileGambarValid(file) {
        if (!file) return false;
        var ext = String(file.name || '').match(/\.([^.]+)$/), ekstensi = ext && /^(jpe?g|png|webp|gif)$/i.test(ext[1]);
        var mime = !file.type || /^image\/(jpeg|png|webp|gif)$/i.test(file.type);
        return !!ekstensi && mime;
        }
      function fileGambarValid(file) {
        if (!file) return false;
        var ext = String(file.name || '').match(/\.([^.]+)$/);
        var extOk = !!ext && /^(jpe?g|png|webp|gif|heic|heif|bmp|avif)$/i.test(ext[1]);
        var mimeOk = /^image\//i.test(file.type || '');
        return mimeOk || extOk;
      }

      // Membaca gambar dengan orientasi EXIF yang benar (foto HP tidak miring).
      function bacaGambarUntukKompres(file) {
        return new Promise(function (ok, gagal) {
          function viaImg() {
            var url = URL.createObjectURL(file), img = new Image();
            img.onload = function () {
              ok({ sumber: img, w: img.naturalWidth, h: img.naturalHeight, bersih: function () { URL.revokeObjectURL(url); } });
            };
            img.onerror = function () {
              URL.revokeObjectURL(url);
              gagal(new Error('Foto tidak dapat diproses. Coba ambil ulang foto atau pilih format JPG/PNG.'));
            };
            img.src = url;
          }
          try {
            if (window.createImageBitmap) {
              createImageBitmap(file, { imageOrientation: 'from-image' }).then(function (bmp) {
                ok({ sumber: bmp, w: bmp.width, h: bmp.height, bersih: function () { try { bmp.close(); } catch (e) {} } });
              }).catch(viaImg);
            } else viaImg();
          } catch (e) { viaImg(); }
        });
      }

      /* Kompres JPEG hanya dengan menurunkan kualitas; dimensi foto tetap dipertahankan. */
      function kompresCanvasJpeg(canvas, targetByte) {
        targetByte = targetByte || 220 * 1024;
        var kualitas = [0.88, 0.78, 0.68, 0.58, 0.48, 0.38, 0.28, 0.2, 0.14, 0.1];
        var data = '';
        for (var i = 0; i < kualitas.length; i++) {
          data = canvas.toDataURL('image/jpeg', kualitas[i]);
          if (Math.round((data.length - data.indexOf(',') - 1) * 0.75) <= targetByte) return data;
        }
        return data;
      }

      /* Kompres JPEG dengan menurunkan kualitas tanpa mengubah dimensi foto.
      cap  : teks cap waktu di pojok bawah (null = tanpa cap)
      opsi : { targetByte } */
      function kompresFoto(file, cap, maks, opsi) {
        opsi = opsi || {};
        var targetByte = opsi.targetByte || 350 * 1024;
        var daftarKualitas = [0.88, 0.78, 0.68, 0.58, 0.48, 0.38, 0.28, 0.2, 0.14, 0.1];
        return bacaGambarUntukKompres(file).then(function (g) {
          var cv = document.createElement('canvas');
          var cx = cv.getContext('2d');
          var data = '';
          try {
            cv.width = g.w; cv.height = g.h;
            cx.fillStyle = '#fff'; cx.fillRect(0, 0, g.w, g.h);
            cx.drawImage(g.sumber, 0, 0, g.w, g.h);
            if (cap) {
              var fs = Math.max(14, Math.round(g.w * .022)), pad = 12;
              cx.font = 'bold ' + fs + 'px system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
              cx.fillStyle = 'rgba(0,0,0,.68)';
              cx.fillRect(0, g.h - fs - pad * 1.5, g.w, fs + pad * 1.5);
              cx.fillStyle = '#fff';
              cx.fillText('PT RAJA PALMA | ' + cap, pad, g.h - pad);
            }
            for (var i = 0; i < daftarKualitas.length; i++) {
              data = cv.toDataURL('image/jpeg', daftarKualitas[i]);
              var byte = Math.round((data.length - data.indexOf(',') - 1) * 0.75);
              if (byte <= targetByte) break;
            }
          } finally {
            g.bersih();
            cv.width = 1; cv.height = 1;
          }
          if (!data || data.length < 100) throw new Error('Foto tidak dapat diproses perangkat ini. Coba pilih atau ambil ulang foto.');
          return { nama: file.name.replace(/\.[^.]+$/, '') + '.jpg', mimeType: 'image/jpeg', data: data };
        });
      }
                 function kartuPilihanModul(judul, deskripsi, jenis, ikonIsi, aksi) {
         var kartu = el('button', { type: 'button', class: 'abs-home-card ' + (jenis || ''), 'aria-label': judul });
         kartu.appendChild(el('span', { class: 'abs-home-icon' }, [ikon(ikonIsi)]));
         kartu.appendChild(el('strong', { text: judul }));
         kartu.appendChild(el('span', { class: 'abs-home-desc', text: deskripsi }));
         kartu.appendChild(el('span', { class: 'abs-home-cta' }, [el('span', { text: 'Buka menu' }), ikon('<path d="M5 12h14M13 6l6 6-6 6"/>')]));
         kartu.addEventListener('click', aksi);
         return kartu;
         }
         function kartuPilihanAbsensi(judul, deskripsi, jenis, ikonIsi, aksi) {
         return kartuPilihanModul(judul, deskripsi, jenis, ikonIsi, aksi);
         }
         function renderPilihanModul(judul, deskripsi, pilihan) {
         var isi = halaman(judul, deskripsi);
         var grid = el('div', { class: 'abs-home-grid' });
         pilihan.forEach(function (item) {
           grid.appendChild(kartuPilihanModul(item.judul, item.deskripsi, item.jenis, item.ikon, item.aksi));
         });
         isi.appendChild(grid);
         }


        async function panggil(aksi, param) {
        var res, pengendali = pengendaliHalaman;
        try {
          var opsi = {
          method: 'POST',
          redirect: 'follow',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify({ aksi: aksi, token: S.token, param: param || {} })
          };
          if (pengendali) opsi.signal = pengendali.signal;
          var r = await fetch(GAS_URL, opsi);
          res = await r.json();
          if (pengendali && pengendali.signal.aborted) throw new Error('PERMINTAAN_DIBATALKAN');
        } catch (e) {
          if ((pengendali && pengendali.signal.aborted) || (e && e.message === 'PERMINTAAN_DIBATALKAN')) {
          throw new Error('PERMINTAAN_DIBATALKAN');
          }
          throw new Error('Gagal terhubung ke server.');
        }
        if (res && res.pesan === 'SESI_HABIS') { sesiHabis(); throw new Error('SESI_HABIS'); }
        return res;
        }
        async function api(aksi, param) {
        var res = await panggil(aksi, param);
        if (!res || !res.ok) throw new Error((res && res.pesan) || 'Permintaan gagal.');
        return res;
        }

        /* Daftar divisi: sumber sama dengan Portal Admin (aksi portalDivisiDaftar). */
        var divisiPortal = [];
        async function muatDivisiPortal() {
        try {
          var r = await api('portalDivisiDaftar');
          var baru = Array.from(new Set((r.divisi || []).map(function (d) {
          return String(typeof d === 'object' && d ? (d.divisi || d.nama || '') : d || '').trim();
          }).filter(Boolean))).sort(function (a, b) { return a.localeCompare(b, 'id', { sensitivity: 'base' }); });
          if (baru.length) divisiPortal = baru;
        } catch (e) {
          if (pesanError(e) === 'SESI_HABIS') throw e;
        }
        return divisiPortal;
        }

        function kirimHeartbeatPortal() {
        if (PORTAL !== 'karyawan' || !S.token || portalAnalyticsSedangKirim) return;
        portalAnalyticsSedangKirim = true;
        panggil('portalAnalyticsPing').catch(function () {}).finally(function () {
          portalAnalyticsSedangKirim = false;
        });
        }
        function mulaiHeartbeatPortal() {
        if (PORTAL !== 'karyawan' || !S.token) return;
        clearInterval(portalAnalyticsTimer);
        kirimHeartbeatPortal();
        portalAnalyticsTimer = setInterval(kirimHeartbeatPortal, 60000);
        }
        function hentikanHeartbeatPortal() {
        clearInterval(portalAnalyticsTimer);
        portalAnalyticsTimer = null;
        portalAnalyticsSedangKirim = false;
        }
        document.addEventListener('visibilitychange', function () {
        if (!document.hidden) kirimHeartbeatPortal();
        });

        function peranCocok(p) { return PORTAL === 'admin' ? p === 'admin' : p !== 'admin'; }
        function cabutToken(t) {
        if (t) fetch(GAS_URL, { method: 'POST', body: JSON.stringify({ aksi: 'keluar', token: t, param: {} }) }).catch(function () {});
        }
        function tampilPesan(t) { var p = $('pesan'); p.textContent = t || ''; p.classList.toggle('hidden', !t); }

        async function masuk() {
        var req = ambilLogin();
        if (!req) return;
        var b = $('masuk');
        var skeleton = $('loginLoading');
        var skeletonRun = skeleton ? (skeleton._loginLoadingRun = (skeleton._loginLoadingRun || 0) + 1) : 0;
        var ikonTemaLogin = $('loginThemeToggle');
        function sembunyikanSkeleton() {
          if (skeleton) {
            skeleton.classList.remove('is-visible');
            skeleton.classList.add('is-leaving');
            window.setTimeout(function () {
              if (skeleton._loginLoadingRun !== skeletonRun) return;
              skeleton.classList.add('hidden');
              skeleton.classList.remove('is-leaving');
            }, 410);
          }
          if (ikonTemaLogin) ikonTemaLogin.classList.remove('login-loading-toggle');
        }
        tampilPesan('');
        if (skeleton) {
          skeleton.classList.remove('hidden', 'is-leaving', 'is-visible');
          window.requestAnimationFrame(function () {
            if (skeleton._loginLoadingRun === skeletonRun && !skeleton.classList.contains('is-leaving')) skeleton.classList.add('is-visible');
          });
        }
        if (ikonTemaLogin) ikonTemaLogin.classList.add('login-loading-toggle');
        b.disabled = true; b.textContent = 'Memeriksa';
        try {
          var res = await panggil(req.aksi, req.param);
          if (!res || !res.ok) throw new Error((res && res.pesan) || 'Login gagal.');
          if (!peranCocok(res.peran)) {
          cabutToken(res.token);
          throw new Error(PORTAL === 'admin' ? 'Akun ini bukan admin. Gunakan Portal Karyawan.' : 'Akun admin tidak dapat masuk di sini. Gunakan Portal Admin.');
          }
          S.token = res.token; S.peran = res.peran; S.karyawan = res.karyawan || null; S.hak = res.hakAkses || [];
          simpanToken(S.token);
          bersihLogin();
          bukaAplikasi();
          mulaiHeartbeatPortal();
          window.setTimeout(sembunyikanSkeleton, 300);
        } catch (e) {
          sembunyikanSkeleton();
          tampilPesan(pesanError(e));
        } finally {
          b.disabled = false; b.textContent = 'Masuk ke Portal';
        }
        }

        function bersihkanTampilan() {
        clearTimeout(headerHideTimer);
        aturHeaderRingkas(false);
        $('isi').innerHTML = ''; $('menu').innerHTML = '';
        document.querySelectorAll('.overlay').forEach(function (o) { o.remove(); });
        var ts = $('toastStack'); if (ts) ts.innerHTML = '';
        $('app').classList.add('hidden'); $('login').classList.remove('hidden');
        }
        function resetSesi() {
        hentikanHeartbeatPortal();
        if (pengendaliHalaman) pengendaliHalaman.abort();
        pengendaliHalaman = null;
        batalkanTekanLamaAktif();
        S.profilPromise = null; S.token = null; S.peran = null; S.karyawan = null; S.hak = []; simpanToken(null);
        resetOffState();
        }
        function sesiHabis() { resetSesi(); bersihkanTampilan(); tampilPesan('Sesi habis. Silakan login lagi.'); }
        function keluar() { var t = S.token; resetSesi(); bersihkanTampilan(); tampilPesan(''); cabutToken(t); }

        function jadwalkanTutupMenu() {
        clearTimeout(menuCloseTimer);
        if (!$('app').classList.contains('nav-open') || !window.matchMedia('(min-width: 801px)').matches) return;
        menuCloseTimer = setTimeout(function () {
          if (window.matchMedia('(min-width: 801px)').matches) aturMenu(false);
        }, 5000);
        }
        /* Header menciut/muncul. Saat menciut: header naik dengan tepi bergelombang, lalu avatar
           muncul sebagai lingkaran. Saat muncul: header turun dengan gelombang. Konten ikut
           naik/turun lewat transisi padding di CSS (kelas bar-leaving / header-collapsed). */
        var headerAnimTimer = null;
        /* Kecepatan ombak: satu nilai untuk header dan lembar "Lainnya" (selaras dengan CSS 1.6s). */
        var DURASI_OMBAK = 1600;
        /* Satu mesin ombak untuk semua elemen (header dan lembar "Lainnya").
           Tepi elemen dipotong berbentuk gelombang yang mengalir; tingginya mulai dan berakhir 0.
           sisi: 'bawah' (header) atau 'atas' (lembar). arah: 1 = kiri ke kanan, -1 = kanan ke kiri.
           Tanpa arah = hentikan dan bersihkan. */
        function ombakTepi(elemen, sisi, arah, durasi, puncak) {
          if (!elemen) return;
          cancelAnimationFrame(elemen.__ombakFrame || 0);
          elemen.style.clipPath = '';
          if (!arah) return;
          var mulai = null, lama = Math.max(1, Number(durasi) || 1600);
          function gambar(waktu) {
            if (!elemen.isConnected) return;
            if (mulai === null) mulai = waktu;
            var k = Math.min(1, (waktu - mulai) / lama);
            if (k >= 1) { elemen.style.clipPath = ''; return; }
            var w = elemen.offsetWidth, h = elemen.offsetHeight;
            if (!w || !h) { elemen.__ombakFrame = requestAnimationFrame(gambar); return; }
            var halus = k * k * (3 - 2 * k);
            var tinggi = puncak * Math.pow(Math.sin(Math.PI * k), 0.8);
            var geser = arah * halus * w;
            var atas = sisi === 'atas';
            var titik = atas ? ['0px ' + h + 'px', w + 'px ' + h + 'px'] : ['0px 0px', w + 'px 0px'];
            for (var x = w; x > -8; x -= 8) {
              var px = Math.max(x, 0);
              var selubung = Math.sin(Math.PI * px / w);
              var fase = (px - geser) * Math.PI * 4 / w;
              var gel = tinggi * selubung * (0.55 + 0.45 * Math.sin(fase));
              titik.push(px + 'px ' + (atas ? gel : h - gel).toFixed(1) + 'px');
            }
            elemen.style.clipPath = 'polygon(' + titik.join(',') + ')';
            elemen.__ombakFrame = requestAnimationFrame(gambar);
          }
          elemen.__ombakFrame = requestAnimationFrame(gambar);
        }
        function ombakHeader(arah, durasi) {
          ombakTepi(document.querySelector('#app .bar'), 'bawah', arah, durasi || DURASI_OMBAK, 12);
        }
        function aturHeaderRingkas(ringkas) {
          var app = $('app'), tombol = $('profilToggle'), bottomNav = $('bottomNav');
          if (!app || !tombol) return;
          var sudahRingkas = app.classList.contains('header-collapsed');
          var sedangKeluar = app.classList.contains('bar-leaving');
          var perluMuncul = sudahRingkas || sedangKeluar;
          var animasi = !app.classList.contains('hidden') &&
            !(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
          clearTimeout(headerAnimTimer);
          app.classList.remove('bar-leaving', 'bar-wave-in', 'bar-pop');
          ombakHeader();

          if (ringkas) {
            if (sudahRingkas) {
              app.classList.add('header-collapsed');
            } else if (animasi) {
              app.classList.add('bar-leaving');
              ombakHeader(-1, DURASI_OMBAK);
              headerAnimTimer = setTimeout(function () {
                app.classList.remove('bar-leaving');
                app.classList.add('header-collapsed', 'bar-pop');
                headerAnimTimer = setTimeout(function () { app.classList.remove('bar-pop'); }, 560);
              }, 1620);
            } else {
              app.classList.add('header-collapsed');
            }
          } else {
            app.classList.remove('header-collapsed');
            if (perluMuncul && animasi) {
              var bar = document.querySelector('#app .bar');
              if (bar) {
                bar.style.animation = 'none';
                bar.style.transform = 'translateY(0)';
                void bar.offsetHeight;
                bar.style.removeProperty('animation');
                bar.style.removeProperty('transform');
              }
              app.classList.add('bar-wave-in');
              ombakHeader(1, DURASI_OMBAK);
              headerAnimTimer = setTimeout(function () { app.classList.remove('bar-wave-in'); }, 1620);
            }
          }
          if (bottomNav) bottomNav.classList.toggle('is-compact', ringkas && !bottomNav.classList.contains('hidden'));
          ikutiPill(800);
          tombol.setAttribute('aria-label', ringkas ? 'Tampilkan header' : 'Profil karyawan');
          tombol.title = ringkas ? 'Tampilkan header' : 'Profil karyawan';
        }
        function jadwalkanHeaderRingkas(jeda) {
          clearTimeout(headerHideTimer);
          headerHideTimer = setTimeout(function () {
            var app = $('app'), menuProfil = $('profilMenu');
            if (!app || app.classList.contains('hidden')) return;
            var lembarMenu = $('moreSheet');
            if (app.classList.contains('nav-open') || (menuProfil && !menuProfil.classList.contains('hidden')) || (lembarMenu && lembarMenu.classList.contains('is-open'))) {
              jadwalkanHeaderRingkas(2500);
              return;
            }
            aturHeaderRingkas(true);
          }, jeda);
        }
        /* Navigasi bawah (mobile): pintasan ke pilih() yang sama dengan menu samping.
           "Lainnya" membuka lembar menu dari bawah berisi modul yang tidak muat di bar. */
        function bangunBottomNav(daftar, admin) {
          var bn = $('bottomNav'); if (!bn) return;
          ['moreSheet', 'moreBackdrop'].forEach(function (id) { var lama = $(id); if (lama) lama.remove(); });
          bn.innerHTML = '';
          bn.appendChild(el('span', { class: 'nav-pill', 'aria-hidden': 'true' }));
          bn.classList.toggle('hidden', !!admin);
          if (admin) return;
          var ada = {}; daftar.forEach(function (m) { ada[m.id] = true; });
          var butir = [{ id: 'beranda', n: 'Dashboard' }, { id: 'profil', n: 'Profil' }, { id: 'absensi', n: 'Absensi' }, { id: 'lembur', n: 'Lembur' }]
            .filter(function (m) { return m.id === 'beranda' || m.id === 'profil' || ada[m.id]; });
          var dipakai = {}; butir.forEach(function (m) { dipakai[m.id] = true; });
          var lainnya = daftar.filter(function (m) { return !dipakai[m.id]; });
          lainnya.push({ id: 'password', n: 'Ganti Password', k: 'Keamanan akun' });

          var backdrop = el('div', { id: 'moreBackdrop', class: 'more-backdrop' });
          var sheet = el('div', { id: 'moreSheet', class: 'more-sheet', role: 'dialog', 'aria-modal': 'true', 'aria-label': 'Menu lainnya', 'aria-hidden': 'true' });
          sheet.appendChild(el('div', { class: 'more-grip', 'aria-hidden': 'true' }));
          sheet.appendChild(el('p', { class: 'more-title', text: 'Menu lainnya' }));
          var lain = el('button', { type: 'button', class: 'bnav', 'aria-label': 'Menu lainnya', 'aria-haspopup': 'dialog', 'aria-expanded': 'false' });
          function aturLembar(buka) {
            if (buka === sheet.classList.contains('is-open')) return;
            var animasi = !(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
            sheet.classList.toggle('is-open', buka);
            sheet.classList.remove('wave-opening');
            backdrop.classList.toggle('is-open', buka);
            sheet.setAttribute('aria-hidden', String(!buka));
            lain.setAttribute('aria-expanded', String(buka));
            if (!animasi) { ombakTepi(sheet); return; }
            /* Ombak yang sama dengan header: muncul (kiri ke kanan) dan keluar (kanan ke kiri). */
            if (buka) {
              ombakTepi(sheet, 'atas', 1, DURASI_OMBAK, 14);
              requestAnimationFrame(function () {
                if (sheet.classList.contains('is-open')) sheet.classList.add('wave-opening');
              });
            } else {
              ombakTepi(sheet, 'atas', -1, DURASI_OMBAK, 14);
            }
          }
          var urutanGelombang = 0;
          lainnya.forEach(function (m) {
            var it = el('button', { type: 'button', class: 'more-item', 'data-mc': m.id });
            it.style.setProperty('--more-wave-order', String(lainnya.length - urutanGelombang - 1));
            urutanGelombang++;
            var ik = el('span', { class: 'more-icon' });
            ik.appendChild(ikon(IKON[m.id] || IKON.administrasi));
            it.appendChild(ik);
            it.appendChild(el('span', { class: 'more-copy' }, [el('strong', { text: m.n }), el('small', { text: m.k || '' })]));
            it.addEventListener('click', function () { aturLembar(false); aturHeaderRingkas(false); pilih(m.id); });
            sheet.appendChild(it);
          });
          backdrop.addEventListener('click', function () { aturLembar(false); });
          $('app').appendChild(backdrop);
          $('app').appendChild(sheet);
          window.__rpTutupLembar = function () { aturLembar(false); };
          if (!window.__rpMoreEsc) {
            window.__rpMoreEsc = true;
            document.addEventListener('keydown', function (e) {
              var sh = $('moreSheet');
              if (e.key === 'Escape' && sh && sh.classList.contains('is-open') && window.__rpTutupLembar) window.__rpTutupLembar();
            });
          }

          butir.forEach(function (m) {
            var tombol = el('button', { type: 'button', class: 'bnav', 'data-id': m.id, 'aria-label': m.n });
            tombol.appendChild(ikon(IKON[m.id] || IKON.profil));
            tombol.appendChild(el('span', { text: m.n }));
            tombol.addEventListener('click', function () {
              /* Navbar sedang menciut: ikon yang tersisa hanya untuk membuka navbar, bukan memilih menu. */
              if (bn.classList.contains('is-compact')) { aturHeaderRingkas(false); jadwalkanHeaderRingkas(8000); return; }
              aturLembar(false); aturHeaderRingkas(false); pilih(m.id);
            });
            bn.appendChild(tombol);
          });
          lain.appendChild(ikon('<circle cx="5" cy="12" r="1.3"/><circle cx="12" cy="12" r="1.3"/><circle cx="19" cy="12" r="1.3"/>'));
          lain.appendChild(el('span', { text: 'Lainnya' }));
                      lain.addEventListener('click', function (e) {
              e.stopPropagation();
              /* Navbar sedang menciut: hanya buka navbar, jangan langsung membuka lembar "Lainnya". */
              if (bn.classList.contains('is-compact')) { aturHeaderRingkas(false); jadwalkanHeaderRingkas(8000); return; }
              aturLembar(!sheet.classList.contains('is-open'));
            });

          bn.appendChild(lain);
          bn.style.setProperty('--bn', String(butir.length + 1));
          bn.style.setProperty('--bi', '0');
        }
        /* Satu "pil" penanda menu aktif yang mengikuti tombol aktif (juga saat navbar melebar/menciut),
           dan menyimpan jarak atas navbar ke dasar layar (--nav-top) agar tombol tema melayang ikut naik-turun. */
        function posisiPill() {
          var root = document.documentElement, bn = $('bottomNav'), app = $('app');
          if (!bn || !app || app.classList.contains('hidden') || bn.classList.contains('hidden') || !bn.offsetHeight) {
            root.style.setProperty('--nav-top', '0px');
            return;
          }
          var rb = bn.getBoundingClientRect();
          root.style.setProperty('--nav-top', Math.max(0, Math.round(window.innerHeight - rb.top)) + 'px');
          var p = bn.querySelector('.nav-pill'); if (!p) return;
          var a = bn.querySelector('.bnav[aria-current="page"]');
          if (!a) { p.style.opacity = '0'; return; }
          var ra = a.getBoundingClientRect();
          p.style.opacity = '1';
          p.style.width = ra.width + 'px'; p.style.height = ra.height + 'px';
          p.style.transform = 'translate(' + (ra.left - rb.left) + 'px,' + (ra.top - rb.top) + 'px)';
        }
        function ikutiPill(ms) {
          var t0 = performance.now();
          (function f(t) { posisiPill(); if (t - t0 < ms) requestAnimationFrame(f); })(t0);
        }
        window.addEventListener('resize', function () { ikutiPill(120); });
        function tandaiBottomNav(id) {
          var bn = $('bottomNav'); if (!bn) return;
          var tombol = [].slice.call(bn.querySelectorAll('.bnav'));
          var idx = -1;
          tombol.forEach(function (n, i) { if (n.dataset.id === id) idx = i; });
          if (idx < 0) idx = tombol.length - 1; // modul lain → "Lainnya"
          tombol.forEach(function (n, i) { if (i === idx) n.setAttribute('aria-current', 'page'); else n.removeAttribute('aria-current'); });
          bn.style.setProperty('--bi', String(Math.max(idx, 0)));
          bn.dataset.mc = id;
          ikutiPill(800);
        }
        function aturMenu(buka) {
        clearTimeout(menuCloseTimer);
        $('app').classList.toggle('nav-open', buka);
        var tombol = $('menuToggle');
        if (tombol) {
          tombol.setAttribute('aria-expanded', String(buka));
          tombol.setAttribute('aria-label', buka ? 'Tutup menu navigasi' : 'Buka menu navigasi');
          tombol.title = buka ? 'Tutup menu navigasi' : 'Buka menu navigasi';
        }
        if (buka) jadwalkanTutupMenu();
        }
        function bukaAplikasi() {
        var admin = PORTAL === 'admin';
        $('login').classList.add('hidden'); $('app').classList.remove('hidden');
        $('app').classList.toggle('emp', !admin);
          $('peran').textContent = labelPeran();
        if (admin) tampilkanFotoProfil('');
        else muatFotoProfilHeader();
        var menu = $('menu'); menu.innerHTML = '';
        var daftar = daftarMenu();
        daftar.forEach(function (m, i) {
          var b = el('button', { type: 'button', class: 'nav', 'data-id': m.id, title: m.n });
          b.style.animationDelay = (80 + i * 45) + 'ms';
          var ik = el('span', { class: 'ik' });
          ik.appendChild(ikon(!admin && m.id === 'absensi' ? IKON.kamera : (IKON[m.id] || IKON.administrasi)));
          b.appendChild(ik);
          b.appendChild(el('span', { class: 'tk' }, [el('span', { text: m.n }), el('small', { text: m.k })]));
          b.addEventListener('click', function () { pilih(m.id); });
          menu.appendChild(b);
        });
        bangunBottomNav(daftar, admin);
        $('app').classList.remove('nav-open');
        aturMenu(false);
        siapkanRiwayatMenu(halamanAwal(daftar));
        pilih(halamanAwal(daftar), true);
        jadwalkanHeaderRingkas(4200);
        }

        function sel(v, key) { return String(v == null ? '' : v); }
        function renderModulData(id) {
        var admin = PORTAL === 'admin';
        var isi = halaman(JUDUL_MODUL[id], admin
          ? 'Tampilan lihat-saja. Data diisi HRD langsung pada tab spreadsheet "' + TAB_MODUL[id] + '".'
          : 'Data yang ditampilkan mengikuti hak akses akun Anda.');
        var kotak = el('div', { class: 'info loading', text: 'Memuat data', role: 'status', 'aria-live': 'polite' });
        var hasilModul = el('div');
        isi.appendChild(kotak);

        var bisaTambah = !admin && bolehTambah(id);
        var bisaEdit = !admin && bolehEdit(id);
        var bisaHapus = !admin && bolehHapus(id);
        var bisaAksi = bisaEdit || bisaHapus;

        if (bisaTambah) {
          isi.appendChild(el('div', { class: 'toolbar' }, [
          btn('+ Tambah data', 'primary', function () { formModul(id, null, muat); })
          ]));
        }
        isi.appendChild(hasilModul);

        async function muat() {
          hasilModul.innerHTML = '';
          kotak.className = 'info loading'; kotak.textContent = 'Memuat data';
          mulaiLoading(kotak);
          try {
          var r = await api(AKSI_MODUL[id]);
          var sendiri = !admin && hakDari(id).cakupan !== 'semua' && id !== 'sop';

          function bangun(rows, judulTabel, tampilkanAksi) {
            var keys = Object.keys(rows[0]).filter(function (k) {
            if (k.charAt(0) === '_') return false;
            if (sendiri && k === 'no_absen') return false;
            return true;
            });

            var headers = keys.map(function (k) { return k.replace(/_/g, ' '); });
            if (tampilkanAksi && bisaAksi) headers.push('Aksi');

            var thead = el('thead', null, [el('tr', null, headers.map(function (h) { return el('th', { text: h }); }))]);
            var tbody = el('tbody');

            rows.forEach(function (row) {
            var tr = el('tr');
            keys.forEach(function (k) {
              var td = el('td', { 'data-label': k.replace(/_/g, ' ') });
              var v = row[k];
              td.textContent = (v === '' || v == null) ? '?' : String(v);
              tr.appendChild(td);
            });
            if (tampilkanAksi && bisaAksi) {
              var tdAksi = el('td', { 'data-label': 'Aksi' });
              var wrap = el('div', { class: 'baris-aksi' });
              if (bisaEdit) {
              wrap.appendChild(btn('Edit', 'kecil', function () { formModul(id, row, muat); }));
              }
              if (bisaHapus) {
              wrap.appendChild(btn('Hapus', 'kecil bahaya', async function () {
                var okHapus = await konfirmasi('Hapus data?',
                'Data pada baris ini akan dihapus permanen. Lanjutkan?', 'Hapus', true);
                if (!okHapus) return;
                try {
                var res = await api('karyawanModulHapus', { menu: id, row: row._row });
                toast(res.pesan || 'Data dihapus.');
                muat();
                } catch (e) { toast(pesanError(e)); }
              }));
              }
              tdAksi.appendChild(wrap);
              tr.appendChild(tdAksi);
            }
            tbody.appendChild(tr);
            });

            var tabelEl = el('div', { class: 'tabelbungkus' }, [el('table', { class: 'tbl' }, [thead, tbody])]);
            if (!judulTabel) return tabelEl;
            return el('div', null, [el('h3', { class: 'sec', text: judulTabel, style: 'margin-top:18px' }), tabelEl]);
          }

          var ada = false;
          if (r.data && r.data.length) {
            hasilModul.appendChild(bangun(r.data, id === 'rekapan' ? 'Rekap kerja' : '', true));
            ada = true;
          }
          if (id === 'rekapan' && r.slip && r.slip.length) {
            hasilModul.appendChild(bangun(r.slip, 'Slip gaji', false));
            ada = true;
          }
          if (!ada) {
            hasilModul.appendChild(el('div', { class: 'info', text: 'Belum ada data yang tersedia untuk modul ini.' }));
          }
          selesaikanLoading(kotak, false);
          } catch (e) {
          if (pesanError(e) !== 'SESI_HABIS' && pesanError(e) !== 'PERMINTAAN_DIBATALKAN') {
            kotak.className = 'alert';
            kotak.textContent = pesanError(e);
          }
          }
        }

        muat();
        }
        /* ============================================================
        LEMBUR — Matriks read-only (tampilan sama dengan portal admin)
        Data dari endpoint karyawanLembur (sudah difilter hak akses
        oleh backend Modul.gs). Frontend hanya merapikan jadi matriks.
        ============================================================ */
                 var lemburHomeK = true;
         var lemburPilihanK = 'reguler';
         function renderLemburKaryawan() {
         if (lemburHomeK) {
           renderPilihanModul('Lembur', 'Pilih jenis rekap lembur yang ingin dilihat.', [
             { judul: 'Lembur Reguler', deskripsi: 'Lihat rincian jam lembur reguler dan rekap per karyawan.', jenis: 'reguler', ikon: IKON.lembur, aksi: function () { lemburPilihanK = 'reguler'; lemburHomeK = false; renderLemburKaryawan(); } },
             { judul: 'Lembur Khusus · Pengapalan', deskripsi: 'Lihat rekap jam lembur khusus untuk bagian Pengapalan.', jenis: 'khusus', ikon: IKON.kapal, aksi: function () { lemburPilihanK = 'khusus'; lemburHomeK = false; renderLemburKaryawan(); } }
           ]);
           return;
         }
         var isi = halaman('Lembur', 'Rekap jam lembur per karyawan.');

        var kotak = el('div', { class: 'info loading', text: 'Memuat data lembur' });
        isi.appendChild(kotak);
        var semuaAkses = hakDari('lembur').cakupan === 'semua';

        Promise.all([
        api('karyawanLembur'),
        muatDivisiPortal(),
        muatLiburProduksi(false)
        ]).then(function (hasilMuat) {
          var r = hasilMuat[0];
          var data = (r && r.data) || [];
          function tanggalLemburISO(nilai) {
            if (!nilai) return '';
            if (nilai instanceof Date && !isNaN(nilai.getTime())) return isoHari(nilai);
            var teks = String(nilai).trim();
            var iso = teks.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/);
            if (iso) return iso[1] + '-' + p2(iso[2]) + '-' + p2(iso[3]);
            var lokal = teks.match(/^(\d{1,2})[\/.\-](\d{1,2})[\/.\-](\d{4})$/);
            if (lokal) return lokal[3] + '-' + p2(lokal[2]) + '-' + p2(lokal[1]);
            return '';
          }
          var dataSiap = data.map(function (item) {
          return {
            item: item,
            rincian: (item.rincian_harian || []).map(function (rincian) {
            return { data: rincian, tanggal: tanggalLemburISO(rincian.tanggal), jam: Number(rincian.jam) || 0 };
            }).filter(function (rincian) { return !!rincian.tanggal; })
          };
          });
          // Pemisahan tampilan berdasarkan nama worksheet sumber saat impor.
          // PENGAPALAN menjadi rekap khusus; sumber lain tetap masuk rekap reguler.
                     var tabLemburAktif = lemburPilihanK;
           var tampilanLembur = 'matriks';

          function barisPengapalan(item) {
            return String(item && (item.bagian_excel || item.bagian) || '').trim().toUpperCase() === 'PENGAPALAN';
          }
          var tabLembur = el('div', { class: 'tabs lembur-tabs', role: 'tablist', 'aria-label': 'Jenis rekap lembur' });
          var tombolReguler = btn('Lembur Reguler', 'lembur-tab aktif', function () {
            tabLemburAktif = 'reguler'; perbaruiTabLembur(); tampilkanHasil();
          });
          var tombolKhusus = btn('Lembur Khusus · Pengapalan', 'lembur-tab', function () {
            tabLemburAktif = 'khusus'; perbaruiTabLembur(); tampilkanHasil();
          });
          tombolReguler.setAttribute('role', 'tab'); tombolKhusus.setAttribute('role', 'tab');
          tombolReguler.setAttribute('aria-selected', 'true'); tombolKhusus.setAttribute('aria-selected', 'false');
                     tabLembur.appendChild(tombolReguler); tabLembur.appendChild(tombolKhusus);
           perbaruiTabLembur();
           function perbaruiTabLembur() {

            var reguler = tabLemburAktif === 'reguler';
            tombolReguler.classList.toggle('aktif', reguler); tombolKhusus.classList.toggle('aktif', !reguler);
            tombolReguler.setAttribute('aria-selected', String(reguler)); tombolKhusus.setAttribute('aria-selected', String(!reguler));
          }
          gabungTabDenganBanner(isi, tabLembur);

          var cariNama = semuaAkses ? el('input', { type: 'search', placeholder: 'Cari nama karyawan…', 'aria-label': 'Filter nama karyawan' }) : null;
          var pilihDivisi = semuaAkses ? el('select', { 'aria-label': 'Filter divisi' }) : null;
          var tanggalDari = el('input', { type: 'date', 'aria-label': 'Filter dari tanggal' });
          var tanggalSampai = el('input', { type: 'date', 'aria-label': 'Filter sampai tanggal' });
          var tanggalAkhirAwal = new Date();
          var tanggalMulaiAwal = new Date(tanggalAkhirAwal);
          tanggalMulaiAwal.setDate(tanggalMulaiAwal.getDate() - 13);
          tanggalDari.value = isoHari(tanggalMulaiAwal);
          tanggalSampai.value = isoHari(tanggalAkhirAwal);
          var filterDari = fieldEl('Dari tanggal', tanggalDari);
          var filterSampai = fieldEl('Sampai tanggal', tanggalSampai);
          filterDari.classList.add('lembur-date-filter');
          filterSampai.classList.add('lembur-date-filter');
          var hasil = el('div', { class: 'lembur-results' });
          var hitung = el('p', { class: 'hitung lembur-count', 'aria-live': 'polite' });
          var kontrol = [filterDari, filterSampai];
          if (semuaAkses) {
          pilihDivisi.appendChild(el('option', { value: '', text: 'Semua divisi' }));
          /* Samakan dengan Portal Admin; jika gagal dimuat, pakai divisi dari data lembur. */
          (divisiPortal.length ? divisiPortal : Array.from(new Set(data.map(function (item) { return String(item.divisi || '').trim(); }).filter(Boolean)))
            .sort(function (a, b) { return a.localeCompare(b, 'id', { sensitivity: 'base' }); }))
            .forEach(function (divisi) { pilihDivisi.appendChild(el('option', { value: divisi, text: divisi })); });
          kontrol.push(fieldEl('Cari nama', cariNama), fieldEl('Divisi', pilihDivisi));
          }
          var resetFilter = btn('Bersihkan filter', 'kecil lembur-reset', function () {
          tanggalDari.value = ''; tanggalSampai.value = '';
          if (cariNama) cariNama.value = '';
          if (pilihDivisi) pilihDivisi.value = '';
          tampilkanHasil();
          });
          kontrol.push(resetFilter);
          var panelFilter = el('section', { class: 'lembur-filter-panel', 'aria-label': 'Filter data lembur' }, [
          el('h3', { class: 'sec', text: 'Filter lembur' }),
          el('div', { class: 'toolbar lembur-filter' }, kontrol)
          ]);
          var tombolMatriks = btn('Matriks harian', 'lembur-tab aktif', function () {
            setTampilanLembur('matriks'); tampilkanHasil();
          });
          var tombolRingkasan = btn('Ringkasan per karyawan', 'lembur-tab', function () {
            setTampilanLembur('ringkasan'); tampilkanHasil();
          });
          tombolMatriks.setAttribute('role', 'tab'); tombolRingkasan.setAttribute('role', 'tab');
          tombolMatriks.setAttribute('aria-selected', 'true'); tombolRingkasan.setAttribute('aria-selected', 'false');
          var pilihanTampilan = el('div', { class: 'tabs lembur-tabs lembur-view-tabs', role: 'tablist', 'aria-label': 'Tampilan rekap lembur' }, [tombolMatriks, tombolRingkasan]);
          function setTampilanLembur(mode) {
            tampilanLembur = mode;
            var matriks = mode === 'matriks';
            tombolMatriks.classList.toggle('aktif', matriks); tombolRingkasan.classList.toggle('aktif', !matriks);
            tombolMatriks.setAttribute('aria-selected', String(matriks)); tombolRingkasan.setAttribute('aria-selected', String(!matriks));
          }
          var tampilan = el('section', { class: 'lembur-view', 'aria-label': 'Ringkasan lembur' }, [
          panelFilter,
          pilihanTampilan,
          hitung,
          el('h3', { class: 'sec', text: 'Ringkasan lembur' }),
          hasil
          ]);
          isi.appendChild(tampilan);

          function tampilkanHasil() {
          resetFilter.disabled = !tanggalDari.value && !tanggalSampai.value
            && !(cariNama && cariNama.value.trim()) && !(pilihDivisi && pilihDivisi.value);
          var q = cariNama ? cariNama.value.trim().toLocaleLowerCase('id') : '';
          var divisiDipilih = pilihDivisi ? pilihDivisi.value : '';
          var dari = tanggalDari.value;
          var sampai = tanggalSampai.value;
          hasil.innerHTML = '';
          if (dari && sampai && dari > sampai) {
            hitung.textContent = 'Rentang tanggal belum valid.';
            hasil.appendChild(el('div', { class: 'alert', role: 'alert', text: 'Tanggal “Dari” harus sama dengan atau lebih awal daripada tanggal “Sampai”.' }));
            return;
          }
          var sumberTab = dataSiap.filter(function (siap) {
            return tabLemburAktif === 'khusus' ? barisPengapalan(siap.item) : !barisPengapalan(siap.item);
          });
          var jumlahTab = sumberTab.length;
          var tersaring = sumberTab.filter(function (siap) {
            var item = siap.item;
            var namaCocok = !q || String(item.nama || '').toLocaleLowerCase('id').indexOf(q) >= 0;
            return namaCocok && (!divisiDipilih || String(item.divisi || '').trim() === divisiDipilih)
            && siap.rincian.some(function (r) { return (!dari || r.tanggal >= dari) && (!sampai || r.tanggal <= sampai); });
          }).map(function (siap) {
            var salinan = Object.assign({}, siap.item);
            salinan.rincian_harian = siap.rincian.filter(function (r) {
            return (!dari || r.tanggal >= dari) && (!sampai || r.tanggal <= sampai);
            }).map(function (r) { return { tanggal: r.tanggal, jam: r.jam }; });
            return salinan;
          });
          hitung.textContent = 'Menampilkan ' + tersaring.length + ' dari ' + jumlahTab + ' karyawan';
          if (!tersaring.length) {
            hasil.appendChild(el('div', { class: 'info', text: jumlahTab ? 'Tidak ada data lembur yang cocok dengan filter.' : (tabLemburAktif === 'khusus' ? 'Belum ada data lembur khusus Pengapalan.' : 'Belum ada data lembur reguler.') }));
            return;
          }
          if (tampilanLembur === 'matriks') hasil.appendChild(bangunMatriksLembur(tersaring, dari, sampai));
          else hasil.appendChild(bangunRingkasanLembur(tersaring));
          }
          var filterTimer = null;
          if (cariNama) cariNama.addEventListener('input', function () {
          clearTimeout(filterTimer);
          filterTimer = setTimeout(tampilkanHasil, 120);
          });
          if (pilihDivisi) pilihDivisi.addEventListener('change', tampilkanHasil);
          tanggalDari.addEventListener('change', tampilkanHasil);
          tanggalSampai.addEventListener('change', tampilkanHasil);
                     tampilkanHasil();
           selesaikanLoading(kotak, true);
         }).catch(function (e) {
          if (pesanError(e) !== 'SESI_HABIS' && pesanError(e) !== 'PERMINTAAN_DIBATALKAN') {
          kotak.className = 'alert';
          kotak.textContent = pesanError(e);
          }
        });
        }

        function bangunRingkasanLembur(data) {
        if (!Array.isArray(data) || !data.length) return el('div', { class: 'info', text: 'Belum ada data lembur.' });
        var perKaryawan = Object.create(null);
        data.forEach(function (row) {
          var kunci = String(row.no_absen || row.nama || '').trim().toLowerCase();
          if (!kunci) return;
          if (!perKaryawan[kunci]) perKaryawan[kunci] = { nama: row.nama || '', divisi: row.divisi || '', total: 0, tanggal: Object.create(null) };
          (row.rincian_harian || []).forEach(function (r) {
            var jam = Number(r.jam) || 0, tanggal = String(r.tanggal || '').slice(0, 10);
            perKaryawan[kunci].total += jam;
            if (tanggal) perKaryawan[kunci].tanggal[tanggal] = (perKaryawan[kunci].tanggal[tanggal] || 0) + jam;
          });
        });
        var daftar = Object.keys(perKaryawan).map(function (k) { return perKaryawan[k]; });
        daftar.sort(function (a, b) { return String(a.nama).localeCompare(String(b.nama), 'id', { sensitivity: 'base' }); });
        var ringkasan = tabel(['Nama karyawan', 'Divisi', 'Total lembur', 'Rincian'], daftar.map(function (k) {
          var lihat = btn('Lihat tanggal', 'kecil lembur-lihat-tanggal', function () {
            var tanggal = Object.keys(k.tanggal).sort();
            var isiRincian = tanggal.length
              ? tabel(['Tanggal', 'Jam lembur'], tanggal.map(function (tgl) { return [dmy(tgl), Number(k.tanggal[tgl].toFixed(2)) + ' jam']; }))
              : el('div', { class: 'info', text: 'Tidak ada rincian tanggal lembur.' });
            bukaModal('Rincian Lembur — ' + (k.nama || 'Karyawan'), [
              el('p', { class: 'sub2', text: (k.divisi || 'Tanpa divisi') + ' · Total ' + Number(k.total.toFixed(2)) + ' jam' }),
              isiRincian
            ], [{ teks: 'Tutup', kelas: 'primary', klik: function (t) { t(); } }]).box.classList.add('lebar');
          });
          return [el('strong', { text: k.nama || '—' }), k.divisi || '—', Number(k.total.toFixed(2)) + ' jam', lihat];
        }));
        ringkasan.classList.add('lembur-summary-wrap');
        return ringkasan;
        }

        function bangunMatriksLembur(data, dari, sampai) {
        if (!Array.isArray(data) || !data.length) return el('div', { class: 'info', text: 'Belum ada data lembur.' });

        var tanggalSet = Object.create(null);
        data.forEach(function (row) {
          (row.rincian_harian || []).forEach(function (r) {
          if (r.tanggal) tanggalSet[r.tanggal] = true;
          });
        });
        var tanggalTersedia = Object.keys(tanggalSet).sort();
        if (!tanggalTersedia.length && !dari && !sampai) return el('div', { class: 'info', text: 'Tidak ada rincian harian pada data ini.' });
        var awal = dari || tanggalTersedia[0] || sampai;
        var akhir = sampai || tanggalTersedia[tanggalTersedia.length - 1] || dari;
        if (awal && akhir && awal > akhir) { var tukar = awal; awal = akhir; akhir = tukar; }
        var tanggalUnik = [];
        if (awal && akhir) {
          var tanggalBerjalan = new Date(awal + 'T00:00:00');
          var tanggalAkhir = new Date(akhir + 'T00:00:00');
          while (!isNaN(tanggalBerjalan) && tanggalBerjalan <= tanggalAkhir) {
          tanggalUnik.push(isoHari(tanggalBerjalan));
          tanggalBerjalan.setDate(tanggalBerjalan.getDate() + 1);
          }
        } else tanggalUnik = tanggalTersedia;
        if (!tanggalUnik.length) return el('div', { class: 'info', text: 'Tidak ada rincian harian pada data ini.' });

        var perKaryawan = Object.create(null);
        data.forEach(function (row) {
          var kunci = String(row.no_absen || row.nama || '').trim().toLowerCase();
          if (!kunci) return;
          if (!perKaryawan[kunci]) {
          perKaryawan[kunci] = { nama: row.nama || '', divisi: row.divisi || '', cells: Object.create(null), total: 0 };
          }
          (row.rincian_harian || []).forEach(function (r) {
          var t = String(r.tanggal || '');
          var j = Number(r.jam) || 0;
          if (!t || j <= 0) return;
          perKaryawan[kunci].cells[t] = (perKaryawan[kunci].cells[t] || 0) + j;
          perKaryawan[kunci].total += j;
          });
        });

        var daftar = Object.keys(perKaryawan).map(function (k) { return perKaryawan[k]; });
        daftar.sort(function (a, b) {
          return String(a.nama).localeCompare(String(b.nama), 'id', { sensitivity: 'base' });
        });

        var headers = ['Nama'].concat(tanggalUnik.map(function (tgl) {
          return dmy(tgl).split('/').slice(0, 2).join('/');
        }), ['Total']);

        var rows = daftar.map(function (k) {
          var nama = el('div', { class: 'lembur-card-person' }, [
          el('strong', { text: k.nama }),
          el('span', { text: k.divisi })
          ]);
          var sel = tanggalUnik.map(function (tgl) {
          var jam = k.cells[tgl];
          if (!jam) return '—';
          return el('span', { class: 'lembur-value' }, [
            el('span', { text: String(Number(jam.toFixed(2))) })
          ]);
          });
          return [nama].concat(sel, [
          el('strong', { class: 'lembur-total', text: String(Number(k.total.toFixed(2))) })
          ]);
        });

        var tbl = tabel(headers, rows);
        tbl.classList.add('lembur-matrix-wrap');
        var table = tbl.querySelector('table');
        if (table) {
          table.classList.add('lembur-matrix');
          var ths = table.querySelectorAll('thead th');
          Array.prototype.forEach.call(ths, function (th, idx) {
          if (idx > 0 && idx <= tanggalUnik.length) {
            var tgl = tanggalUnik[idx - 1];
            var tanggal = new Date(tgl + 'T00:00:00');
            var namaHari = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'][tanggal.getDay()];
            var hariLibur = tanggal.getDay() === 0 || (typeof LIBUR_NASIONAL !== 'undefined' && !!LIBUR_NASIONAL[tgl]);
            var cutiBersama = !hariLibur && typeof CUTI_BERSAMA !== 'undefined' && !!CUTI_BERSAMA[tgl];   // bukan tanggal merah: kuning
            th.setAttribute('data-tanggal-singkat', tgl.slice(8, 10) + '/' + tgl.slice(5, 7));
            th.setAttribute('data-hari', tgl.slice(8, 10));
            th.setAttribute('title', namaHari + ', ' + dmy(tgl));
            th.textContent = '';
            th.appendChild(el('span', { class: 'lembur-day-name', text: namaHari }));
            th.appendChild(el('span', { class: 'lembur-date-number', text: tgl.slice(8, 10) + '/' + tgl.slice(5, 7) }));
            if (cutiBersama) {
            th.setAttribute('title', namaHari + ', ' + dmy(tgl) + ' (cuti bersama)');
            th.classList.add('lembur-cuti');
            Array.prototype.forEach.call(table.querySelectorAll('tbody tr'), function (tr) {
              if (tr.children[idx]) tr.children[idx].classList.add('lembur-cuti');
            });
            }
            if (hariLibur) {
            th.classList.add('lembur-libur');
            Array.prototype.forEach.call(table.querySelectorAll('tbody tr'), function (tr) {
              var td = tr.children[idx];
              if (!td) return;
              td.classList.add('lembur-libur');
              var nilai = td.querySelector('.lembur-value');
              if (nilai) nilai.classList.add('lembur-libur');
            });
            }
          }
          });
          if (ths.length > 1) {
          function tombolGeser(th, arah, simbol, label, kelas) {
            var tombol = el('button', { type: 'button', class: 'lembur-scroll-control ' + kelas, text: simbol, 'aria-label': label, title: label });
            tombol.addEventListener('click', function () {
            var kolomTanggal = ths[1];
            var langkah = kolomTanggal ? kolomTanggal.getBoundingClientRect().width * 3 : 150;
            tbl.scrollBy({ left: arah * langkah, behavior: 'smooth' });
            });
            th.appendChild(tombol);
          }
          tombolGeser(ths[0], -1, '‹', 'Geser ke tanggal sebelumnya', 'lembur-scroll-left');
          tombolGeser(ths[ths.length - 1], 1, '›', 'Geser ke tanggal berikutnya', 'lembur-scroll-right');
          }
        }
        return tbl;
        }

        /* ===== REKAPAN: rekap kerja (tabel/kartu) + slip gaji (kartu) ===== */
        var REKAP_UANG = /gaji|upah|tunjangan|potongan|bonus|insentif|total|bersih|netto|uang|thr|bpjs|pajak|pph|premi|nominal|rupiah|kasbon|pinjaman|denda|transport|makan/i;
        var REKAP_BUKAN = /hari|jam|jumlah|hadir|alpa|alpha|izin|cuti|sakit|libur|menit|kali|nomor|^no$|no_|tanggal|bulan|tahun|periode/i;
        var REKAP_TOTAL = /total|bersih|netto|diterima|take_?home|gaji_akhir/i;
        function rekapLabel(k) { var t = String(k).replace(/_/g, ' ').trim(); return t.charAt(0).toUpperCase() + t.slice(1); }
        function rekapAngka(v) {
        if (typeof v === 'number') return isFinite(v) ? v : null;
        var s = String(v == null ? '' : v).trim();
        return /^-?\d+(\.\d+)?$/.test(s) ? Number(s) : null;
        }
        function rekapUang(k, v) {
        if (rekapAngka(v) === null) return false;
        if (/lembur/i.test(k) && !/uang|upah|rp|nominal/i.test(k)) return false;
        return REKAP_UANG.test(k) && !REKAP_BUKAN.test(k);
        }
        function rekapNilai(k, v) {
        if (v == null || v === '') return '—';
        if (/^\d{4}-\d{2}-\d{2}$/.test(String(v))) return dmy(v);
        if (rekapUang(k, v)) { var n = rekapAngka(v); return (n < 0 ? '-' : '') + 'Rp ' + Math.abs(n).toLocaleString('id-ID'); }
        return String(v);
        }
        function rekapKunci(rows, sendiri) {
        var seen = {}, keys = [];
        rows.forEach(function (r) {
          Object.keys(r).forEach(function (k) {
          if (k.charAt(0) === '_' || seen[k] || (sendiri && k === 'no_absen')) return;
          seen[k] = 1; keys.push(k);
          });
        });
        return keys;
        }
        function divisiPayslip(p) {
        return String(p && (p.divisi || p.bagian_excel || p.bagian) || '').trim();
        }
        function buatGrafikPayslip(data) {
          function jumlah(field) {
            return data.reduce(function (total, p) {
              var nilai = Number(p && p[field]);
              return total + (isFinite(nilai) ? nilai : 0);
            }, 0);
          }
          var totalPokok = jumlah('nominalGaji');
          var totalLembur = jumlah('nominalLembur');
          var totalDiterima = data.reduce(function (total, p) {
            var nilai = Number(p && p.totalNominal);
            if (!isFinite(nilai)) nilai = (Number(p && p.nominalGaji) || 0) + (Number(p && p.nominalLembur) || 0);
            return total + nilai;
          }, 0);
          var maksimum = Math.max(totalPokok, totalLembur, totalDiterima, 1);

          var box = el('section', { class: 'rekap-grafik-box', 'aria-label': 'Grafik ringkasan slip gaji' });
          box.appendChild(el('div', { class: 'rekap-grafik-heading' }, [
            el('div', null, [
              el('h3', { text: 'Ringkasan Gaji' }),
              el('p', { text: 'Grafik mengikuti periode, divisi, dan pencarian yang aktif.' })
            ]),
            el('span', { class: 'rekap-grafik-count', text: data.length + ' karyawan' })
          ]));

          var metrik = el('div', { class: 'rekap-grafik-metrik' });
          [
            { label: 'Karyawan', nilai: String(data.length), kelas: 'jumlah' },
            { label: 'Gaji Pokok', nilai: formatRupiah(totalPokok), kelas: 'pokok' },
            { label: 'Lembur', nilai: formatRupiah(totalLembur), kelas: 'lembur' },
            { label: 'Total Diterima', nilai: formatRupiah(totalDiterima), kelas: 'diterima' }
          ].forEach(function (item) {
            metrik.appendChild(el('div', { class: 'rekap-grafik-metrik-item ' + item.kelas }, [
              el('span', { text: item.label }),
              el('strong', { text: item.nilai })
            ]));
          });
          box.appendChild(metrik);

          var grafik = el('div', { class: 'rekap-grafik-bars' });
          grafik.appendChild(el('h4', { text: 'Perbandingan nominal' }));
          [
            { label: 'Gaji Pokok', nilai: totalPokok, kelas: 'pokok' },
            { label: 'Lembur', nilai: totalLembur, kelas: 'lembur' },
            { label: 'Total Diterima', nilai: totalDiterima, kelas: 'diterima' }
          ].forEach(function (item) {
            var isiBar = el('span', { class: 'rekap-grafik-fill ' + item.kelas });
            isiBar.style.width = Math.max(0, Math.min(100, item.nilai / maksimum * 100)) + '%';
            grafik.appendChild(el('div', { class: 'rekap-grafik-bar-row' }, [
              el('div', { class: 'rekap-grafik-bar-meta' }, [
                el('span', { text: item.label }),
                el('strong', { text: formatRupiah(item.nilai) })
              ]),
              el('div', { class: 'rekap-grafik-track' }, [isiBar])
            ]));
          });
          box.appendChild(grafik);
          return box;
        }

        function buatTampilanHitungGaji(payslips, periodeKey, dataLembur, tujuan) {
          function angka(obj, kunci) {
            for (var i = 0; i < kunci.length; i++) {
              var v = obj && obj[kunci[i]];
              if (v !== '' && v != null && isFinite(Number(v))) return Number(v);
            }
            return 0;
          }
          function tanggalISO(v) {
            if (!v) return '';
            var s = String(v).trim(), m = s.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/);
            if (m) return m[1] + '-' + p2(m[2]) + '-' + p2(m[3]);
            m = s.match(/^(\d{1,2})[/.\-](\d{1,2})[/.\-](\d{4})$/);
            return m ? m[3] + '-' + p2(m[2]) + '-' + p2(m[1]) : '';
          }
          var rentang = periodeKey.split('|');
          var khususPerKaryawan = Object.create(null);
          (dataLembur || []).forEach(function (item) {
            if (String(item && (item.bagian_excel || item.bagian) || '').trim().toUpperCase() !== 'PENGAPALAN') return;
            var no = kunciNoAbsen(item.no_absen || item.noAbsen), nama = kunciLembur(item.nama);
            var jam = (item.rincian_harian || []).reduce(function (total, rincian) {
              var t = tanggalISO(rincian.tanggal);
              return total + (t && t >= rentang[0] && t <= rentang[1] ? (Number(rincian.jam) || 0) : 0);
            }, 0);
            if (!jam) return;
            if (no) khususPerKaryawan['no:' + no] = (khususPerKaryawan['no:' + no] || 0) + jam;
            if (nama) khususPerKaryawan['nama:' + nama] = (khususPerKaryawan['nama:' + nama] || 0) + jam;
          });
          var rows = payslips.map(function (p) {
            var no = kunciNoAbsen(p.noAbsen || p.no_absen), nama = kunciLembur(p.nama);
            var hari = angka(p, ['hariDibayar', 'hari_dibayar', 'hariKerja', 'hari_kerja']);
            var upah = angka(p, ['upahHarian', 'upah_harian', 'tarifHarian', 'tarif_harian']);
            var gajiSlip = angka(p, ['nominalGaji', 'nominal_gaji']);
            if (!upah && hari && gajiSlip) upah = gajiSlip / hari;
            var gajiPokok = (p.nominalGaji != null && p.nominalGaji !== '') ? (Number(p.nominalGaji) || 0) : hari * upah;
            var jamLembur = angka(p, ['jamLembur', 'jam_lembur']);
            var tarifLembur = angka(p, ['tarifLembur', 'tarif_lembur_per_jam', 'tarif_lembur']);
            var jamKhusus = Math.min(jamLembur, Math.max(angka(p, ['jamLemburKhusus', 'jam_lembur_khusus', 'jamPengapalan']),
              (no && khususPerKaryawan['no:' + no]) || (nama && khususPerKaryawan['nama:' + nama]) || 0));
            var jamReguler = Math.max(0, jamLembur - jamKhusus);
            var tarifKhususData = angka(p, ['tarifLemburKhusus', 'tarif_lembur_khusus', 'tarifPengapalan']);
            var tarifKhusus = tarifKhususData || tarifLembur;
            var nominalKhusus = Math.round(jamKhusus * tarifKhusus);
            var nominalReguler = (p.nominalLembur != null && p.nominalLembur !== '')
            ? Math.max(0, (Number(p.nominalLembur) || 0) - nominalKhusus)
            : Math.round(jamReguler * tarifLembur);
            return {
              nama: p.nama || 'Karyawan', hari: hari, upah: upah, gaji: gajiPokok,
              jamReguler: jamReguler, tarifReguler: tarifLembur, nominalReguler: nominalReguler,
              jamKhusus: jamKhusus, tarifKhusus: tarifKhusus, nominalKhusus: nominalKhusus,
              totalLembur: nominalReguler + nominalKhusus,
              total: (p.totalNominal != null && p.totalNominal !== '') ? (Number(p.totalNominal) || 0) : gajiPokok + nominalReguler + nominalKhusus
            };
          });
          var totalGaji = rows.reduce(function (s, r) { return s + r.gaji; }, 0);
          var totalLembur = rows.reduce(function (s, r) { return s + r.totalLembur; }, 0);
          var totalKhususJam = rows.reduce(function (s, r) { return s + r.jamKhusus; }, 0);
          var panel = el('section', { class: 'payroll-calc-card' });
          panel.appendChild(el('div', { class: 'payroll-calc-heading' }, [
            el('h3', { text: 'Ringkasan Perhitungan' }),
            el('span', { class: 'payroll-period-chip', text: rows.length + ' karyawan' })
          ]));
          var summary = el('div', { class: 'payroll-summary' });
          [
            { label: 'Total gaji pokok', value: formatRupiah(totalGaji), cls: 'payroll-green' },
            { label: 'Total lembur', value: formatRupiah(totalLembur), cls: 'payroll-blue' },
            { label: 'Jam lembur khusus', value: totalKhususJam.toFixed(2) + ' jam', cls: 'payroll-gold' },
            { label: 'Estimasi total', value: formatRupiah(totalGaji + totalLembur), cls: 'payroll-purple' }
          ].forEach(function (m) {
            summary.appendChild(el('div', { class: 'payroll-summary-item ' + m.cls }, [el('span', { text: m.label }), el('strong', { text: m.value })]));
          });
          panel.appendChild(summary);

          function ranking(judul, kunci, suffix) {
            var sorted = rows.slice().sort(function (a, b) { return b[kunci] - a[kunci]; });
            var max = Math.max.apply(Math, sorted.map(function (r) { return Number(r[kunci]) || 0; }).concat([1]));
            var list = el('div', { class: 'payroll-ranking-list' });
            [ { title: 'Tertinggi', data: sorted.slice(0, 5), cls: 'highest' },
            { title: 'Terendah', data: sorted.slice(-5).reverse(), cls: 'lowest' } ].forEach(function (group) {
              var section = el('div', { class: 'payroll-ranking-group ' + group.cls }, [el('h4', { text: group.title })]);
              group.data.forEach(function (r, i) {
                var value = Number(r[kunci]) || 0, bar = el('span', { class: 'payroll-ranking-fill' });
                bar.style.width = Math.max(value ? 4 : 0, value / max * 100) + '%';
                section.appendChild(el('div', { class: 'payroll-ranking-row' }, [
                  el('div', { class: 'payroll-ranking-meta' }, [el('span', { text: (i + 1) + '. ' + r.nama }), el('strong', { text: suffix === 'jam' ? value.toFixed(2) + ' jam' : formatRupiah(value) })]),
                  el('div', { class: 'payroll-ranking-track' }, [bar])
                ]));
              });
              list.appendChild(section);
            });
            return el('section', { class: 'payroll-ranking-card' }, [el('h3', { text: judul }), list]);
          }
          panel.appendChild(el('div', { class: 'payroll-rankings' }, [
            ranking('Peringkat total gaji', 'total', 'rp'),
            ranking('Peringkat nominal lembur', 'totalLembur', 'rp'),
            ranking('Peringkat jam lembur khusus', 'jamKhusus', 'jam')
          ]));
          var head = ['Karyawan', 'Hari kerja', 'Gaji pokok', 'Lembur reguler', 'Lembur khusus', 'Total estimasi'];
          var thead = el('thead', null, [el('tr', null, head.map(function (h) { return el('th', { text: h }); }))]);
          var tbody = el('tbody');
          rows.slice().sort(function (a, b) { return b.total - a.total; }).forEach(function (r) {
            tbody.appendChild(el('tr', null, [
              el('td', { 'data-label': head[0], text: r.nama }),
              el('td', { 'data-label': head[1], text: r.hari.toLocaleString('id-ID') }),
              el('td', { 'data-label': head[2], text: formatRupiah(r.gaji) }),
              el('td', { 'data-label': head[3], text: r.jamReguler.toFixed(2) + ' jam · ' + formatRupiah(r.nominalReguler) }),
              el('td', { 'data-label': head[4], text: r.jamKhusus.toFixed(2) + ' jam · ' + formatRupiah(r.nominalKhusus) }),
              el('td', { 'data-label': head[5], text: formatRupiah(r.total) })
            ]));
          });
          panel.appendChild(el('section', { class: 'payroll-table-section' }, [
            el('h3', { text: 'Rincian per karyawan' }),
            el('div', { class: 'tabelbungkus payroll-table-wrap' }, [el('table', { class: 'tbl payroll-table' }, [thead, tbody])])
          ]));
          tujuan.appendChild(panel);
        }

                 var rekapanHomeK = true;
         var rekapanPilihanK = 'slip';
         function renderRekapanKaryawan() {
         if (rekapanHomeK) {
           renderPilihanModul('Rekapan & Gaji', 'Pilih informasi penghasilan yang ingin dibuka.', [
             { judul: 'Slip Gaji', deskripsi: 'Lihat slip gaji yang diterbitkan HRD berdasarkan periode.', jenis: 'slip', ikon: IKON.slip, aksi: function () { rekapanPilihanK = 'slip'; rekapanHomeK = false; renderRekapanKaryawan(); } },
             { judul: 'Hitung Gaji', deskripsi: 'Lihat perkiraan gaji berdasarkan kehadiran dan lembur.', jenis: 'hitung', ikon: IKON.kalkulator, aksi: function () { rekapanPilihanK = 'hitung'; rekapanHomeK = false; renderRekapanKaryawan(); } }
           ]);
           return;
         }
         var isi = halaman('Rekapan & Gaji', 'Slip gaji dan perkiraan penghasilan Anda.');

        var kotak = el('div', { class: 'info loading', text: 'Memuat data gaji…' });
        isi.appendChild(kotak);

        Promise.all([api('karyawanRekapan'), api('karyawanLembur'), muatDivisiPortal()]).then(function (hasilMuat) {
          var r = hasilMuat[0];
          var dataLembur = (hasilMuat[1] && hasilMuat[1].data) || [];
          var payslips = (r && r.payslips) || [];
          var karyawanPengapalan = Object.create(null);
          dataLembur.forEach(function (item) {
            if (String(item && (item.bagian_excel || item.bagian) || '').trim().toUpperCase() !== 'PENGAPALAN') return;
            var no = kunciNoAbsen(item.no_absen || item.noAbsen);
            var nama = kunciLembur(item.nama);
            if (no) karyawanPengapalan['no:' + no] = true;
            if (nama) karyawanPengapalan['nama:' + nama] = true;
                     });
           var cakupan = (r && r.cakupan) || 'sendiri';

          if (!payslips.length) {
          isi.appendChild(el('div', { class: 'info',
            text: 'Belum ada slip gaji yang dipublikasikan. Riwayat slip akan muncul setelah HRD menerbitkan rekap gaji.' }));
          }

          // Kumpulkan periode unik (dari|sampai), ambil label + sortKey terbaru per periode
          var periodeMap = {};
          payslips.forEach(function (p) {
          var key = (p.periodeDari || '') + '|' + (p.periodeSampai || '');
          if (!key || key === '|') return;
          var sortKey = (p.periodeSampai || '') + '|' + (p.dihitungPada || '');
          if (!periodeMap[key] || periodeMap[key].sortKey < sortKey) {
            periodeMap[key] = {
            key: key,
            label: dmy(p.periodeDari) + ' – ' + dmy(p.periodeSampai),
            sortKey: sortKey
            };
          }
          });
          var periode = Object.keys(periodeMap).map(function (k) { return periodeMap[k]; })
          .sort(function (a, b) { return b.sortKey.localeCompare(a.sortKey); });

          var pilihPeriode = el('select', { 'aria-label': 'Pilih periode slip gaji' },
          periode.length
            ? periode.map(function (o) { return el('option', { value: o.key, text: o.label }); })
            : [el('option', { value: '', text: 'Belum ada periode rekap HRD' })]);

          /* Divisi reguler mengikuti daftar portal; Pengapalan diambil khusus dari rekap lembur. */
          var daftarDivisiMap = Object.create(null);
          divisiPortal.forEach(function (divisi) {
            divisi = String(divisi || '').trim();
            if (divisi && !daftarDivisiMap[divisi.toLocaleLowerCase('id-ID')]) {
              daftarDivisiMap[divisi.toLocaleLowerCase('id-ID')] = divisi;
            }
          });
          var daftarDivisi = Object.keys(daftarDivisiMap).map(function (k) { return daftarDivisiMap[k]; })
            .sort(function (a, b) { return a.localeCompare(b, 'id', { sensitivity: 'base' }); });
          var opsiDivisi = [el('option', { value: '', text: 'Semua divisi' })];
          daftarDivisi.forEach(function (divisi) { opsiDivisi.push(el('option', { value: divisi, text: divisi })); });
          if (Object.keys(karyawanPengapalan).length) {
            opsiDivisi.push(el('option', { value: '__pengapalan__', text: 'Pengapalan · Lembur Khusus' }));
          }
          var pilihDivisi = el('select', { 'aria-label': 'Filter berdasarkan divisi' }, opsiDivisi);
          var wrapDivisi = fieldEl('Divisi', pilihDivisi);
          if (cakupan === 'sendiri' || !daftarDivisi.length) wrapDivisi.classList.add('hidden');

          var cariNama = el('input', { type: 'search', placeholder: 'Cari nama karyawan…', 'aria-label': 'Cari nama karyawan' });
          var wrapCari = fieldEl('Cari nama', cariNama);
          if (cakupan === 'sendiri') wrapCari.classList.add('hidden');


          var kartuBox = el('div');
          var slipToolbar = el('div', {
            class: 'toolbar payroll-slip-filters',
            style: 'display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:10px;align-items:end;margin-bottom:14px'
          }, [fieldEl('Periode rekap HRD', pilihPeriode), wrapDivisi, wrapCari]);
          var slipPane = el('div', { class: 'payroll-pane' }, [slipToolbar, kartuBox]);
          var kalkulatorBox = el('div', { class: 'payroll-pane payroll-calculator hidden' });
          var tombolSlip = btn('Slip Gaji', 'payroll-tab aktif');
          var tombolHitung = btn('Hitung Gaji', 'payroll-tab');
          var tabsRekapan = el('div', { class: 'tabs payroll-tabs', role: 'tablist', 'aria-label': 'Menu Rekapan & Gaji' }, [tombolSlip, tombolHitung]);
          tombolSlip.setAttribute('role', 'tab'); tombolSlip.setAttribute('aria-selected', 'true');
          tombolHitung.setAttribute('role', 'tab'); tombolHitung.setAttribute('aria-selected', 'false');
          function pilihTabRekapan(hitung) {
            tombolSlip.classList.toggle('aktif', !hitung); tombolHitung.classList.toggle('aktif', hitung);
            tombolSlip.setAttribute('aria-selected', String(!hitung)); tombolHitung.setAttribute('aria-selected', String(hitung));
            slipPane.classList.toggle('hidden', hitung); kalkulatorBox.classList.toggle('hidden', !hitung);
            if (hitung && !kalkulatorBox.dataset.siap) siapkanKalkulator();
          }
                     tombolSlip.addEventListener('click', function () { rekapanPilihanK = 'slip'; pilihTabRekapan(false); });
           tombolHitung.addEventListener('click', function () { rekapanPilihanK = 'hitung'; pilihTabRekapan(true); });
                       gabungTabDenganBanner(isi, tabsRekapan);
            isi.appendChild(slipPane);
           isi.appendChild(kalkulatorBox);
           pilihTabRekapan(rekapanPilihanK === 'hitung');

          var tanggalAkhirAwal = isoHari(new Date());
          var tanggalMulaiAwal = tanggalAkhirAwal.slice(0, 8) + '01';
          var payrollAbsensiToken = 0;

          function tampilkanSlip() {
          kartuBox.innerHTML = '';
          var key = pilihPeriode.value;
          if (!key) {
            kartuBox.appendChild(el('div', { class: 'info', text: 'Belum ada periode rekap HRD untuk ditampilkan.' }));
            return;
          }
          var divisiTerpilih = pilihDivisi.value;
          var q = cariNama.value.trim().toLowerCase();
          var byKaryawan = Object.create(null);
          payslips.forEach(function (p) {
            var pKey = (p.periodeDari || '') + '|' + (p.periodeSampai || '');
            if (pKey !== key) return;
            var kunciKar = kunciNoAbsen(p.noAbsen || p.no_absen) || kunciLembur(p.nama);
            if (!kunciKar) return;
            var sortKey = p.dihitungPada || '';
            if (!byKaryawan[kunciKar] || byKaryawan[kunciKar].sortKey < sortKey) byKaryawan[kunciKar] = { data: p, sortKey: sortKey };
          });
          var list = Object.keys(byKaryawan).map(function (k) { return byKaryawan[k].data; });
          var filtered = list.filter(function (p) {
            var no = kunciNoAbsen(p.noAbsen || p.no_absen), nama = kunciLembur(p.nama);
            var cocokDivisi = !divisiTerpilih || (divisiTerpilih === '__pengapalan__'
              ? !!((no && karyawanPengapalan['no:' + no]) || (nama && karyawanPengapalan['nama:' + nama]))
              : divisiPayslip(p).toLocaleLowerCase('id-ID') === divisiTerpilih.toLocaleLowerCase('id-ID'));
            var cocokNama = !q || (String(p.nama || '') + ' ' + String(p.noAbsen || '')).toLowerCase().indexOf(q) >= 0;
            return cocokDivisi && cocokNama;
          });
          if (!filtered.length) {
            kartuBox.appendChild(el('div', { class: 'info', text: list.length ? 'Tidak ada karyawan yang cocok dengan filter.' : 'Belum ada slip gaji untuk periode ini.' }));
            return;
          }
          kartuBox.appendChild(buatGrafikPayslip(filtered));
          if (filtered.length === 1) kartuBox.appendChild(buatKartuPayslip(filtered[0]));
          else {
            var info = el('p', { class: 'sub2', text: 'Menampilkan ' + filtered.length + ' dari ' + list.length + ' karyawan.' });
            info.style.marginBottom = '10px'; kartuBox.appendChild(info);
            var grid = el('div', { class: 'slip-grid' });
            filtered.forEach(function (p) { grid.appendChild(buatKartuPayslip(p)); });
            kartuBox.appendChild(grid);
          }
          }

          function siapkanKalkulator() {
            kalkulatorBox.dataset.siap = 'true';
            var calcFrom = el('input', { type: 'date', value: tanggalMulaiAwal, 'aria-label': 'Tanggal mulai hitung gaji' });
            var calcTo = el('input', { type: 'date', value: tanggalAkhirAwal, 'aria-label': 'Tanggal akhir hitung gaji' });
            var calcDivisi = el('select', { 'aria-label': 'Filter divisi hitung gaji' }, opsiDivisi.map(function (o) { return el('option', { value: o.value, text: o.text }); }));
            var calcCari = el('input', { type: 'search', placeholder: 'Cari nama atau nomor absen…', 'aria-label': 'Cari karyawan hitung gaji' });
            var calcStatus = el('div', { class: 'payroll-calc-status', text: '' });
            var calcOutput = el('div', { class: 'payroll-calc-output' });
            var hitungBtn = btn('Hitung', 'primary payroll-run');
            var presetWrap = el('div', { class: 'payroll-date-presets', role: 'group', 'aria-label': 'Pilih rentang cepat' });
            var presets = [
              { id: 'kemarin', label: 'Kemarin', range: function (now) { var d = new Date(now); d.setDate(d.getDate() - 1); return [isoHari(d), isoHari(d)]; } },
              { id: 'hari-ini', label: 'Hari ini', range: function (now) { return [isoHari(now), isoHari(now)]; } },
              { id: '7hari', label: '7 Hari', range: function (now) { var d = new Date(now); d.setDate(d.getDate() - 6); return [isoHari(d), isoHari(now)]; } },
              { id: 'bulan-ini', label: 'Bulan Ini', range: function (now) { return [isoHari(new Date(now.getFullYear(), now.getMonth(), 1)), isoHari(now)]; } },
              { id: 'tahun-ini', label: 'Tahun Ini', range: function (now) { return [isoHari(new Date(now.getFullYear(), 0, 1)), isoHari(now)]; } },
              { id: 'bulan-lalu', label: 'Bulan Lalu', range: function (now) { var awal = new Date(now.getFullYear(), now.getMonth() - 1, 1); var akhir = new Date(now.getFullYear(), now.getMonth(), 0); return [isoHari(awal), isoHari(akhir)]; } }
            ];
            presets.forEach(function (preset) {
              var b = btn(preset.label, 'payroll-date-preset preset-' + preset.id, function () {
                var rentang = preset.range(new Date());
                calcFrom.value = rentang[0]; calcTo.value = rentang[1];
                Array.prototype.forEach.call(presetWrap.children, function (node) { node.classList.toggle('aktif', node === b); });
                hitungRentang();
              });
              b.setAttribute('aria-pressed', 'false');
              presetWrap.appendChild(b);
            });
            var calcFilters = el('div', { class: 'payroll-calc-filter' }, [
              presetWrap,
              el('div', { class: 'payroll-calc-fields' }, [
                fieldEl('Dari', calcFrom), fieldEl('Sampai', calcTo),
                wrapDivisi.classList.contains('hidden') ? null : fieldEl('Divisi', calcDivisi),
                wrapCari.classList.contains('hidden') ? null : fieldEl('Cari', calcCari), hitungBtn
              ])
            ]);
          kalkulatorBox.appendChild(calcFilters);
            kalkulatorBox.appendChild(calcStatus);
            kalkulatorBox.appendChild(calcOutput);

            function hitungRentang() {
              var dari = calcFrom.value, sampai = calcTo.value;
              if (!dari || !sampai || dari > sampai) {
                calcStatus.className = 'alert payroll-calc-status';
                calcStatus.textContent = 'Pilih tanggal mulai dan akhir yang valid.';
                return;
              }
              var token = ++payrollAbsensiToken;
              calcStatus.className = 'payroll-calc-status loading';
              calcStatus.textContent = 'Menghitung data kerja dan tarif upah…';
              calcOutput.innerHTML = '';

              // Preview dihitung di backend agar memakai absensi, lembur, Upah Global,
              // dan Upah Khusus yang sama dengan mesin perhitungan HRD.
              api('portalRekapanPreview', { dari: dari, sampai: sampai }).then(function (res) {
                if (token !== payrollAbsensiToken) return;
                var semua = ((res && res.data) || []).map(function (p) {
                  return {
                    noAbsen: p.no_absen || p.noAbsen || '',
                    nama: p.nama || '',
                    divisi: p.divisi || '',
                    status: p.status || '',
                    hariDibayar: Number(p.hari_dibayar) || 0,
                    upahHarian: Number(p.upah_harian) || 0,
                    jamLembur: Number(p.jam_lembur) || 0,
                    tarifLembur: Number(p.tarif_lembur_per_jam) || 0,
                    tarifLembur: Number(p.tarif_lembur_per_jam) || 0,
                    nominalGaji: Number(p.nominal_gaji) || 0,
                    nominalLembur: Number(p.nominal_lembur) || 0,
                    totalNominal: Number(p.total_nominal) || 0
                  };
                });
                var q = calcCari.value.trim().toLowerCase(), divisi = calcDivisi.value;
                var profiles = semua.filter(function (p) {
                  var no = kunciNoAbsen(p.noAbsen), nama = kunciLembur(p.nama);
                  var matchDivisi = !divisi || (divisi === '__pengapalan__'
                    ? !!((no && karyawanPengapalan['no:' + no]) || (nama && karyawanPengapalan['nama:' + nama]))
                    : String(p.divisi || '').toLocaleLowerCase('id-ID') === divisi.toLocaleLowerCase('id-ID'));
                  return matchDivisi && (!q || (String(p.nama || '') + ' ' + String(p.noAbsen || '')).toLowerCase().indexOf(q) >= 0);
                });
                calcStatus.className = 'payroll-calc-status';
                calcStatus.textContent = dmy(dari) + ' – ' + dmy(sampai) + ' · ' + profiles.length + ' karyawan';
                calcOutput.innerHTML = '';
                if (!profiles.length) {
                  calcOutput.appendChild(el('div', { class: 'info', text: semua.length ? 'Tidak ada karyawan yang cocok dengan filter.' : 'Belum ada karyawan aktif yang dapat dihitung.' }));
                  return;
                }
                if (res.tarifBelum && res.tarifBelum.length) {
                  var peringatan = res.tarifBelum.slice(0, 8).join('; ');
                  if (res.tarifBelum.length > 8) peringatan += '; dan ' + (res.tarifBelum.length - 8) + ' lainnya';
                  calcOutput.appendChild(el('div', { class: 'alert', text: 'Periksa pengaturan tarif: ' + peringatan }));
                }
                buatTampilanHitungGaji(profiles, dari + '|' + sampai, dataLembur, calcOutput);
              }).catch(function (e) {
                if (token !== payrollAbsensiToken) return;
                calcStatus.className = 'alert payroll-calc-status';
                calcStatus.textContent = 'Tidak dapat menghitung gaji: ' + pesanError(e);
              });
            }
            hitungBtn.addEventListener('click', hitungRentang);
            calcFrom.addEventListener('change', function () { if (calcFrom.value && calcTo.value && calcFrom.value > calcTo.value) calcTo.value = calcFrom.value; });
            calcTo.addEventListener('change', function () { if (calcFrom.value && calcTo.value && calcTo.value < calcFrom.value) calcFrom.value = calcTo.value; });
          }

          pilihPeriode.addEventListener('change', tampilkanSlip);
          pilihDivisi.addEventListener('change', tampilkanSlip);
          cariNama.addEventListener('input', tampilkanSlip);
          tampilkanSlip();
          selesaikanLoading(kotak, true);
        }).catch(function (e) {
          if (pesanError(e) !== 'SESI_HABIS' && pesanError(e) !== 'PERMINTAAN_DIBATALKAN') {
          kotak.className = 'alert';
          kotak.textContent = pesanError(e);
          }
        });
        }

        function buatKartuPayslip(p) {
        var periode = dmy(p.periodeDari) + ' – ' + dmy(p.periodeSampai);
        var tanpaGaji = !!p.tanpaGajiHarian;
        var statusKaryawan = p.status || '';

        var head = el('div', { class: 'slip-head',
          style: 'padding:16px 18px;border-bottom:var(--bw) solid var(--line);background:var(--hd)' }, [
          el('div', { style: 'min-width:0;flex:1' }, [
          el('span', { class: 'slip-eyebrow', text: 'SLIP GAJI' }),
          el('h4', { text: p.nama || 'Karyawan', style: 'margin:2px 0 0;line-height:1.25' }),
          el('span', { class: 'sub2', text: periode, style: 'margin-top:2px' })
          ]),
          el('span', { class: 'chip', text: statusKaryawan ? statusKaryawan + ' · ' + (divisiPayslip(p) || '—') : (divisiPayslip(p) || '—') })
        ]);

        function baris(label, sub, nominal, kuat) {
          return el('div', { class: 'slip-row' + (kuat ? ' total' : '') }, [
          el('dt', null, [el('span', { text: label }), sub ? el('small', { class: 'sub2', text: sub }) : null]),
          el('dd', { text: nominal })
          ]);
        }
        var dl = el('dl', { class: 'slip-list' }, [
          tanpaGaji
          ? baris('Gaji Pokok', 'Status ' + (statusKaryawan || 'HT/KT') + ' — dibayar di luar sistem ini', formatRupiah(0))
          : baris('Gaji Pokok', p.hariDibayar + ' hari × ' + formatRupiah(p.upahHarian), formatRupiah(p.nominalGaji)),
          baris('Lembur', Number(p.jamLembur).toFixed(2) + ' jam × ' + formatRupiah(p.tarifLembur), formatRupiah(p.nominalLembur)),
          baris('TOTAL DITERIMA', null, formatRupiah(p.totalNominal), true)
        ]);
        var footer = el('div', { class: 'aksi', style: 'padding:14px 18px;border-top:var(--bw) solid var(--line)' }, [
          btn('Cetak / PDF', 'primary', function () { cetakPayslipSatu(p); }),
          el('span', { class: 'sub2', style: 'margin-left:auto',
          text: 'Dihitung ' + (p.dihitungPada || '—') })
        ]);
        return el('article', { class: 'slip-card' }, [head, dl, footer]);
        }

        function cetakPayslipSatu(p) {
        bukaJendelaCetak(bungkusHtmlCetak(renderPayslipHtml({
          noAbsen: p.noAbsen, nama: p.nama, divisi: divisiPayslip(p), jabatan: p.jabatan,
          periodeDari: p.periodeDari, periodeSampai: p.periodeSampai,
          hariDibayar: p.hariDibayar, upahHarian: p.upahHarian, nominalGaji: p.nominalGaji,
          jamLembur: p.jamLembur, tarifLembur: p.tarifLembur, nominalLembur: p.nominalLembur,
          totalNominal: p.totalNominal
        }), 'Slip ' + p.nama));
        }

        /* Print helpers (duplikat, karena file ini terpisah dari admin) */
        function renderPayslipHtml(x) {
        function tgl(v) { return v ? dmy(v) : '—'; }
        var favicon = document.querySelector('link[rel~="icon"]');
        var logoUrl = favicon ? favicon.href : new URL('favicon.svg', document.baseURI).href;
        var periode = tgl(x.periodeDari || x.periode_dari) + ' s.d. ' + tgl(x.periodeSampai || x.periode_sampai);
        var tanpaGaji = !!(x.tanpaGajiHarian || x.tanpa_gaji_harian);
        var statusKaryawan = x.status || '';
        
        var gajiRow;
        if (tanpaGaji) {
          gajiRow = '<tr>' +
          '<td>Gaji Pokok</td>' +
          '<td colspan="2"><em style="color:#666">Status ' + (statusKaryawan || 'HT/KT') + ' — dibayar di luar rekapan ini</em></td>' +
          '<td>' + formatRupiah(0) + '</td></tr>';
        } else {
          gajiRow = '<tr>' +
          '<td>Gaji Pokok</td>' +
          '<td>' + (x.hariDibayar || x.hari_dibayar || 0) + ' hari</td>' +
          '<td>' + formatRupiah(x.upahHarian || x.upah_harian) + '</td>' +
          '<td>' + formatRupiah(x.nominalGaji || x.nominal_gaji) + '</td></tr>';
        }
        
        return '' +
          '<div class="payslip">' +
          '<div class="slip-head"><div class="slip-brand">' +
            '<img class="slip-logo" src="' + esc(logoUrl) + '" alt="Logo PT Raja Palma">' +
            '<div><strong>PT RAJA PALMA</strong><small>Human Resources</small></div>' +
          '</div><div class="slip-title">SLIP GAJI<br><small>' + periode + '</small></div></div>' +
          '<div class="slip-info">' +
            '<div><label>No. Absen</label><span>' + (x.noAbsen || x.no_absen || '—') + '</span></div>' +
            '<div><label>Nama</label><span>' + (x.nama || '—') + '</span></div>' +
            '<div><label>Divisi</label><span>' + (x.divisi || '—') + '</span></div>' +
            '<div><label>Status</label><span>' + (statusKaryawan || '—') + '</span></div>' +
          '</div>' +
          '<table class="slip-table">' +
            '<thead><tr><th>Komponen</th><th>Jumlah</th><th>Tarif</th><th>Nominal</th></tr></thead>' +
            '<tbody>' +
            gajiRow +
            '<tr><td>Lembur</td><td>' + Number(x.jamLembur || x.jam_lembur || 0).toFixed(2) + ' jam</td>' +
              '<td>' + formatRupiah(x.tarifLembur || x.tarif_lembur_per_jam) + '</td>' +
              '<td>' + formatRupiah(x.nominalLembur || x.nominal_lembur) + '</td></tr>' +
            '<tr class="total"><td colspan="3">TOTAL DITERIMA</td><td>' +
              formatRupiah(x.totalNominal || x.total_nominal) + '</td></tr>' +
            '</tbody>' +
          '</table>' +
          (tanpaGaji ? '<p style="--unused-text-scale:11px;color:#666;margin-top:-10px;margin-bottom:10px;font-style:italic">Catatan: Gaji pokok karyawan berstatus ' + (statusKaryawan || 'HT/KT') + ' dibayarkan melalui jalur penggajian bulanan. Slip ini hanya mencakup lembur.</p>' : '') +
          '<div class="slip-foot">' +
            '<div class="ttd"><span>Karyawan</span><i></i></div>' +
            '<div class="ttd"><span>HRD / Finance</span><i></i></div>' +
          '</div>' +
          '<p class="slip-note">Dokumen dibuat otomatis oleh sistem. Hubungi HRD bila ada pertanyaan.</p>' +
          '</div>';
        }

        function bungkusHtmlCetak(body, judul) {
        return '<!doctype html><html><head><meta charset="utf-8"><title>' + (judul || 'Slip Gaji') + '</title><style>' +
          '@page{size:A4;margin:15mm}*{box-sizing:border-box}body{font-family:Arial,sans-serif;--unused-text-scale:12px;color:#000;margin:0}' +
          '.page-break{page-break-after:always;height:0}' +
          '.payslip{padding:0;margin:0 0 10px}' +
          '.slip-head{display:flex;justify-content:space-between;align-items:center;border-bottom:3px solid #000;padding-bottom:12px;margin-bottom:16px}' +
          '.slip-brand{display:flex;align-items:center;gap:10px}' +
          '.slip-logo{display:block;width:56px;height:auto;aspect-ratio:1349/1097;object-fit:contain;border:0;border-radius:0}' +
          '.slip-brand strong{--unused-text-scale:18px;display:block}.slip-brand small{--unused-text-scale:10px;letter-spacing:2px;display:block;margin-top:2px}' +
          '.slip-title{text-align:right;--unused-text-scale:16px;font-weight:800;line-height:1.3}.slip-title small{--unused-text-scale:11px;font-weight:600}' +
          '.slip-info{display:grid;grid-template-columns:1fr 1fr;gap:8px 24px;padding:14px;background:#f4f4f4;border-radius:6px;margin-bottom:16px}' +
          '.slip-info div{display:flex;gap:8px;--unused-text-scale:12px}.slip-info label{min-width:80px;font-weight:700}' +
          '.slip-table{width:100%;border-collapse:collapse;margin-bottom:20px}' +
          '.slip-table th,.slip-table td{padding:9px 12px;border:1px solid #999;text-align:left;--unused-text-scale:12px}' +
          '.slip-table th{background:#e8e8e8;--unused-text-scale:10px;text-transform:uppercase;letter-spacing:1px}' +
          '.slip-table td:nth-child(2),.slip-table td:nth-child(3),.slip-table td:nth-child(4){text-align:right;font-variant-numeric:tabular-nums}' +
          '.slip-table .total{background:#f0f0f0;font-weight:800;--unused-text-scale:13px}' +
          '.slip-foot{display:grid;grid-template-columns:1fr 1fr;gap:40px;margin-top:30px}' +
          '.ttd{text-align:center;--unused-text-scale:12px}.ttd i{display:block;border-top:1px solid #000;margin-top:55px}' +
          '.slip-note{text-align:center;--unused-text-scale:10px;color:#666;margin-top:20px}' +
          '</style></head><body>' + body + '</body></html>';
        }

        function bukaJendelaCetak(html) {
        var w = window.open('', '_blank', 'width=800,height=900');
        if (!w) { toast('Izinkan pop-up untuk mencetak / simpan PDF.'); return; }
        w.document.open(); w.document.write(html); w.document.close();
        setTimeout(function () { try { w.focus(); w.print(); } catch (e) {} }, 400);
        }

        function tampilJam() {
        try {
          $('jam').textContent = new Intl.DateTimeFormat('id-ID', { timeZone: 'Asia/Jakarta', weekday: 'long', year: 'numeric', month: 'long', day: 'numeric',
          hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false }).format(new Date());
        } catch (e) {}
        }
        function toggleLihat(idInput, idTombol) {
        $(idTombol).addEventListener('click', function () {
          var x = $(idInput), tampil = x.type === 'password';
          x.type = tampil ? 'text' : 'password';
          this.classList.toggle('is-shown', tampil);
          this.setAttribute('aria-label', tampil ? 'Sembunyikan password' : 'Lihat password');
          this.setAttribute('aria-pressed', String(tampil));
        });
        }
        function pulihkanSesi() {
        S.token = bacaToken();
        if (!S.token) {
          if (typeof fokusAwal === 'function') fokusAwal();
          if (window.tutupSplash) window.tutupSplash(true);
          return;
        }
        api('sesiInfo').then(function (r) {
          if (!peranCocok(r.peran)) {
            var t = S.token;
            resetSesi(); cabutToken(t);
            tampilPesan('Sesi tidak sesuai dengan portal ini. Silakan login lagi.');
            if (window.tutupSplash) window.tutupSplash(true);
            return;
          }
          S.peran = r.peran; S.karyawan = r.karyawan || null; S.hak = r.hakAkses || [];
          bukaAplikasi();
          mulaiHeartbeatPortal();
          if (window.tutupSplash) window.tutupSplash(true);
        }).catch(function (e) {
          if (pesanError(e) !== 'SESI_HABIS' && pesanError(e) !== 'PERMINTAAN_DIBATALKAN') {
            resetSesi(); tampilPesan('Tidak dapat memeriksa sesi: ' + pesanError(e));
          }
          if (window.tutupSplash) window.tutupSplash(true);
        });
        }
        // UBAH NOMOR INI SENDIRI: format internasional tanpa tanda +, spasi, atau strip.
        var NOMOR_WA_BANTUAN_PASSWORD = '6285268499210';

        function initBersama() {
        siapkanAnimasiScroll();
        siapkanBannerLengket();
        pasangPerlindunganInteraksi();
        tampilJam(); setInterval(tampilJam, 1000);
        var temaAwal = 'light';
        try { temaAwal = localStorage.getItem('hrd_tema') || 'light'; } catch (e) {}
        aturTema(temaAwal === 'dark');
        function toggleTema() {
          aturTema(document.documentElement.getAttribute('data-theme') !== 'dark');
        }
        $('themeToggle').addEventListener('click', toggleTema);
        $('loginThemeToggle').addEventListener('click', toggleTema);

        var lupaModal = $('lupaPasswordModal');
        $('bukaLupaPassword').addEventListener('click', function () {
          lupaModal.classList.remove('hidden');
          $('tutupLupaPassword').focus();
        });
        function tutupLupaModal() {
          lupaModal.classList.add('hidden');
          $('bukaLupaPassword').focus();
        }
        $('tutupLupaPassword').addEventListener('click', tutupLupaModal);
        lupaModal.addEventListener('click', function (e) {
          if (e.target === lupaModal) tutupLupaModal();
        });
        document.addEventListener('keydown', function(e) {
          if (e.key === 'Escape' && !lupaModal.classList.contains('hidden')) tutupLupaModal();
        });
        $('hubungiWhatsApp').addEventListener('click', function () {
          var nomor = String(NOMOR_WA_BANTUAN_PASSWORD || '').replace(/\\D/g, '');
          if (!nomor || /x/i.test(NOMOR_WA_BANTUAN_PASSWORD)) {
          alert('Nomor WhatsApp belum diatur. Ubah NOMOR_WA_BANTUAN_PASSWORD di script terlebih dahulu.');
          return;
          }
          var pesanWA = 'Halo Admin, saya karyawan PT Raja Palma. Saya lupa password Portal Karyawan dan perlu bantuan pemulihan akun.';
          var urlWA = 'https://wa.me/' + nomor + '?text=' + encodeURIComponent(pesanWA);
          window.open(urlWA, '_blank', 'noopener,noreferrer');
        });

        $('menuToggle').addEventListener('click', function () {
          aturMenu(!$('app').classList.contains('nav-open'));
        });

        // Geser kiri/kanan pada konten untuk berpindah ke modul berikut/sebelumnya.
        var titikAwalGestur = null;
        $('isi').addEventListener('touchstart', function (e) {
          if (!window.matchMedia('(max-width: 800px)').matches || e.touches.length !== 1) {
          titikAwalGestur = null;
          return;
          }
          if (document.querySelector('.overlay:not(.hidden), #lupaPasswordModal:not(.hidden)')) {
          titikAwalGestur = null;
          return;
          }
          var target = e.target;
          if (target.closest('input, textarea, select, button, a, [contenteditable="true"], .tabelbungkus, [role="dialog"]')) {
          titikAwalGestur = null;
          return;
          }
          var sentuhan = e.touches[0];
          // Sisakan tepi layar untuk gestur kembali milik browser/OS.
          if (sentuhan.clientX < 28 || sentuhan.clientX > window.innerWidth - 28) {
          titikAwalGestur = null;
          return;
          }
          titikAwalGestur = { x: sentuhan.clientX, y: sentuhan.clientY };
        }, { passive: true });
        document.addEventListener('touchend', function (e) {
          if (!titikAwalGestur || !e.changedTouches.length) return;
          var awal = titikAwalGestur;
          titikAwalGestur = null;
          if (!window.matchMedia('(max-width: 800px)').matches) return;
          var akhir = e.changedTouches[0];
          var dx = akhir.clientX - awal.x, dy = akhir.clientY - awal.y;
          var ambang = Math.max(70, Math.min(110, window.innerWidth * 0.18));
          if (Math.abs(dx) < ambang || Math.abs(dx) < Math.abs(dy) * 1.3) return;
          var nav = $('menu');
          var tombolModul = Array.prototype.slice.call(nav.querySelectorAll('.nav[data-id]'));
          var aktif = tombolModul.findIndex(function (b) { return b.getAttribute('aria-current') === 'page'; });
          if (aktif < 0) return;
          var tujuan = aktif + (dx < 0 ? 1 : -1);
          // Jangan menutup portal atau berpindah keluar halaman saat sudah di ujung daftar.
          if (tujuan >= 0 && tujuan < tombolModul.length) pilih(tombolModul[tujuan].dataset.id);
        }, { passive: true });
        document.addEventListener('touchcancel', function () { titikAwalGestur = null; }, { passive: true });

        // Gestur dari tepi mengikuti entri menu yang sama dengan tombol Back/Forward browser.
        var gesturTepiAwal = null;
        document.addEventListener('touchstart', function (e) {
          if ($('app').classList.contains('hidden') || e.touches.length !== 1
          || document.querySelector('.overlay:not(.hidden), #lupaPasswordModal:not(.hidden)')) {
          gesturTepiAwal = null;
          return;
          }
          var sentuhan = e.touches[0], lebar = window.innerWidth;
          if (sentuhan.clientX <= 24 && indeksRiwayatMenu > 0) gesturTepiAwal = { x: sentuhan.clientX, y: sentuhan.clientY, tepi: 'kiri' };
          else if (sentuhan.clientX >= lebar - 24 && indeksRiwayatMenu < riwayatMenu.length - 1) gesturTepiAwal = { x: sentuhan.clientX, y: sentuhan.clientY, tepi: 'kanan' };
          else gesturTepiAwal = null;
        }, { passive: true });
        document.addEventListener('touchend', function (e) {
          if (!gesturTepiAwal || !e.changedTouches.length) return;
          var awal = gesturTepiAwal;
          gesturTepiAwal = null;
          var akhir = e.changedTouches[0], dx = akhir.clientX - awal.x, dy = akhir.clientY - awal.y;
          if (Math.abs(dx) < 70 || Math.abs(dx) < Math.abs(dy) * 1.3) return;
          if (awal.tepi === 'kiri' && dx > 0) history.back();
          else if (awal.tepi === 'kanan' && dx < 0) history.forward();
        }, { passive: true });
        document.addEventListener('touchcancel', function () { gesturTepiAwal = null; }, { passive: true });
        window.addEventListener('popstate', function (e) {
          if ($('app').classList.contains('hidden') || !e.state || e.state.__rpPortalMenu !== true) return;
          var id = e.state.menuId;
          if (typeof id !== 'string') return;
          indeksRiwayatMenu = Number(e.state.menuIndex);
          pilih(id, true);
        });

        $('menu').addEventListener('pointerenter', function () {
          clearTimeout(menuCloseTimer);
        });
        $('menu').addEventListener('pointerleave', jadwalkanTutupMenu);
        $('masuk').addEventListener('click', masuk);
        function tutupPilihanAkun() {
          $('profilToggle').setAttribute('aria-expanded', 'false');
          $('profilMenu').classList.add('hidden');
        }
        $('bukaProfil').addEventListener('click', function () {
          tutupPilihanAkun(); pilih('profil');
        });
        $('gantiPasswordMenu').addEventListener('click', function () {
          tutupPilihanAkun(); pilih('password');
        });
        $('keluar').addEventListener('click', function () {
          tutupPilihanAkun(); keluar();
        });
        $('profilToggle').addEventListener('click', function () {
          if ($('app').classList.contains('header-collapsed')) {
            aturHeaderRingkas(false);
            jadwalkanHeaderRingkas(8000);
            return;
          }
          var buka = this.getAttribute('aria-expanded') !== 'true';
          this.setAttribute('aria-expanded', String(buka)); $('profilMenu').classList.toggle('hidden', !buka);
          if (buka) requestAnimationFrame(posisikanMenuProfil);
          jadwalkanHeaderRingkas(8000);
        });
        window.addEventListener('resize', posisikanMenuProfil);
        window.addEventListener('scroll', posisikanMenuProfil, true);
        if (window.visualViewport) {
          window.visualViewport.addEventListener('resize', posisikanMenuProfil);
          window.visualViewport.addEventListener('scroll', posisikanMenuProfil);
        }
        document.addEventListener('click', function (e) {
          tutupMenu();
          var app = $('app'), nav = $('menu'), tombolNav = $('menuToggle');
          if (app.classList.contains('nav-open') && !nav.contains(e.target) && !tombolNav.contains(e.target)) aturMenu(false);
          if (!$('profilToggle').contains(e.target) && !$('profilMenu').contains(e.target)) {
          $('profilToggle').setAttribute('aria-expanded', 'false'); $('profilMenu').classList.add('hidden');
          }
        });
        document.addEventListener('keydown', function (e) {
          if (e.key === 'Escape') { tutupMenu(); $('profilToggle').setAttribute('aria-expanded', 'false'); $('profilMenu').classList.add('hidden'); }
        });
        window.addEventListener('scroll', tutupMenu, true);
        }

                 var MENU_KARYAWAN = [
         { id: 'beranda', n: 'Beranda', k: 'Menu utama' },
                  { id: 'absensi', n: 'Absensi', k: 'Riwayat, dinas luar & kalender libur' },
         { id: 'lembur', n: 'Lembur', k: 'Riwayat lembur' },
        { id: 'rekapan', n: 'Rekapan', k: 'Ringkasan kerja dan slip' },
        { id: 'disiplin', n: 'Disiplin', k: 'Catatan disiplin' },
        { id: 'sop', n: 'SOP', k: 'Prosedur kerja' },
        { id: 'karyawan', n: 'Data Karyawan', k: 'Direktori terbatas' },
        { id: 'profil', n: 'Data Pribadi', k: 'Profil karyawan' },
        { id: 'password', n: 'Ganti Password', k: 'Keamanan akun' }
        ];
                 var HAL = {
                  beranda: renderBeranda, profil: renderProfilSendiri, karyawan: renderDirektori, absensi: renderAbsensiKaryawan,
         disiplin: renderModulData, sop: renderModulData, lembur: renderLemburKaryawan, rekapan: renderRekapanKaryawan, password: renderGantiPassword
         };
        function hakDari(id) {
        return S.hak.filter(function (h) { return h.menuId === id; })[0]
          || { lihat: false, cakupan: 'sendiri', tambah: false, edit: false, hapus: false };
        }
        function boleh(id, aksi) {
        var h = hakDari(id);
        if (!h || !h.lihat) return false;
        if (!aksi || aksi === 'lihat') return true;
        return h[aksi] === true;
        }
        function bolehEdit(id) { return boleh(id, 'edit'); }
        function bolehHapus(id) { return boleh(id, 'hapus'); }
        function bolehTambah(id) { return boleh(id, 'tambah'); }
        function labelPeran() { return 'Karyawan · ' + ((S.karyawan && S.karyawan.nama) || ''); }
                                   function daftarMenu() { return MENU_KARYAWAN.filter(function (m) { if (m.id === 'beranda') return true; var hak = hakDari(m.id); return m.id !== 'profil' && m.id !== 'password' && hak.lihat; }); }
        function halamanAwal(daftar) {
        if (S.karyawan && S.karyawan.wajibGantiPassword) return 'password';
        return 'beranda';
        }
        function stateRiwayatMenu(id, indeks) {
        var state = history.state && typeof history.state === 'object' ? Object.assign({}, history.state) : {};
        state.__rpPortalMenu = true;
        state.menuId = id;
        state.menuIndex = indeks;
        return state;
        }
        function siapkanRiwayatMenu(id) {
        riwayatMenu = [id];
        indeksRiwayatMenu = 0;
        riwayatMenuSiap = true;
        try { history.replaceState(stateRiwayatMenu(id, 0), '', location.href); } catch (e) {}
        }
        function simpanNavigasiMenu(id) {
        if (!riwayatMenuSiap) { siapkanRiwayatMenu(id); return; }
        if (riwayatMenu[indeksRiwayatMenu] === id) return;
        var berikutnya = riwayatMenu.slice(0, indeksRiwayatMenu + 1);
        berikutnya.push(id);
        var indeksBaru = berikutnya.length - 1;
        try { history.pushState(stateRiwayatMenu(id, indeksBaru), '', location.href); }
        catch (e) { return; }
        riwayatMenu = berikutnya;
        indeksRiwayatMenu = indeksBaru;
        }
                 function pilih(id, dariRiwayat) {
         if (id === 'kalender-libur') { absHomeK = false; absTabK = 'libur'; id = 'absensi'; }
         if (S.karyawan && S.karyawan.wajibGantiPassword && id !== 'password') { toast('Ganti password terlebih dahulu.'); return; }
         if (id !== 'beranda' && id !== 'password' && id !== 'profil' && !hakDari(id).lihat) { toast('Menu ini tidak diizinkan untuk akun Anda.'); return; }
         var isiNavigasi = $('isi');
         var tokenNavigasi = ++navigasiMenuToken;
         clearTimeout(navigasiMenuTimer);
         if (!$('app').classList.contains('hidden') && isiNavigasi.children.length) {
          isiNavigasi.classList.remove('page-enter');
          void isiNavigasi.offsetWidth;
          isiNavigasi.classList.add('page-leave');
          navigasiMenuTimer = setTimeout(function () {
          if (tokenNavigasi !== navigasiMenuToken) return;
          tampilkanMenuDipilih(id, dariRiwayat, tokenNavigasi);
          }, 145);
          return;
         }
         tampilkanMenuDipilih(id, dariRiwayat, tokenNavigasi);
         }
         function tampilkanMenuDipilih(id, dariRiwayat, tokenNavigasi) {
        if (!dariRiwayat) simpanNavigasiMenu(id);
        if (pengendaliHalaman) pengendaliHalaman.abort();
        pengendaliHalaman = typeof AbortController !== 'undefined' ? new AbortController() : null;
        batalkanTekanLamaAktif();
        $('app').classList.toggle('home-active', id === 'beranda');
        if (id === 'beranda') aturMenu(false);
        document.querySelectorAll('.nav').forEach(function (n) {
          if (n.dataset.id === id) n.setAttribute('aria-current', 'page'); else n.removeAttribute('aria-current');
        });
        tandaiBottomNav(id);
        $('app').dataset.mc = id;
        var navAktif = document.querySelector('.nav[aria-current="page"]');
        if (navAktif && $('app').classList.contains('nav-open') && window.matchMedia('(max-width: 800px)').matches) {
          navAktif.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'smooth' });
        }
        tutupMenu();
                 if (id === 'absensi' && !absTanggalTujuan && absTabK !== 'libur') absHomeK = true;
         if (id === 'lembur') lemburHomeK = true;
         if (id === 'rekapan') rekapanHomeK = true;
         var fn = HAL[id];

        if (fn) fn(id);
        var isiNavigasi = $('isi');
        isiNavigasi.classList.remove('page-leave', 'page-enter');
        void isiNavigasi.offsetWidth;
        isiNavigasi.classList.add('page-enter');
        clearTimeout(navigasiMenuTimer);
        navigasiMenuTimer = setTimeout(function () {
          if (tokenNavigasi === navigasiMenuToken) isiNavigasi.classList.remove('page-enter');
        }, 520);
                 window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
         if (id !== 'beranda' && !dariRiwayat) gulirKeIsiModul();
         jadwalkanHeaderRingkas(4200);
          }

         function ambilLogin() {
        var u = $('employeeUsername').value.trim(), pw = $('employeePassword').value;
        if (!u || !pw) { tampilPesan('Isi nomor absen dan password.'); return null; }
        return { aksi: 'karyawanLogin', param: { username: u, password: pw } };
        }
        function bersihLogin() { $('employeePassword').value = ''; }
        function fokusAwal() { $('employeeUsername').focus(); }

        function esc(v) {
        return String(v == null || v === '' ? '—' : v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
        }
        var FOTO_PROFIL_SERVER = '';
        var FOTO_PROFIL_ASLI = '';
        var FOTO_DIREKTORI_SERVER = Object.create(null);
        var FOTO_PROFIL_ZOOM = 100;
        try {
          var zoomFotoTersimpan = Number(localStorage.getItem('hrd_foto_profil_zoom'));
          if (zoomFotoTersimpan >= 70 && zoomFotoTersimpan <= 180) FOTO_PROFIL_ZOOM = zoomFotoTersimpan;
        } catch (e) {}
        function terapkanZoomFotoProfil() {
          FOTO_PROFIL_ZOOM = 100;
          document.documentElement.style.removeProperty('--rp-photo-zoom');
          document.querySelectorAll('.profile-photo-button img,.profile-avatar img,.beranda-profile-photo img,.direktori-row-avatar img').forEach(function (img) {
            img.style.objectFit = 'cover';
            img.style.objectPosition = 'center';
            img.style.transform = 'none';
          });
          try { localStorage.removeItem('hrd_foto_profil_zoom'); } catch (e) {}
        }
        terapkanZoomFotoProfil(FOTO_PROFIL_ZOOM);
        function fotoProfilTersimpan() { return FOTO_PROFIL_SERVER || ''; }
        function terapkanCropFotoProfil(img) {
          img.style.objectFit = 'cover';
          img.style.objectPosition = 'center';
          img.style.transform = 'none';
        }
        function idFotoKaryawan(r) {
        r = r || {};
        return String(r.id || r.idKaryawan || r.userId || r.user_id || r.noAbsen || r.no_absen || r.nip || '').trim();
        }
        function kunciIdFotoKaryawan(id) { return String(id == null ? '' : id).trim().toLowerCase(); }
        function daftarIdFotoKaryawan(r) {
        r = r || {};
        return [r.id, r.idKaryawan, r.userId, r.user_id, r.noAbsen, r.no_absen, r.nip]
          .filter(function (id) { return id != null && String(id).trim() !== ''; })
          .map(function (id) { return String(id).trim(); });
        }
        function nilaiFotoKaryawan(v) {
        if (typeof v === 'string') return v;
        if (!v || typeof v !== 'object') return '';
        return v.fotoProfilData || v.fotoProfil || v.foto || v.avatar || v.url || v.data || '';
        }
        function fotoServerKaryawan(r) {
        r = r || {};
        var ids = daftarIdFotoKaryawan(r);
        for (var i = 0; i < ids.length; i++) {
          var foto = FOTO_DIREKTORI_SERVER[kunciIdFotoKaryawan(ids[i])];
          if (foto) return foto;
        }
        return nilaiFotoKaryawan(r.fotoProfilData || r.fotoProfil || r.foto || r.avatar);
        }

        // Satu permintaan profil dipakai bersama oleh avatar header dan halaman Profil.
        function ambilProfil() {
        if (!S.profilPromise) {
          var pr = api('karyawanProfil');
          S.profilPromise = pr;
          pr.catch(function () { if (S.profilPromise === pr) S.profilPromise = null; });
        }
        return S.profilPromise;
        }
        function tampilkanFotoProfil(src) {
        var avatar = document.querySelector('.profile-avatar');
        if (!avatar) return;
        avatar.innerHTML = '';
            if (src) {
            var img = el('img', { src: src, alt: 'Foto profil karyawan' });
            terapkanCropFotoProfil(img);
            avatar.appendChild(img);
          } else avatar.appendChild(ikon(IKON.profil));
        }
        // Muat foto dari backend setiap kali sesi Portal Karyawan dibuka,
        // agar avatar header langsung memakai foto terbaru yang tersimpan di Drive.
        function muatFotoProfilHeader() {
        if (PORTAL === 'admin' || !S.token) return;
        FOTO_PROFIL_SERVER = '';
        tampilkanFotoProfil('');
        ambilProfil().then(function (r) {
          if (!r || !r.ok) return;
          FOTO_PROFIL_SERVER = r.fotoProfilData || '';
          FOTO_PROFIL_ASLI = FOTO_PROFIL_SERVER;
          tampilkanFotoProfil(FOTO_PROFIL_SERVER);
        }).catch(function () {
          // Jangan mengganggu proses login/menu jika foto gagal dimuat.
          tampilkanFotoProfil(FOTO_PROFIL_SERVER);
        });
        }

        function cropFotoProfil(file) {
        return bacaGambarUntukKompres(file).then(function (g) {
          return new Promise(function (selesai) {
            var ukuran = 260, zoom = 1, geserX = 0, geserY = 0, drag = null, sudahSelesai = false;
            var url = URL.createObjectURL(file);
            var gambar = el('img', { src: url, alt: 'Pratinjau crop foto profil', draggable: 'false' });
            var pratinjau = el('div', { class: 'profile-crop-preview', role: 'img', 'aria-label': 'Pratinjau foto dalam crop lingkaran' }, [gambar]);
            var zoom = el('input', { type: 'range', min: '100', max: '300', step: '5', value: '100', 'aria-label': 'Perbesar foto sebelum dipotong' });
            var bantuan = el('p', { class: 'sub2 profile-crop-help', text: 'Geser foto untuk mengatur posisi. Gunakan penggeser untuk memperbesar.' });
            var isiCrop = [pratinjau, bantuan, fieldEl('Perbesar foto', zoom)];
            function ukurGambar() {
              var skala = Math.max(ukuran / g.w, ukuran / g.h) * (Number(zoom.value) / 100);
              var lebar = g.w * skala, tinggi = g.h * skala;
              var kiri = (ukuran - lebar) / 2 + geserX;
              var atas = (ukuran - tinggi) / 2 + geserY;
              kiri = Math.min(0, Math.max(ukuran - lebar, kiri));
              atas = Math.min(0, Math.max(ukuran - tinggi, atas));
              gambar.style.width = lebar + 'px'; gambar.style.height = tinggi + 'px';
              gambar.style.left = kiri + 'px'; gambar.style.top = atas + 'px';
              return { skala: skala, kiri: kiri, atas: atas };
            }
            gambar.addEventListener('load', ukurGambar);
            zoom.addEventListener('input', function () { geserX = 0; geserY = 0; ukurGambar(); });
            pratinjau.addEventListener('pointerdown', function (e) {
              drag = { x: e.clientX, y: e.clientY, gx: geserX, gy: geserY };
              pratinjau.setPointerCapture(e.pointerId);
            });
            pratinjau.addEventListener('pointermove', function (e) {
              if (!drag) return;
              geserX = drag.gx + e.clientX - drag.x; geserY = drag.gy + e.clientY - drag.y;
              ukurGambar();
            });
            ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(function (nama) {
              pratinjau.addEventListener(nama, function () { drag = null; });
            });
            var modal = bukaModal('Atur Foto Profil', isiCrop, [
              { teks: 'Batal', klik: function (t) { t(); } },
              { teks: 'Gunakan Foto', kelas: 'primary', klik: function (t, b) {
                b.disabled = true;
                try {
                  var posisi = ukurGambar(), potong = ukuran / posisi.skala;
                  var kanvas = document.createElement('canvas');
                  kanvas.width = 512; kanvas.height = 512;
                  kanvas.getContext('2d').drawImage(g.sumber, -posisi.kiri / posisi.skala, -posisi.atas / posisi.skala, potong, potong, 0, 0, 512, 512);
                  var hasil = { nama: String(file.name || 'foto').replace(/\.[^.]+$/, '') + '.jpg', mimeType: 'image/jpeg', data: kompresCanvasJpeg(kanvas, 220 * 1024) };
                  sudahSelesai = true; t(); selesai(hasil);
                } catch (e) { toast('Foto tidak dapat dipotong. Coba pilih foto lain.', 'error'); b.disabled = false; }
              } }
            ], function () {
              URL.revokeObjectURL(url); g.bersih();
              if (!sudahSelesai) selesai(null);
            });
            modal.box.classList.add('profile-crop-modal');
          });
        });
        }

        function kontrolFotoProfil(inisial) {
        var kontrol = el('div', { class: 'profile-photo-control' });
        var tombol = el('button', { type: 'button', class: 'avatar profile-photo-button', 'aria-label': 'Pilih foto profil', title: 'Pilih foto profil' });
        var input = el('input', { type: 'file', accept: 'image/jpeg,image/png,image/webp,image/gif', class: 'hidden', 'aria-label': 'Pilih foto profil' });
      
        function gambar(src) {
          tombol.innerHTML = '';
          tombol.classList.toggle('has-photo', !!src);
          tombol.classList.toggle('no-photo', !src);
          tombol.setAttribute('aria-label', src ? 'Lihat dan kelola foto profil' : 'Pilih foto profil');
          tombol.title = src ? 'Lihat dan kelola foto profil' : 'Pilih foto profil';
          if (src) {
            var im = el('img', { src: src, alt: '', decoding: 'async' });
            terapkanCropFotoProfil(im);
            im.addEventListener('error', function () { gambar(''); });
            tombol.appendChild(im);
          } else {
            var kamera = ikon(IKON.kamera);
            kamera.classList.add('profile-photo-camera-icon');
            tombol.appendChild(el('span', { class: 'profile-photo-initial', 'aria-hidden': 'true', text: inisial || 'K' }));
            tombol.appendChild(kamera);
          }
        }
        gambar(fotoProfilTersimpan());
        tombol.addEventListener('click', function () {
          var src = fotoProfilTersimpan();
          if (!src) { input.click(); return; }
          var sumberAsli = FOTO_PROFIL_ASLI || src;
          var pratinjau = el('img', { src: sumberAsli, alt: 'Foto profil asli yang diunggah', style: 'display:block;width:min(100%,420px);max-height:65vh;object-fit:contain;margin:0 auto;border-radius:var(--ui-r)' });
          bukaModal('Foto Profil', [pratinjau], [
          { teks: 'Ubah Foto', kelas: 'primary', klik: function (t) { t(); input.click(); } },
          { teks: 'Hapus Foto', kelas: 'bahaya', klik: async function (t) {
            t();
            var setuju = await konfirmasi('Hapus foto profil?', 'Foto profil akan dihapus.', 'Hapus', true);
            if (!setuju) return;
            try {
            var hasilHapus = await api('karyawanFotoProfilHapus');
            S.profilPromise = null; FOTO_PROFIL_SERVER = ''; FOTO_PROFIL_ASLI = ''; tampilkanFotoProfil('');
            toast(hasilHapus.pesan || 'Foto profil dihapus.');
            renderProfilSendiri();
            } catch (e) { toast(pesanError(e)); }
          } },
          { teks: 'Tutup', klik: function (t) { t(); } }
          ]);
        });
        input.addEventListener('change', async function () {
          var file = input.files && input.files[0];
          if (!file) return;
          if (!fileGambarValid(file)) { toast('Pilih foto JPG, PNG, WEBP, atau GIF.'); input.value = ''; return; }
          try {
          tombol.disabled = true;
            var hasil = await cropFotoProfil(file);
            if (!hasil) return;
            toast('Menyimpan foto profil…', 'info');
            var tersimpan = await api('karyawanFotoProfilSimpan', { foto: { nama: hasil.nama, mimeType: hasil.mimeType, data: hasil.data } });
              FOTO_PROFIL_SERVER = tersimpan.fotoProfilData || hasil.data;
              FOTO_PROFIL_ASLI = hasil.data;
              S.profilPromise = null;
          gambar(FOTO_PROFIL_SERVER);
          tampilkanFotoProfil(FOTO_PROFIL_SERVER);
          toast('Foto profil berhasil diterapkan.');
          } catch (e) {
          toast(pesanError(e) || 'Foto profil gagal disimpan.', 'error');
          } finally {
          tombol.disabled = false;
          input.value = '';
          }
        });
        kontrol.appendChild(tombol);
        kontrol.appendChild(input);
        return kontrol;
        }
        function renderBeranda() {
        var isi = $('isi');
        isi.innerHTML = '';
        var namaAwal = String((S.karyawan && S.karyawan.nama) || 'Karyawan').trim();
        var inisialAwal = namaAwal.split(/\s+/).filter(Boolean).slice(0, 2).map(function (x) { return x.charAt(0); }).join('').toUpperCase() || 'K';
        var waktu = new Date();
        var hari = ['Minggu','Senin','Selasa','Rabu','Kamis','Jumat','Sabtu'];
        var bulan = ['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember'];
        var tanggal = hari[waktu.getDay()] + ', ' + waktu.getDate() + ' ' + bulan[waktu.getMonth()] + ' ' + waktu.getFullYear();
        var kartuProfil = el('button', { type: 'button', class: 'beranda-profile', 'aria-label': 'Buka Profil Karyawan' });
        var foto = el('span', { class: 'beranda-profile-photo', id: 'berandaFoto' });
        function pasangFoto(src, inisial) {
          foto.innerHTML = '';
          if (src) {
          var img = el('img', { src: src, alt: 'Foto profil ' + (namaAwal || 'karyawan'), decoding: 'async' });
          terapkanCropFotoProfil(img);
          img.addEventListener('error', function () { foto.textContent = inisial || inisialAwal; });
          foto.appendChild(img);
          } else foto.textContent = inisial || inisialAwal;
        }
        pasangFoto(fotoProfilTersimpan(), inisialAwal);
        kartuProfil.appendChild(foto);
        kartuProfil.appendChild(el('span', { class: 'beranda-profile-meta' }, [
          el('span', { class: 'beranda-profile-label', text: 'PROFIL KARYAWAN' }),
          el('strong', { id: 'berandaNama', text: namaAwal }),
          el('span', { id: 'berandaProfilSub', text: 'Lihat profil dan data pribadi  ↗' })
        ]));
        kartuProfil.appendChild(el('span', { class: 'beranda-profile-info' }, [
          el('span', null, [el('small', { text: 'Divisi' }), el('strong', { id: 'berandaDivisi', text: '\u2014' })]),
          el('span', null, [el('small', { text: 'Jabatan' }), el('strong', { id: 'berandaJabatan', text: '\u2014' })])
        ]));
        kartuProfil.addEventListener('click', function () { pilih('profil'); });
        var welcome = el('section', { class: 'beranda-welcome' }, [
          el('div', null, [el('h2', { text: 'Halo, ' + namaAwal + ' 👋' }),
          el('p', { class: 'beranda-greeting', text: 'Selamat datang kembali di portal karyawan.' }),
          el('p', { class: 'beranda-date', style: 'margin-top:8px;--unused-text-scale:var(--unused-scale-sm);font-weight:800', text: tanggal })]),
          kartuProfil
        ]);
        isi.appendChild(welcome);
        isi.appendChild(el('div', { class: 'beranda-section-title' }, [el('h3', { text: 'Menu Utama' }), el('p', { text: 'Pilih menu untuk melanjutkan' })]));
        var grid = el('div', { class: 'beranda-menu-grid' });
        var itemBeranda = [
          {id:'absensi',n:'Absensi',k:'Riwayat kehadiran dan dinas luar',c:'#D9EBDD'},
          {id:'lembur',n:'Lembur',k:'Data dan riwayat lembur',c:'#F5EDC7'},
          {id:'rekapan',n:'Rekapan',k:'Ringkasan kerja dan slip',c:'#D8ECE8'},
          {id:'disiplin',n:'Disiplin',k:'Catatan dan riwayat disiplin',c:'#F5E4D5'},
          {id:'sop',n:'SOP',k:'Prosedur dan panduan kerja',c:'#E8E0F5'},
          {id:'karyawan',n:'Data Karyawan',k:'Lihat direktori karyawan',c:'#D8E7F3'}
        ];
        itemBeranda.forEach(function (m) {
          var h = hakDari(m.id);
          if (!h || !h.lihat) return;
          var tombol = el('button', { type: 'button', class: 'beranda-menu-card', 'data-menu-id': m.id, style: '--menu-accent:' + m.c });
          tombol.appendChild(el('span', { class: 'beranda-menu-icon' }, [ikon(IKON[m.id] || IKON.profil)]));
          tombol.appendChild(el('span', { class: 'beranda-menu-copy' }, [el('strong', { text: m.n }), el('span', { text: m.k })]));
          tombol.appendChild(el('span', { class: 'beranda-menu-arrow', 'aria-hidden': 'true', text: '↗' }));
          tombol.addEventListener('click', function () { pilih(m.id); });
          grid.appendChild(tombol);
        });
        isi.appendChild(grid);
        // Profil dari backend menjadi sumber nama dan foto, sama dengan halaman Data Pribadi.
        ambilProfil().then(function (r) {
          if (!r || !r.ok) return;
          var p = r.profil || {};
          var nama = String(p.nama || namaAwal).trim();
          var inisial = nama.split(/\s+/).filter(Boolean).slice(0,2).map(function(x){return x.charAt(0);}).join('').toUpperCase() || 'K';
          if ($('berandaNama')) $('berandaNama').textContent = nama;
          if ($('berandaDivisi')) $('berandaDivisi').textContent = p.divisi || '\u2014';
          if ($('berandaJabatan')) $('berandaJabatan').textContent = p.jabatan || '\u2014';
          var judul = isi.querySelector('.beranda-welcome h2');
          if (judul) judul.textContent = 'Halo, ' + nama + ' 👋';
          if ($('berandaProfilSub')) $('berandaProfilSub').textContent = (p.divisi || 'Karyawan') + ' · Lihat profil ↗';
          if (r.fotoProfilData) {
          FOTO_PROFIL_SERVER = r.fotoProfilData;
          FOTO_PROFIL_ASLI = r.fotoProfilData;
          }
          pasangFoto(FOTO_PROFIL_SERVER, inisial);
        }).catch(function () {});
        }

        function renderProfilSendiri() {
        var isi = halaman('Profil Karyawan');
        var keteranganProfil = el('p', { class: 'sub profile-footnote', text: 'Informasi profil dan data pribadi Anda. Perubahan data dilakukan oleh HRD.' });
        var kotak = el('div', { class: 'info loading', text: 'Memuat data pribadi' });
        isi.appendChild(kotak);
        ambilProfil().then(function (r) {
          var p = r.profil || {};
          FOTO_PROFIL_SERVER = r.fotoProfilData || '';
          FOTO_PROFIL_ASLI = FOTO_PROFIL_SERVER;
          tampilkanFotoProfil(FOTO_PROFIL_SERVER);
          var inisial = String(p.nama || 'K').split(/\s+/).filter(Boolean).slice(0, 2).map(function (x) { return x.charAt(0); }).join('').toUpperCase();
          var fotoKontrol = kontrolFotoProfil(inisial);
          var namaProfil = el('div', { class: 'pf-identity-name' }, [
          el('h4', { text: p.nama || 'Nama belum tersedia' }),
          el('span', { class: 'chip', text: p.divisi || 'Tanpa divisi' }), ' ',
          el('span', { class: 'chip', text: p.jabatan || 'Jabatan belum diisi' }),
          p.kategori ? el('span', { class: 'chip', text: 'Tenaga penugasan · ' + p.kategori }) : null
          ]);
          var top = el('div', { class: 'pf-top', style: 'margin-bottom:16px' }, [fotoKontrol, namaProfil]);
          function bagian(judul, fields, pakaiTop) {
          var dl = el('dl', { class: 'pf' });
          fields.forEach(function (f) { dl.appendChild(el('div', f[2] ? { class: 'lebar' } : null, [el('dt', { text: f[0] }), el('dd', { text: f[1] === 0 ? '0' : String(f[1] || '—') })])); });
          isi.appendChild(panelEl(judul, pakaiTop ? el('span', { class: 'status ok', text: p.status || '?' }) : null, [el('div', { class: 'pad' }, [pakaiTop ? top : null, dl])]));
          }
          bagian('Data Karyawan', (p.kategori ? [['Nomor absen', p.noAbsen], ['Kategori penugasan', p.kategori], ['Status kerja', p.status], ['Divisi / lokasi', p.divisi], ['Jabatan', p.jabatan], ['Skema HK', p.kategori === 'Rental' ? (p.skemaHK === 'DIBAYAR' ? 'Dibayar sesuai kehadiran' : 'Tidak dibayar') : 'Mengikuti aturan upah kategori']] : [['NIP / ID', p.nip], ['Nomor absen', p.noAbsen], ['Jenis kelamin', p.jk === 'L' ? 'Laki-laki' : (p.jk === 'P' ? 'Perempuan' : p.jk)], ['Jabatan', p.jabatan], ['Status kerja', p.status], ['Tanggal masuk', p.tglMasuk ? dmy(p.tglMasuk) : '']]), true);
          if (!p.kategori) bagian('Data Pribadi', [['NIK', p.nik], ['Tempat lahir', p.tempatLahir], ['Tanggal lahir', p.tglLahir ? dmy(p.tglLahir) : ''], ['Nomor HP', p.noHp], ['Status BPJS / Ketenagakerjaan', p.kTk, true]], false);
          isi.appendChild(keteranganProfil);
          selesaikanLoading(kotak, true);
        }).catch(function (e) { if (pesanError(e) !== 'SESI_HABIS' && pesanError(e) !== 'PERMINTAAN_DIBATALKAN') { kotak.className = 'alert'; kotak.textContent = pesanError(e) + ' '; kotak.appendChild(btn('Coba lagi', 'kecil', function () { S.profilPromise = null; renderProfilSendiri(); })); isi.appendChild(keteranganProfil); } });
        }

        function renderDirektori() {
        var hak = hakDari('karyawan');
        if (!hak || !hak.lihat) { toast('Menu Data Karyawan belum diizinkan oleh admin.'); return; }
        var semua = hak.cakupan === 'semua';
        var lihatDivisi = hak.cakupan === 'divisi';
        var infoCakupan = semua ? 'Semua karyawan'
          : (lihatDivisi ? ('Divisi: ' + (hak.divisi && hak.divisi.length ? hak.divisi.join(', ') : 'divisi Anda sendiri'))
          : 'Data Anda sendiri');
        var isi = halaman('Data Karyawan', 'Direktori karyawan sesuai hak akses akun Anda (' + infoCakupan + ').');
                 var daftar = [];
         var bisaEdit = bolehEdit('karyawan');
         var cari = (semua || lihatDivisi) ? el('input', { type: 'search', placeholder: 'Cari nama, divisi, NIP, atau kategori', 'aria-label': 'Cari data karyawan' }) : null;
         var statusDirektori = 'aktif';
         var statusTabs = semua ? el('div', { class: 'tabs direktori-status-tabs', role: 'tablist', 'aria-label': 'Status karyawan' }) : null;
         var tombolStatus = {};
         var count = el('p', { class: 'hitung' }), kotak = el('div');
                   var loadingDirektori = el('div', { class: 'info loading', text: 'Memuat direktori karyawan…', role: 'status', 'aria-live': 'polite' });
          var requestDirektori = 0, loadingDirektoriRun = 0;
          var tombolMuatUlang = btn('', 'kecil direktori-toolbar-icon', muat);
          tombolMuatUlang.setAttribute('aria-label', 'Muat ulang data karyawan'); tombolMuatUlang.title = 'Muat ulang';
                     tombolMuatUlang.appendChild(ikon('<path d="M20 11a8 8 0 0 0-14.9-3L4 10"/><path d="M4 5v5h5"/><path d="M4 13a8 8 0 0 0 14.9 3L20 14"/><path d="M20 19v-5h-5"/>'));
          var tombolEkspor = btn('', 'kecil direktori-toolbar-icon', exportXlsx);
          tombolEkspor.setAttribute('aria-label', 'Download XLSX'); tombolEkspor.title = 'Download XLSX';
          tombolEkspor.appendChild(ikon('<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M12 18v-6"/><path d="m9 15 3 3 3-3"/>'));
          isi.appendChild(el('div', { class: 'toolbar direktori-toolbar' }, [cari, tombolMuatUlang, tombolEkspor]));
          if (statusTabs) {
            [['aktif', 'Karyawan Aktif'], ['nonaktif', 'Karyawan Tidak Aktif'], ['eksternal', 'Karyawan Eksternal']].forEach(function (item) {
              var tab = btn(item[1], 'direktori-status-tab', function () { statusDirektori = item[0]; gambar(); });
              tab.setAttribute('role', 'tab');
              tab.setAttribute('data-status', item[0]);
              tombolStatus[item[0]] = tab;
              statusTabs.appendChild(tab);
            });
            isi.appendChild(statusTabs);
          }
         isi.appendChild(loadingDirektori); isi.appendChild(count); isi.appendChild(kotak);
                   function statusKaryawanDirektori(r) {
            return r.sumber === 'penugasan' ? 'eksternal' : (karyawanNonaktifPabrik(r) ? 'nonaktif' : 'aktif');
          }
          function dataTerlihat() {
            var q = cari ? cari.value.trim().toLowerCase() : '';
            var hasilCari = daftar.filter(function (r) { return !q || ['nama', 'divisi', 'nip', 'status', 'kategori'].some(function (k) { return String(r[k] || '').toLowerCase().indexOf(q) >= 0; }); });
            if (semua) return hasilCari.filter(function (r) { return statusKaryawanDirektori(r) === statusDirektori; });
            return hasilCari;
          }
         async function exportXlsx() {
           if (!hakDari('karyawan').lihat) { toast('Ekspor Data Karyawan tidak diizinkan untuk akun ini.'); return; }
           var rows = semua ? dataTerlihat() : dataTerlihat().filter(function (r) { return !karyawanNonaktifPabrik(r); });
          var headers = ['Nama karyawan', 'Divisi', 'Kategori', 'NIP', 'Status', 'Tanggal masuk', 'Lama kerja'];
          function xmlEscape(value) {
            var teks = Array.from(String(value == null ? '' : value)).filter(function (karakter) {
              var kode = karakter.codePointAt(0);
              return kode === 9 || kode === 10 || kode === 13 || (kode >= 32 && kode <= 0xD7FF)
                || (kode >= 0xE000 && kode <= 0xFFFD) || (kode >= 0x10000 && kode <= 0x10FFFF);
            }).join('');
            return teks.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/\"/g, '&quot;').replace(/'/g, '&apos;');
          }
          function cell(ref, value, style) {
            return '<c r="' + ref + '"' + (style == null ? '' : ' s="' + style + '"') + ' t="inlineStr"><is><t xml:space="preserve">' + xmlEscape(value) + '</t></is></c>';
          }
          function logoPng() {
            return new Promise(function (selesai) {
              var tautan = document.querySelector('link[rel~="icon"]');
              var gambar = new Image();
              gambar.onload = function () {
                try {
                  var rasio = (gambar.naturalWidth && gambar.naturalHeight) ? gambar.naturalHeight / gambar.naturalWidth : 1;
                  var lebar = 256, tinggi = Math.max(1, Math.round(lebar * rasio));
                  if (tinggi > 256) { tinggi = 256; lebar = Math.max(1, Math.round(tinggi / rasio)); }
                  var kanvas = document.createElement('canvas');
                  kanvas.width = lebar; kanvas.height = tinggi;
                  kanvas.getContext('2d').drawImage(gambar, 0, 0, lebar, tinggi);
                  var data = atob(kanvas.toDataURL('image/png').split(',')[1]), bytes = new Uint8Array(data.length);
                  for (var i = 0; i < data.length; i++) bytes[i] = data.charCodeAt(i);
                  selesai({ bytes: bytes, width: lebar, height: tinggi });
                } catch (e) { selesai(null); }
              };
              gambar.onerror = function () { selesai(null); };
              gambar.src = tautan ? tautan.href : new URL('favicon.svg', document.baseURI).href;
            });
          }
          try {
            var logo = await logoPng();
            var akhirData = rows.length + 5;
            var saatEkspor = new Date().toLocaleString('id-ID');
            var sheetRows = '<row r="1" ht="32" customHeight="1">' + cell('B1', 'DIREKTORI KARYAWAN', 1) + '</row>'
              + '<row r="2" ht="25" customHeight="1">' + cell('B2', 'PT RAJA PALMA', 2) + '</row>'
              + '<row r="3" ht="22" customHeight="1">' + cell('B3', 'Data karyawan | Diekspor ' + saatEkspor + ' | ' + rows.length + ' karyawan', 3) + '</row>'
              + '<row r="4" ht="10" customHeight="1"/>'
              + '<row r="5" ht="28" customHeight="1">' + headers.map(function (h, i) { return cell(String.fromCharCode(65 + i) + '5', h, 4); }).join('') + '</row>';
            rows.forEach(function (r, index) {
              var values = [r.nama || 'Nama belum tersedia', r.divisi || 'Tanpa divisi', r.kategori || '', r.nip || '', r.status || '',
                r.sumber === 'penugasan' ? '' : (r.tglMasuk ? dmy(r.tglMasuk) : ''),
                r.sumber === 'penugasan' ? '' : lamaKerja(r.tglMasuk, karyawanNonaktifPabrik(r) ? r.tglNonaktif : '')];
              var rowNo = index + 6;
              sheetRows += '<row r="' + rowNo + '" ht="22" customHeight="1">' + values.map(function (v, i) { return cell(String.fromCharCode(65 + i) + rowNo, v, 5); }).join('') + '</row>';
            });
            var tinggiLogo = 600000, lebarLogo = logo ? Math.round(tinggiLogo * logo.width / logo.height) : tinggiLogo;
            var drawingXml = '<xdr:wsDr xmlns:xdr="http://schemas.openxmlformats.org/drawingml/2006/spreadsheetDrawing" xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><xdr:oneCellAnchor><xdr:from><xdr:col>0</xdr:col><xdr:colOff>533400</xdr:colOff><xdr:row>0</xdr:row><xdr:rowOff>200000</xdr:rowOff></xdr:from><xdr:ext cx="' + lebarLogo + '" cy="' + tinggiLogo + '"/><xdr:pic><xdr:nvPicPr><xdr:cNvPr id="1" name="Logo PT Raja Palma" descr="Logo PT Raja Palma dari favicon"/><xdr:cNvPicPr><a:picLocks noChangeAspect="1"/></xdr:cNvPicPr></xdr:nvPicPr><xdr:blipFill><a:blip r:embed="rId1"/><a:stretch><a:fillRect/></a:stretch></xdr:blipFill><xdr:spPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="' + lebarLogo + '" cy="' + tinggiLogo + '"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom></xdr:spPr></xdr:pic><xdr:clientData/></xdr:oneCellAnchor></xdr:wsDr>';
            var files = [
              ['[Content_Types].xml', '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Default Extension="png" ContentType="image/png"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>' + (logo ? '<Override PartName="/xl/drawings/drawing1.xml" ContentType="application/vnd.openxmlformats-officedocument.drawing+xml"/>' : '') + '</Types>'],
              ['_rels/.rels', '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>'],
              ['xl/workbook.xml', '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets><sheet name="Data Karyawan" sheetId="1" r:id="rId1"/></sheets></workbook>'],
              ['xl/_rels/workbook.xml.rels', '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/><Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>'],
              ['xl/styles.xml', '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><fonts count="4"><font><sz val="11"/><name val="Calibri"/></font><font><b/><color rgb="FFFFFFFF"/><sz val="16"/><name val="Calibri"/></font><font><b/><color rgb="FF17324D"/><sz val="12"/><name val="Calibri"/></font><font><b/><color rgb="FFFFFFFF"/><sz val="10"/><name val="Calibri"/></font></fonts><fills count="4"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FF17324D"/><bgColor indexed="64"/></patternFill></fill><fill><patternFill patternType="solid"><fgColor rgb="FFEAF2F8"/><bgColor indexed="64"/></patternFill></fill></fills><borders count="2"><border><left/><right/><top/><bottom/><diagonal/></border><border><left style="thin"><color rgb="FFD6E0E8"/></left><right style="thin"><color rgb="FFD6E0E8"/></right><top style="thin"><color rgb="FFD6E0E8"/></top><bottom style="thin"><color rgb="FFD6E0E8"/></bottom><diagonal/></border></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="6"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/><xf numFmtId="0" fontId="1" fillId="2" borderId="0" xfId="0" applyAlignment="1"><alignment vertical="center"/></xf><xf numFmtId="0" fontId="2" fillId="0" borderId="0" xfId="0"/><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0" applyAlignment="1"><alignment vertical="center"/></xf><xf numFmtId="0" fontId="3" fillId="2" borderId="1" xfId="0" applyAlignment="1"><alignment horizontal="center" vertical="center" wrapText="1"/></xf><xf numFmtId="0" fontId="0" fillId="0" borderId="1" xfId="0" applyAlignment="1"><alignment vertical="center"/></xf></cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>'],
              ['xl/worksheets/sheet1.xml', '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><dimension ref="A1:G' + akhirData + '"/><sheetViews><sheetView workbookViewId="0"><pane ySplit="5" topLeftCell="A6" activePane="bottomLeft" state="frozen"/><selection pane="bottomLeft" activeCell="A6" sqref="A6"/></sheetView></sheetViews><cols><col min="1" max="1" width="26" customWidth="1"/><col min="2" max="2" width="22" customWidth="1"/><col min="3" max="3" width="20" customWidth="1"/><col min="4" max="4" width="18" customWidth="1"/><col min="5" max="5" width="16" customWidth="1"/><col min="6" max="6" width="17" customWidth="1"/><col min="7" max="7" width="18" customWidth="1"/></cols><sheetData>' + sheetRows + '</sheetData><autoFilter ref="A5:G' + akhirData + '"/><mergeCells count="3"><mergeCell ref="B1:G1"/><mergeCell ref="B2:G2"/><mergeCell ref="B3:G3"/></mergeCells>' + (logo ? '<drawing r:id="rId1"/>' : '') + '</worksheet>'],
            ];
            if (logo) {
              files.push(['xl/worksheets/_rels/sheet1.xml.rels', '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/drawing" Target="../drawings/drawing1.xml"/></Relationships>']);
              files.push(['xl/drawings/drawing1.xml', drawingXml]);
              files.push(['xl/drawings/_rels/drawing1.xml.rels', '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/image" Target="../media/logo.png"/></Relationships>']);
              files.push(['xl/media/logo.png', logo.bytes, true]);
            }
            var encoder = new TextEncoder();
            function crc32(bytes) {
              var crc = -1;
              for (var i = 0; i < bytes.length; i++) {
                crc ^= bytes[i];
                for (var bit = 0; bit < 8; bit++) crc = (crc >>> 1) ^ (crc & 1 ? 0xedb88320 : 0);
              }
              return (crc ^ -1) >>> 0;
            }
            function le(size, values) {
              var out = new Uint8Array(size), view = new DataView(out.buffer);
              values.forEach(function (v) { if (v.size === 2) view.setUint16(v.at, v.value, true); else view.setUint32(v.at, v.value, true); });
              return out;
            }
            function join(parts) {
              var total = parts.reduce(function (n, p) { return n + p.length; }, 0), out = new Uint8Array(total), at = 0;
              parts.forEach(function (p) { out.set(p, at); at += p.length; });
              return out;
            }
            var localParts = [], centralParts = [], localOffset = 0;
            files.forEach(function (file) {
              var name = encoder.encode(file[0]), data = file[2] ? file[1] : encoder.encode(file[1]), crc = crc32(data), time = 0, date = 33;
              var localHead = join([le(30, [{at:0,value:0x04034b50},{at:4,size:2,value:20},{at:6,size:2,value:0x0800},{at:8,size:2,value:0},{at:10,size:2,value:time},{at:12,size:2,value:date},{at:14,value:crc},{at:18,value:data.length},{at:22,value:data.length},{at:26,size:2,value:name.length},{at:28,size:2,value:0}]), name]);
              localParts.push(localHead, data);
              centralParts.push(join([le(46, [{at:0,value:0x02014b50},{at:4,size:2,value:20},{at:6,size:2,value:20},{at:8,size:2,value:0x0800},{at:10,size:2,value:0},{at:12,size:2,value:time},{at:14,size:2,value:date},{at:16,value:crc},{at:20,value:data.length},{at:24,value:data.length},{at:28,size:2,value:name.length},{at:30,size:2,value:0},{at:32,size:2,value:0},{at:34,size:2,value:0},{at:36,value:0},{at:42,value:localOffset}]), name]));
              localOffset += localHead.length + data.length;
            });
            var central = join(centralParts), archive = join(localParts);
            var end = le(22, [{at:0,value:0x06054b50},{at:4,size:2,value:0},{at:6,size:2,value:0},{at:8,size:2,value:files.length},{at:10,size:2,value:files.length},{at:12,value:central.length},{at:16,value:archive.length},{at:20,size:2,value:0}]);
            var blob = new Blob([archive, central, end], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
            var url = URL.createObjectURL(blob), link = el('a', { href: url, download: 'data-karyawan-' + isoHari() + '.xlsx' });
            document.body.appendChild(link); link.click(); link.remove(); setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
            toast('Ekspor XLSX berhasil (' + rows.length + ' karyawan).');
          } catch (e) { toast('Ekspor XLSX gagal: ' + pesanError(e), 'error'); }
        }
        function barisAksi(r) {
          var aksi = el('div', { class: 'baris-aksi direktori-actions' });
          function tombolAksi(label, kelas, ikonIsi, aksiKlik) {
          var b = btn('', 'kecil ' + kelas, aksiKlik);
          b.setAttribute('aria-label', label);
          b.title = label;
          b.appendChild(ikon(ikonIsi));
          b.appendChild(el('span', { class: 'direktori-action-label', text: label }));
          aksi.appendChild(b);
          }
          tombolAksi('Detail', 'aksi-detail', '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4M11 8v.01M11 11v4"/>', function () { bukaDetailDirektoriAman(r); });
          tombolAksi('Cetak', 'aksi-cetak', '<path d="M7 8V3h10v5M7 17H5a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-2"/><path d="M7 14h10v7H7zM17 11h.01"/>', function () { cetakProfil(r); });
          if (bisaEdit) {
          var bisaEditIni = r.sumber !== 'penugasan' && (semua || lihatDivisi || (S.karyawan && S.karyawan.id === r.id));
          if (bisaEditIni) tombolAksi('Edit', 'aksi-edit', '<path d="m15 5 4 4M4 20l4-.8L19 8a2.8 2.8 0 0 0-4-4L4 15z"/>', function () { editDirektori(r); });
          }
          return aksi;
        }
        function kunciFotoDirektori(r) {
          var identitas = idFotoKaryawan(r) || 'akun';
          return 'hrd_avatar_karyawan_' + String(identitas).replace(/[^a-zA-Z0-9_-]/g, '_');
        }
        function kartuNamaDirektori(r) {
          var kotakNama = el('div', { class: 'direktori-name-cell' });
          var avatar = el('span', { class: 'direktori-row-avatar', 'aria-hidden': 'true' });
          var src = fotoServerKaryawan(r);
          if (!src) {
          try { src = localStorage.getItem(kunciFotoDirektori(r)) || ''; } catch (e) {}
          }
          if (src) avatar.appendChild(el('img', { src: src, alt: '' }));
          else avatar.textContent = String(r.nama || 'K').trim().charAt(0).toUpperCase() || 'K';
          var teks = el('div', { class: 'direktori-name-text' }, [
          el('strong', { text: r.nama || 'Nama belum tersedia' }),
          el('span', { class: 'sub2', text: (r.divisi || 'Tanpa divisi') + (r.kategori ? ' · ' + r.kategori : '') })
          ]);
          kotakNama.appendChild(avatar);
          kotakNama.appendChild(teks);
          return kotakNama;
        }
                 function gambar() {
           var rows = dataTerlihat();
                       if (statusTabs) {
              var q = cari ? cari.value.trim().toLowerCase() : '';
              var cocokCari = daftar.filter(function (r) { return !q || ['nama', 'divisi', 'nip', 'status', 'kategori'].some(function (k) { return String(r[k] || '').toLowerCase().indexOf(q) >= 0; }); });
              ['aktif', 'nonaktif', 'eksternal'].forEach(function (status) {
                var jumlah = cocokCari.filter(function (r) { return statusKaryawanDirektori(r) === status; }).length;
                var tab = tombolStatus[status];
                var label = status === 'aktif' ? 'Karyawan Aktif' : (status === 'nonaktif' ? 'Karyawan Tidak Aktif' : 'Karyawan Eksternal');
                tab.textContent = label + ' (' + jumlah + ')';
                tab.classList.toggle('aktif', statusDirektori === status);
                tab.setAttribute('aria-selected', String(statusDirektori === status));
              });
            }
            count.textContent = 'Menampilkan ' + rows.length + ' dari ' + (semua ? daftar.filter(function (r) { return statusKaryawanDirektori(r) === statusDirektori; }).length : daftar.length) + ' orang' + (bisaEdit ? ' · perubahan perlu persetujuan admin' : '');
           kotak.innerHTML = ''; kotak.className = '';
                      if (!rows.length) { kotak.className = 'kosong'; kotak.textContent = daftar.length ? (semua && !cari.value.trim() ? 'Tidak ada data pada tab ' + (statusDirektori === 'aktif' ? 'Karyawan Aktif' : (statusDirektori === 'nonaktif' ? 'Karyawan Tidak Aktif' : 'Karyawan Eksternal')) + '.' : 'Tidak ada data yang cocok dengan pencarian.') : 'Tidak ada data yang dapat ditampilkan.'; return; }
          kotak.appendChild(tabel(['Nama karyawan', 'NIP', 'Status', 'Tindakan'], rows.map(function (r) {
          return [kartuNamaDirektori(r), r.nip, r.status, barisAksi(r)];
          })));
          Array.prototype.forEach.call(kotak.querySelectorAll('.tbl tbody tr'), function (tr, i) {
          tr.classList.add('karyawan-row');
          var selTindakan = tr.querySelector('td:last-child');
          if (selTindakan) {
            selTindakan.classList.add('direktori-action-cell');
            selTindakan.addEventListener('click', function (e) { e.stopPropagation(); });
            selTindakan.addEventListener('pointerenter', function () { tr.classList.add('action-hover'); });
            selTindakan.addEventListener('pointerleave', function () { tr.classList.remove('action-hover'); });
          }
          tr.addEventListener('click', function (e) {
            if (e.target.closest('.direktori-action-cell, button')) return;
            bukaDetailDirektoriAman(rows[i]);
          });
          });
        }
        async function muat() {
          var requestId = ++requestDirektori;
          loadingDirektori.className = 'info loading';
          loadingDirektori.textContent = 'Memuat direktori karyawan…';
          kotak.innerHTML = '';
          count.textContent = '';
          loadingDirektoriRun = mulaiLoading(loadingDirektori);
          try {
          var r = await api('karyawanDirektori');
          if (requestId !== requestDirektori) return;
                     daftar = Array.isArray(r.data) ? r.data.slice() : [];
           // Akun dengan cakupan sendiri tidak memiliki tab status; pastikan profil tenaga eksternal tetap terlihat.
           if (!semua) {
             try {
               var profilDirektori = await ambilProfil();
               var pDirektori = profilDirektori && profilDirektori.profil;
               if (pDirektori && pDirektori.kategori) {
                 var akun = S.karyawan || {};
                 var idSendiri = [akun.id, akun.idKaryawan, akun.noAbsen, akun.no_absen, akun.nip, pDirektori.id, pDirektori.noAbsen, pDirektori.nip]
                   .filter(function (v) { return v != null && String(v).trim(); }).map(function (v) { return String(v).trim().toLowerCase(); });
                 var sudahAda = daftar.some(function (k) {
                   var idBaris = [k.id, k.idKaryawan, k.noAbsen, k.no_absen, k.nip]
                     .filter(function (v) { return v != null && String(v).trim(); }).map(function (v) { return String(v).trim().toLowerCase(); });
                   return idSendiri.some(function (id) { return idBaris.indexOf(id) >= 0; })
                     || (!idSendiri.length && String(k.nama || '').trim().toLowerCase() === String(pDirektori.nama || '').trim().toLowerCase());
                 });
                 if (!sudahAda) daftar.unshift({
                   id: akun.id || pDirektori.id || pDirektori.noAbsen || pDirektori.nip,
                   nama: pDirektori.nama, nip: pDirektori.nip, noAbsen: pDirektori.noAbsen,
                   divisi: pDirektori.divisi, kategori: pDirektori.kategori, status: pDirektori.status,
                   jabatan: pDirektori.jabatan, sumber: 'penugasan'
                 });
               }
             } catch (e) {}
           }
           FOTO_DIREKTORI_SERVER = Object.create(null);
          var fotoPerId = r.fotoProfilById || r.fotoById || r.avatarById || r.fotoProfilData || {};
          if (fotoPerId && typeof fotoPerId === 'object' && !Array.isArray(fotoPerId)) {
            Object.keys(fotoPerId).forEach(function (id) {
            var foto = nilaiFotoKaryawan(fotoPerId[id]);
            if (foto) FOTO_DIREKTORI_SERVER[kunciIdFotoKaryawan(id)] = foto;
            });
          }
          daftar.forEach(function (karyawan) {
            var foto = nilaiFotoKaryawan(
            karyawan.fotoProfilData || karyawan.fotoProfil || karyawan.foto || karyawan.avatar
            );
            if (foto) daftarIdFotoKaryawan(karyawan).forEach(function (id) {
            FOTO_DIREKTORI_SERVER[kunciIdFotoKaryawan(id)] = foto;
            });
          });
          gambar();
          selesaikanLoading(loadingDirektori, true, loadingDirektoriRun);
          } catch (e) {
            if (requestId !== requestDirektori) return;
            if (pesanError(e) !== 'SESI_HABIS' && pesanError(e) !== 'PERMINTAAN_DIBATALKAN') {
              loadingDirektori.className = 'alert';
              loadingDirektori.textContent = pesanError(e);
            }
          }
        }
        if (cari) cari.addEventListener('input', gambar);
        muat();
        }

        function editDirektori(r) {
        var f = {
          nama: el('input', { type: 'text', value: r.nama || '' }),
          nip: el('input', { type: 'text', value: r.nip || '' }),
          noAbsen: el('input', { type: 'text', value: r.noAbsen || '' }),
          jk: el('select'),
          divisi: el('input', { type: 'text', value: r.divisi || '' }),
          jabatan: el('input', { type: 'text', value: r.jabatan || '' }),
          status: el('input', { type: 'text', value: r.status || '' }),
          tglMasuk: el('input', { type: 'date', value: r.tglMasuk || '' }),
          keterangan: el('textarea', { rows: '3', value: r.keterangan || '' })
        };
        ['', 'L', 'P'].forEach(function (v) { f.jk.appendChild(el('option', { value: v, text: v || 'Belum diisi' })); });
        f.jk.value = r.jk || '';
        var err = el('div', { class: 'alert hidden', role: 'alert' });
        var info = el('div', { class: 'info', text: 'Perubahan akan diajukan ke admin. Data tidak langsung berubah sampai disetujui.' });
        bukaModal('Ajukan Perubahan Data Karyawan', [
          el('div', { class: 'pf-top' }, [
          el('div', { class: 'avatar', text: String(r.nama || 'K').trim().charAt(0).toUpperCase() }),
          el('div', null, [el('h4', { text: r.nama || 'Karyawan' }), el('span', { class: 'chip', text: r.divisi || 'Tanpa divisi' })])
          ]),
          info,
          el('div', { class: 'grid2' }, [fieldEl('Nama lengkap', f.nama), fieldEl('NIP', f.nip)]),
          el('div', { class: 'grid2' }, [fieldEl('No. absen', f.noAbsen), fieldEl('Jenis kelamin', f.jk)]),
          el('div', { class: 'grid2' }, [fieldEl('Divisi', f.divisi), fieldEl('Jabatan', f.jabatan)]),
          el('div', { class: 'grid2' }, [fieldEl('Status kerja', f.status), fieldEl('Tanggal masuk', f.tglMasuk)]),
          fieldEl('Keterangan', f.keterangan),
          err
        ], [
          { teks: 'Batal', klik: function (t) { t(); } },
          { teks: 'Ajukan', kelas: 'primary', klik: async function (t, b) {
          b.disabled = true; b.textContent = 'Mengirim...';
          try {
            var data = {
            nama: f.nama.value, nip: f.nip.value, noAbsen: f.noAbsen.value,
            jk: f.jk.value, divisi: f.divisi.value, jabatan: f.jabatan.value,
            status: f.status.value, tglMasuk: f.tglMasuk.value, keterangan: f.keterangan.value
            };
            var res = await api('karyawanDirektoriEdit', { id: r.id, data: data });
            toast('Pengajuan terkirim: ' + res.idPengajuan + '. Menunggu persetujuan admin.');
            t();
          } catch (e) { err.textContent = pesanError(e); err.classList.remove('hidden'); }
          finally { b.disabled = false; b.textContent = 'Ajukan'; }
          } }
        ]).box.classList.add('lebar');
        }

        function bukaZoomFotoDirektori(src, nama) {
        if (!src) { toast('Foto profil karyawan belum tersedia.'); return; }
        var overlay = el('div', { class: 'foto-profil-zoom-overlay', role: 'dialog', 'aria-modal': 'true', 'aria-label': 'Foto profil ' + nama });
        var dialog = el('div', { class: 'foto-profil-zoom-dialog' });
        var img = el('img', { class: 'foto-profil-zoom-img', src: src, alt: 'Foto profil ' + nama });
        var caption = el('div', { class: 'foto-profil-zoom-caption', text: nama });
        var close = el('button', { type: 'button', class: 'foto-profil-zoom-close', 'aria-label': 'Tutup foto', title: 'Tutup', text: '×' });
        function tutup() {
          if (overlay.parentNode) overlay.parentNode.removeChild(overlay);
          document.removeEventListener('keydown', tombolEsc);
        }
        function tombolEsc(e) { if (e.key === 'Escape') tutup(); }
        close.addEventListener('click', tutup);
        overlay.addEventListener('click', function (e) { if (e.target === overlay) tutup(); });
        dialog.addEventListener('click', function (e) { e.stopPropagation(); });
        dialog.appendChild(close); dialog.appendChild(img); dialog.appendChild(caption); overlay.appendChild(dialog);
        document.body.appendChild(overlay);
        document.addEventListener('keydown', tombolEsc);
        close.focus();
        }

        // Empat field terbatas hanya terlihat jika akun memiliki hak edit menu Data Karyawan
        // dan karyawan yang dibuka masih berstatus aktif.
        function bolehLihatFieldTerbatasDirektori(r) {
        return !!r && r.sumber !== 'penugasan' && bolehEdit('karyawan') && !karyawanNonaktifPabrik(r);
        }
        function detailDirektori(r) {
        var tampilkanFieldTerbatas = bolehLihatFieldTerbatasDirektori(r);
        var nama = String(r.nama || 'Nama belum tersedia');
        var inisial = nama.trim().split(/\s+/).filter(Boolean).slice(0, 2).map(function (x) { return x.charAt(0); }).join('').toUpperCase();
        var sumberFoto = fotoServerKaryawan(r);
        var identitasFoto = idFotoKaryawan(r) || 'akun';
        var kunciFoto = 'hrd_avatar_karyawan_' + String(identitasFoto).replace(/[^a-zA-Z0-9_-]/g, '_');
        var fotoLokal = '';
        try { fotoLokal = localStorage.getItem(kunciFoto) || ''; } catch (e) {}
        var foto = sumberFoto || fotoLokal;
        var avatar = el('div', { class: 'avatar foto-direktori-klik', tabindex: '0', role: 'button', 'aria-label': 'Perbesar foto profil ' + nama, title: 'Klik untuk memperbesar foto', style: 'width:76px;height:76px;overflow:hidden;padding:0' });
        function tampilFoto(src) {
          avatar.innerHTML = '';
          if (src) avatar.appendChild(el('img', { src: src, alt: 'Foto profil ' + nama, style: 'width:100%;height:100%;object-fit:cover;border-radius:inherit' }));
          else avatar.textContent = inisial || 'K';
          avatar.setAttribute('aria-label', src ? 'Perbesar foto profil ' + nama : 'Foto profil ' + nama + ' belum tersedia');
          avatar.title = src ? 'Klik untuk memperbesar foto' : 'Foto profil belum tersedia';
        }
        tampilFoto(foto);
        avatar.addEventListener('click', function () { bukaZoomFotoDirektori(foto, nama); });
        avatar.addEventListener('keydown', function (e) {
          if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); bukaZoomFotoDirektori(foto, nama); }
        });
        var dl = el('dl', { class: 'pf' });
        var fieldsDetail = [['NIP / ID', r.nip], ['Divisi', r.divisi], ['Jabatan', r.jabatan],
          ['Jenis kelamin', r.jk === 'L' ? 'Laki-laki' : (r.jk === 'P' ? 'Perempuan' : r.jk)], ['Status kerja', r.status],
          ['Status di pabrik', karyawanNonaktifPabrik(r) ? 'Nonaktif' : 'Aktif'], ['Tanggal masuk', r.tglMasuk ? dmy(r.tglMasuk) : ''],
          ['Lama kerja', lamaKerja(r.tglMasuk, karyawanNonaktifPabrik(r) ? r.tglNonaktif : '')], ['Keterangan', r.keterangan]];
        if (r.sumber === 'penugasan') {
          fieldsDetail = fieldsDetail.filter(function (f) { return f[0] !== 'Tanggal masuk' && f[0] !== 'Lama kerja'; });
          fieldsDetail.splice(0, 0, ['Kategori tenaga', r.kategori]);
          fieldsDetail.splice(6, 0,
          ['Tanggal mulai penugasan', r.tglMulai ? dmy(r.tglMulai) : ''],
          ['Tanggal selesai penugasan', r.tglSelesai ? dmy(r.tglSelesai) : '']);
        }
        if (tampilkanFieldTerbatas) {
          fieldsDetail.splice(1, 0, ['Nomor absen', r.noAbsen]);
          fieldsDetail.splice(fieldsDetail.length - 1, 0,
          ['Tanggal nonaktif', r.tglNonaktif ? dmy(r.tglNonaktif) : ''],
          ['Alasan nonaktif', r.alasan], ['Tujuan', r.tujuan]);
        }
        var judulDisembunyikan = ['Tanggal nonaktif', 'Alasan nonaktif', 'Tujuan'];
        fieldsDetail = fieldsDetail.filter(function (f) { return judulDisembunyikan.indexOf(f[0]) < 0; });
        fieldsDetail.forEach(function (f) { dl.appendChild(el('div', null, [el('dt', { text: f[0] }), el('dd', { text: String(f[1] || '') })])); });
        bukaModal('Detail Karyawan', [
          el('div', { class: 'pf-top' }, [avatar, el('div', { class: 'pf-identity-name' }, [el('h4', { text: nama }), el('span', { class: 'chip', text: r.divisi || 'Tanpa divisi' })])]),
          el('p', { class: 'sub2', text: 'Data pribadi sensitif (NIK, tanggal lahir, nomor HP) tidak ditampilkan.' }), dl
        ], [{ teks: 'Tutup', kelas: 'primary', klik: function (t) { t(); } }]).box.classList.add('lebar');
        }
        function bukaDetailDirektoriAman(r) {
        try {
          detailDirektori(r);
        } catch (e) {
          var data = r || {};
          var fields = [
          ['Nama lengkap', data.nama], ['NIP / ID', data.nip],
          ['Divisi', data.divisi], ['Jabatan', data.jabatan], ['Status kerja', data.status],
          ['Tanggal masuk', data.tglMasuk ? dmy(data.tglMasuk) : ''], ['Keterangan', data.keterangan]
          ];
          if (bolehLihatFieldTerbatasDirektori(data)) fields.splice(2, 0, ['Nomor absen', data.noAbsen]);
          var daftar = el('dl', { class: 'pf' });
          fields.forEach(function (f) {
          daftar.appendChild(el('div', null, [el('dt', { text: f[0] }), el('dd', { text: String(f[1] || '?') })]));
          });
          bukaModal('Detail Karyawan', [daftar], [
          { teks: 'Tutup', kelas: 'primary', klik: function (t) { t(); } }
          ]).box.classList.add('lebar');
          toast('Detail dibuka dengan tampilan ringkas karena sebagian data tidak dapat dimuat.');
        }
        }
        function cetakProfil(r) {
        var w = window.open('', '_blank', 'width=900,height=900');
        if (!w) { toast('Izinkan pop-up untuk mencetak profil karyawan.'); return; }
        var tampilkanFieldTerbatas = bolehLihatFieldTerbatasDirektori(r);
        var fields = [['NIP / ID', r.nip], ['Divisi', r.divisi], ['Jabatan', r.jabatan],
          ['Jenis kelamin', r.jk === 'L' ? 'Laki-laki' : (r.jk === 'P' ? 'Perempuan' : r.jk)], ['Status kerja', r.status],
          ['Status di pabrik', karyawanNonaktifPabrik(r) ? 'Nonaktif' : 'Aktif'], ['Tanggal masuk', r.tglMasuk ? dmy(r.tglMasuk) : ''],
          ['Lama kerja', lamaKerja(r.tglMasuk, karyawanNonaktifPabrik(r) ? r.tglNonaktif : '')], ['Keterangan', r.keterangan]];
        if (r.sumber === 'penugasan') {
          fields = fields.filter(function (f) { return f[0] !== 'Tanggal masuk' && f[0] !== 'Lama kerja'; });
          fields.splice(1, 0, ['Kategori tenaga', r.kategori]);
          fields.splice(7, 0,
          ['Tanggal mulai penugasan', r.tglMulai ? dmy(r.tglMulai) : ''],
          ['Tanggal selesai penugasan', r.tglSelesai ? dmy(r.tglSelesai) : '']);
        }
        if (tampilkanFieldTerbatas) {
          fields.splice(1, 0, ['Nomor absen', r.noAbsen]);
          fields.splice(fields.length - 1, 0,
          ['Tanggal nonaktif', r.tglNonaktif ? dmy(r.tglNonaktif) : ''],
          ['Alasan nonaktif', r.alasan], ['Tujuan', r.tujuan]);
        }
        var nama = String(r.nama || 'Nama belum tersedia');
        var foto = fotoServerKaryawan(r);
        if (!foto) {
          var idFoto = idFotoKaryawan(r) || 'akun';
          try { foto = localStorage.getItem('hrd_avatar_karyawan_' + String(idFoto).replace(/[^a-zA-Z0-9_-]/g, '_')) || ''; } catch (e) {}
        }
        var logo = new URL('favicon.svg', window.location.href).href;
        var fotoMarkup = foto
          ? '<img class="portrait" src="' + esc(foto) + '" alt="Foto ' + esc(nama) + '">'
          : '<div class="portrait portrait-empty">' + esc(nama.trim().split(/\\s+/).filter(Boolean).slice(0, 2).map(function (x) { return x.charAt(0); }).join('').toUpperCase() || 'K') + '</div>';
        var trs = fields.map(function (f) {
          var nilai = f[1] == null || String(f[1]).trim() === '' ? '—' : String(f[1]);
          return '<tr><th>' + esc(f[0]) + '</th><td>' + esc(nilai) + '</td></tr>';
        }).join('');
        w.document.open();
        w.document.write('<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Profil — ' + esc(nama) + '</title><style>' +
          '@page{size:A4;margin:16mm}*{box-sizing:border-box}body{margin:0;background:#eef3f6;color:#17212b;-webkit-print-color-adjust:exact;print-color-adjust:exact}.sheet{max-width:900px;margin:24px auto;padding:30px;background:#fff;border:1px solid #d8e1e8;border-radius:16px;box-shadow:0 8px 28px #17212b18}.masthead{display:flex;align-items:center;gap:12px;padding-bottom:18px;border-bottom:2px solid #dce7ed}.logo{width:48px;height:40px;object-fit:contain}.brand{--unused-text-scale:14px;font-weight:800;letter-spacing:.07em;text-transform:uppercase}.brand small{display:block;margin-top:2px;color:#637789;--unused-text-scale:9px;font-weight:600;letter-spacing:.14em}.eyebrow{margin:24px 0 5px;color:#53768c;--unused-text-scale:10px;font-weight:800;letter-spacing:.14em;text-transform:uppercase}.hero{display:grid;grid-template-columns:142px minmax(0,1fr);gap:24px;align-items:center;margin:14px 0 24px;padding:22px;border-radius:14px;background:#edf6fa}.portrait{display:block;width:142px;height:164px;object-fit:cover;object-position:center;border:1px solid #d1dde4;border-radius:12px;background:#fff}.portrait-empty{display:grid;place-items:center;color:#53768c;--unused-text-scale:40px;font-weight:800}.hero h1{margin:0 0 8px;--unused-text-scale:27px;line-height:1.15;overflow-wrap:anywhere}.hero p{margin:4px 0;color:#536778}.badge{display:inline-block;margin-top:10px;padding:5px 10px;border:1px solid #bdd6e2;border-radius:999px;background:#fff;color:#315d73;--unused-text-scale:10px;font-weight:800;letter-spacing:.04em;text-transform:uppercase}.section-title{margin:0 0 10px;--unused-text-scale:13px;font-weight:800;letter-spacing:.08em;text-transform:uppercase}table{width:100%;border-collapse:collapse}th,td{padding:10px 12px;border-bottom:1px solid #e1e8ed;text-align:left;vertical-align:top}th{width:31%;color:#536778;--unused-text-scale:11px;font-weight:700}td{font-weight:600;overflow-wrap:anywhere}tr:last-child th,tr:last-child td{border-bottom:0}.footer{display:flex;justify-content:space-between;gap:10px;margin-top:28px;padding-top:12px;border-top:1px solid #dce5ea;color:#71818c;--unused-text-scale:9px}.footer span:last-child{text-align:right}@media(max-width:600px){.sheet{margin:0;padding:18px;border:0;border-radius:0}.hero{grid-template-columns:96px minmax(0,1fr);gap:14px;padding:14px}.portrait{width:96px;height:118px}.hero h1{--unused-text-scale:21px}th,td{padding:8px 7px}th{width:38%}}@media print{body{background:#fff}.sheet{max-width:none;margin:0;padding:0;border:0;border-radius:0;box-shadow:none}.hero{break-inside:avoid}.masthead{break-after:avoid}.footer{position:fixed;right:0;bottom:0;left:0}}' +
          '</style></head><body><main class="sheet"><header class="masthead"><img class="logo" src="' + esc(logo) + '" alt="Logo PT Raja Palma"><div class="brand">PT Raja Palma<small>Employee portfolio</small></div></header><p class="eyebrow">Profil karyawan</p><section class="hero">' + fotoMarkup + '<div><h1>' + esc(nama) + '</h1><p>' + esc(r.jabatan || 'Jabatan belum diisi') + '</p><p>' + esc(r.divisi || 'Divisi belum diisi') + '</p><span class="badge">' + esc(r.status || 'Status belum diisi') + '</span></div></section><h2 class="section-title">Informasi karyawan</h2><table>' + trs + '</table><footer class="footer"><span>Dokumen profil karyawan · PT Raja Palma</span><span>Dicetak ' + esc(new Date().toLocaleString('id-ID')) + '</span></footer></main></body></html>');
        w.document.close();
        function cetakSetelahGambar() {
          try { w.focus(); w.print(); } catch (e) {}
        }
        var gambarCetak = Array.prototype.slice.call(w.document.images);
        if (!gambarCetak.length || gambarCetak.every(function (img) { return img.complete; })) setTimeout(cetakSetelahGambar, 300);
        else {
          var sisa = gambarCetak.length;
          function gambarSelesai() { sisa--; if (sisa <= 0) cetakSetelahGambar(); }
          gambarCetak.forEach(function (img) {
            img.addEventListener('load', gambarSelesai, { once: true });
            img.addEventListener('error', gambarSelesai, { once: true });
          });
          setTimeout(cetakSetelahGambar, 2500);
        }
        }

                 var absTabK = 'cek';
         var absHomeK = true;
         var absTanggalTujuan = '';
         function renderAbsensiKaryawan() {
         var hak = hakDari('absensi');
                  if (absTanggalTujuan) { absHomeK = false; absTabK = 'cek'; }
         if (!hak.tambah && absTabK === 'dinas') absTabK = 'cek';
         if (absHomeK) {
           var isiHome = halaman('Absensi', 'Pilih fitur absensi yang ingin dibuka.');
           var pilihan = el('div', { class: 'abs-home-grid' });
           if (hak.tambah) pilihan.appendChild(kartuPilihanAbsensi('Input Absensi', 'Catat kehadiran dinas luar dengan foto bukti.', 'input', IKON.kamera, function () { absTabK = 'dinas'; absHomeK = false; renderAbsensiKaryawan(); }));
           pilihan.appendChild(kartuPilihanAbsensi('Cek Absensi', 'Lihat riwayat kehadiran dan lembur milik Anda.', 'cek', IKON.absensi, function () { absTabK = 'cek'; absHomeK = false; renderAbsensiKaryawan(); }));
           pilihan.appendChild(kartuPilihanAbsensi('Kalender Libur', 'Lihat libur nasional, cuti bersama, dan Off produksi.', 'kalender-libur', IKON['kalender-libur'], function () { absTabK = 'libur'; absHomeK = false; renderAbsensiKaryawan(); }));
           isiHome.appendChild(pilihan);
           return;
         }
                   var keteranganAbsensi = absTabK === 'dinas'
            ? 'Catat kehadiran saat menjalankan tugas dinas luar dengan bukti foto.'
            : (absTabK === 'libur'
              ? 'Periksa libur nasional, cuti bersama, dan jadwal Off produksi.'
              : 'Lihat riwayat kehadiran dan lembur pribadi Anda.');
          var isi = halaman('Absensi', keteranganAbsensi);
          var tabs = el('div', { class: 'tabs absensi-subtabs', role: 'tablist', 'aria-label': 'Fitur Absensi' });
         (hak.tambah ? [['dinas', 'Input Absensi']] : []).concat([['cek', 'Cek Absensi'], ['libur', 'Kalender Libur']]).forEach(function (t) {
           var tab = btn(t[1], absTabK === t[0] ? 'primary' : '', function () { absTabK = t[0]; renderAbsensiKaryawan(); });
           tab.setAttribute('role', 'tab'); tab.setAttribute('aria-selected', String(absTabK === t[0]));
           tabs.appendChild(tab);
         });
                   gabungTabDenganBanner(isi, tabs);
          if (absTabK === 'libur') renderKalenderLibur(isi);
         else if (absTabK === 'dinas') absDinasKaryawan(isi);
         else {
        var tunggu = el('div', { class: 'info loading', text: 'Memuat kalender kerja' });
        isi.appendChild(tunggu);
                 muatLiburProduksi(true).then(function () {
         if (!tunggu.isConnected) return;          // pengguna sudah pindah halaman
         absCekKaryawan(isi);
         selesaikanLoading(tunggu, true);
         }).catch(function (e) {
         if (!tunggu.isConnected) return;
         tunggu.className = 'alert';
         tunggu.textContent = pesanError(e) + ' ';
         tunggu.appendChild(btn('Coba lagi', 'kecil', function () {
           tunggu.className = 'info loading';
           tunggu.textContent = 'Memuat kalender kerja';
           mulaiLoading(tunggu);
           muatLiburProduksi(true).then(function () {
           if (!tunggu.isConnected) return;
           absCekKaryawan(isi);
           selesaikanLoading(tunggu, true);
           }).catch(function (gagal) {
           tunggu.className = 'alert';
           tunggu.textContent = pesanError(gagal);
           });
         }));
         });
      }
        }
        // Libur nasional & cuti bersama 2026 (SKB 3 Menteri). Tambah/ubah tanggal di sini bila ada perubahan atau tahun baru.
        var LIBUR_NASIONAL = {'2026-01-01':'Tahun Baru Masehi','2026-01-16':'Isra Mikraj','2026-02-17':'Tahun Baru Imlek','2026-03-19':'Hari Suci Nyepi','2026-03-21':'Idul Fitri 1447 H','2026-03-22':'Idul Fitri 1447 H','2026-04-03':'Wafat Yesus Kristus','2026-04-05':'Paskah','2026-05-01':'Hari Buruh','2026-05-14':'Kenaikan Yesus Kristus','2026-05-27':'Idul Adha','2026-05-31':'Hari Raya Waisak','2026-06-01':'Hari Lahir Pancasila','2026-06-16':'Tahun Baru Islam 1448 H','2026-08-17':'Hari Kemerdekaan RI','2026-08-25':'Maulid Nabi','2026-12-25':'Hari Raya Natal'};
                 var CUTI_BERSAMA = {'2026-02-16':'Cuti Bersama Imlek','2026-03-18':'Cuti Bersama Nyepi','2026-03-20':'Cuti Bersama Idul Fitri','2026-03-23':'Cuti Bersama Idul Fitri','2026-03-24':'Cuti Bersama Idul Fitri','2026-05-15':'Cuti Bersama Kenaikan Yesus Kristus','2026-05-28':'Cuti Bersama Idul Adha','2026-12-24':'Cuti Bersama Natal'};
                   function renderKalenderLibur(isi) {
          if (!isi) isi = halaman('Absensi', 'Periksa riwayat kehadiran, input dinas luar, dan kalender libur.');
                      isi.appendChild(el('h3', { class: 'sec kalender-libur-heading', text: 'Kalender Libur' }));
           isi.appendChild(el('p', { class: 'sub kalender-libur-description', text: 'Jadwal libur nasional dan Off produksi. Pilih tanggal untuk melihat absensi pada hari tersebut.' }));
         var tabs = el('div', { class: 'tabs kalender-libur-tabs', role: 'tablist', 'aria-label': 'Kelompok tanggal libur' });
         var daftar = el('div', { class: 'kalender-libur-list', role: 'list' });
         var loading = el('div', { class: 'info loading', text: 'Memuat jadwal libur…' });
         var aktif = 'akan-datang', acara = [];
         var hariIni = isoHari(new Date());
         isi.appendChild(tabs); isi.appendChild(daftar); isi.appendChild(loading);
         function labelTanggal(iso) {
           var bagian = iso.split('-');
           var t = new Date(Number(bagian[0]), Number(bagian[1]) - 1, Number(bagian[2]));
           return new Intl.DateTimeFormat('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(t);
         }
         function kumpulkan() {
           var peta = Object.create(null);
           function tambah(tgl, jenis, nama, detail) {
             if (!tgl) return;
             (peta[tgl] = peta[tgl] || []).push({ jenis: jenis, nama: nama, detail: detail || '' });
           }
                       Object.keys(LIBUR_NASIONAL).forEach(function (tgl) { tambah(tgl, 'nasional', LIBUR_NASIONAL[tgl], 'Libur nasional'); });
            (OFF_STATE.aturan || []).forEach(function (o) {
             if (!o || String(o.jenis || '').toLowerCase() === 'libur') return;
             var tgl = tanggalSaja(o.tanggal);
             var cakupan = o.cakupan === 'pegawai' ? ((o.noAbsen || []).length + ' karyawan') : ((o.divisi || []).map(function (d) { return d === '*' ? 'Semua divisi' : d; }).join(', ') || 'Divisi terkait');
             tambah(tgl, 'produksi', o.alasan || 'Off produksi', cakupan);
           });
           acara = Object.keys(peta).sort().map(function (tgl) { return { tanggal: tgl, item: peta[tgl] }; });
         }
         function gambar() {
           tabs.innerHTML = '';
           var datang = acara.filter(function (x) { return x.tanggal >= hariIni; });
           var lewat = acara.filter(function (x) { return x.tanggal < hariIni; });
           [['akan-datang', 'Akan Datang', datang.length], ['sudah-lewat', 'Sudah Lewat', lewat.length]].forEach(function (t) {
             var b = btn(t[1] + ' (' + t[2] + ')', aktif === t[0] ? 'primary' : '');
             b.setAttribute('role', 'tab'); b.setAttribute('aria-selected', String(aktif === t[0]));
             b.addEventListener('click', function () { aktif = t[0]; gambar(); });
             tabs.appendChild(b);
           });
           var pilihan = aktif === 'akan-datang' ? datang : lewat;
           daftar.innerHTML = '';
           if (!pilihan.length) {
             daftar.appendChild(el('div', { class: 'info kalender-libur-empty', text: aktif === 'akan-datang' ? 'Belum ada jadwal libur mendatang.' : 'Belum ada jadwal libur yang terlewat.' }));
             return;
           }
           pilihan.forEach(function (ac) {
             var kartu = el('article', { class: 'kalender-libur-card', role: 'listitem' });
             var tanggal = el('button', { type: 'button', class: 'kalender-libur-tanggal', title: 'Buka absensi tanggal ' + labelTanggal(ac.tanggal) });
             tanggal.appendChild(el('strong', { text: ac.tanggal.slice(8, 10) }));
             tanggal.addEventListener('click', function () {
                               absTanggalTujuan = ac.tanggal;
                absHomeK = false; absTabK = 'cek';
                pilih('absensi');
             });
             var rincian = el('div', { class: 'kalender-libur-copy' }, [el('strong', { class: 'kalender-libur-hari', text: labelTanggal(ac.tanggal) })]);
             ac.item.forEach(function (it) {
               rincian.appendChild(el('div', { class: 'kalender-libur-item ' + it.jenis }, [
                 el('span', { class: 'kalender-libur-badge', text: it.jenis === 'produksi' ? 'Off Produksi' : it.detail }),
                 el('span', { class: 'kalender-libur-nama', text: it.nama + (it.detail && it.jenis === 'produksi' ? ' · ' + it.detail : '') })
               ]));
             });
             kartu.appendChild(tanggal); kartu.appendChild(rincian);
             daftar.appendChild(kartu);
           });
         }
                   muatLiburProduksi(false).then(function () {
            if (!loading.isConnected) return;
            kumpulkan(); gambar();
            selesaikanLoading(loading, true);
         }).catch(function (e) {
           if (!loading.isConnected) return;
           loading.className = 'alert'; loading.textContent = pesanError(e);
         });
         }
         function absCekKaryawan(isi) {
             var hak = hakDari('absensi'), lintas = hak.cakupan === 'semua' || hak.cakupan === 'divisi';
       var targetDate = absTanggalTujuan;
       absTanggalTujuan = '';
       var now = new Date(), tanggalAwalKalender = targetDate ? new Date(targetDate + 'T00:00:00') : now;
       var bulan = new Date(tanggalAwalKalender.getFullYear(), tanggalAwalKalender.getMonth(), 1);
       var pilihAwal = targetDate;
       var data = [], dipilih = '', akhirDipilih = '', cache = {}, cacheBulanPenuh = {}, reqId = 0;
      var muatAwal = true, rentangAwal = null;
        var idxAktif = {}, kalenderKunciRender = '', kalenderDataRender = null;
      var dataIndexSource = null, dataIndexCache = null;
      var daftarCacheData = null, daftarCacheRosterVer = -1, daftarCacheOffVer = -1, daftarCacheLintas = null, daftarCache = null;
      var virtualCacheKey = '', virtualCache = null;
      var lemburIdx = null, lemburMuat = false, bisaLihatLembur = !!hakDari('lembur').lihat;
      var filterKat = '';                       // filter status dari kotak statistik
      var pilihOtomatis = false;                // hari ini terpilih otomatis (bukan klik pengguna)
      var rentangData = null;                   // rentang tanggal yang benar-benar sudah dimuat
             var rosterData = [], rosterVer = 0, rosterMuat = false, rosterPromise = null;
      var JAM_ALPA_HARI_INI = 18;               // hari ini baru dihitung Alpha setelah jam ini
      var BUAT_BARIS_OFF = true;                // true: hari OFF tanpa catatan ditampilkan sebagai baris "OFF"
      var KATEGORI = ['hadir', 'izin', 'dinas', 'alpa', 'anomali', 'off'];
      var LBL = { hadir: 'Hadir', izin: 'Sakit / Izin / Cuti', dinas: 'Dinas luar', alpa: 'Alpha', anomali: 'Belum lengkap', off: 'OFF Produksi' };
      var BLN = ['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember'];

             var cari = el('input', { type: 'search', placeholder: 'Cari nama atau nomor absen…', 'aria-label': 'Filter nama atau nomor absen' });
       var pilihDivisi = el('select', { 'aria-label': 'Filter divisi' });
       pilihDivisi.appendChild(el('option', { value: '', text: 'Semua divisi' }));
       var bar = el('div', { class: 'abs-kal-toolbar hidden' }, [
         el('label', { class: 'abs-kal-filter-field' }, [el('span', { text: 'Nama karyawan' }), cari]),
         el('label', { class: 'abs-kal-filter-field' }, [el('span', { text: 'Divisi' }), pilihDivisi])
       ]);
       var cariTimer = null;

      var judul = el('strong', { class: 'abs-kal-month' });
      var grid = el('div', { class: 'abs-kal-grid', role: 'grid', 'aria-label': 'Kalender absensi bulanan' });
      var detail = el('section', { class: 'abs-kal-detail hidden' });
      var stat = el('div', { class: 'abs-kal-stats' });
             var loading = el('div', { class: 'info loading', text: 'Memuat data absensi…' });
       var prev = btn('‹', 'abs-kal-nav', function () { geser(-1); });

      var next = btn('›', 'abs-kal-nav', function () { geser(1); });
      prev.setAttribute('aria-label', 'Bulan sebelumnya'); next.setAttribute('aria-label', 'Bulan berikutnya');
      var kini = btn('Bulan ini', 'kecil', function () { bulan = new Date(now.getFullYear(), now.getMonth(), 1); muat(); });
      var head = el('div', { class: 'abs-kal-head' }, [prev, el('div', { class: 'abs-kal-title' }, [judul, kini]), next]);
      var minggu = el('div', { class: 'abs-kal-week' });
      ['Min','Sen','Sel','Rab','Kam','Jum','Sab'].forEach(function (h) { minggu.appendChild(el('span', { text: h })); });
      var infoCakupan = 'Data absensi sesuai hak akses akun Anda. Hari Off produksi dan maintenance ditandai OFF (bukan Alpha).';
      var info = el('p', { class: 'sub2 abs-kal-info', text: infoCakupan });
      var peringatan = el('div', { class: 'alert hidden', role: 'alert' });
        var legenda = el('div', { class: 'abs-mk-legend' }, [['hadir', 'Hadir'], ['izin', 'Sakit / Izin / Cuti'], ['dinas', 'Dinas luar'], ['alpa', 'Alpha'], ['anomali', 'Belum lengkap'], ['off', 'OFF Produksi'], ['nasional', 'Libur nasional'], ['bersama', 'Cuti bersama']].map(function (a) {
        return el('span', null, [el('i', { class: a[0] }), el('span', { text: a[1] })]);
      }));
      var panelKalender = el('div', { class: 'abs-mk-panel abs-mk-cal' }, [head, legenda, minggu, grid, info]);
      var judulRingkasan = el('div', { class: 'abs-mk-summary-title' });
      var ringkasan = el('div', { class: 'abs-mk-panel abs-mk-summary' }, [judulRingkasan, stat]);
      var wadah = el('div', { class: 'abs-kal-wrap abs-mk' }, [peringatan, panelKalender, detail, ringkasan, bar]);
      isi.appendChild(wadah); isi.appendChild(loading);

      /* ---------- util ---------- */
      function ym(d) { return d.getFullYear() + '-' + p2(d.getMonth() + 1); }
      function geser(n) { bulan = new Date(bulan.getFullYear(), bulan.getMonth() + n, 1); muat(); }
             function aturBar() { bar.classList.toggle('hidden', !lintas || !(dipilih || filterKat || pilihDivisi.value)); }
       function perbaruiPilihanDivisi() {
         var dipilihSebelumnya = pilihDivisi.value, daftar = {}, pilihan = [];
         rosterData.concat(data).forEach(function (x) {
           var namaDivisi = String(x.divisi || divisiOrang(x.noAbsen) || '').trim();
           var kunci = namaDivisi.toLowerCase();
           if (namaDivisi && !daftar[kunci]) { daftar[kunci] = namaDivisi; pilihan.push(namaDivisi); }
         });
         pilihan.sort(function (a, b) { return a.localeCompare(b, 'id', { sensitivity: 'base' }); });
         pilihDivisi.innerHTML = '';
         pilihDivisi.appendChild(el('option', { value: '', text: 'Semua divisi' }));
         pilihan.forEach(function (namaDivisi) { pilihDivisi.appendChild(el('option', { value: namaDivisi, text: namaDivisi })); });
         pilihDivisi.value = pilihan.some(function (namaDivisi) { return namaDivisi.toLowerCase() === dipilihSebelumnya.toLowerCase(); }) ? dipilihSebelumnya : '';
       }
       function tglISO(v) {

        var t = String(v || '').trim();
        if (/^\d{4}-\d{2}-\d{2}/.test(t)) return t.slice(0, 10);
        var m = t.match(/^(\d{1,2})[\/-](\d{1,2})[\/-](\d{4})$/);
        return m ? m[3] + '-' + p2(m[2]) + '-' + p2(m[1]) : t.slice(0, 10);
      }
      function tglTeks(iso) { var a = iso.split('-'); return Number(a[2]) + ' ' + (BLN[Number(a[1]) - 1] || a[1]) + ' ' + a[0]; }
      function ketLibur(t) { return LIBUR_NASIONAL[t] || CUTI_BERSAMA[t] || ''; }
      function adaAturanOff(t) { return (OFF_STATE.aturan || []).some(function (o) { return o && o.tanggal === t && o.jenis !== 'libur'; }); }
      function ketHari(t) { return [ketLibur(t)].concat(ringkasOffProduksi(t)).filter(Boolean).join(' · '); }
      function batasDipilih() { return !dipilih ? null : (dipilih <= akhirDipilih ? [dipilih, akhirDipilih] : [akhirDipilih, dipilih]); }
      function dalamRentang(t, batas) { return !!batas && t >= batas[0] && t <= batas[1]; }
      function kunciLembur(v) { return String(v == null ? '' : v).trim().toLowerCase(); }
      function divisiOrang(noAbsen) { return OFF_STATE.divisiByNo[kunciNoAbsen(noAbsen)] || ''; }
      function karDari(x) {
        var div = x.divisi || divisiOrang(x.noAbsen);
        if (!div && !lintas && S.karyawan) div = S.karyawan.divisi || '';
        return { noAbsen: x.noAbsen, divisi: div };
      }

      /* ---------- kategori status ---------- */
      function labelDetailAbsensi(x, kat) {
        var keterangan = String(x.keterangan || '').trim().toLowerCase();
        var status = String(x.status || '').trim().toLowerCase();
        var sumber = keterangan || status;
        if (/\bcuti\b/.test(sumber)) return 'Cuti';
        if (/\bsakit\b/.test(sumber)) return 'Sakit';
        if (/\bizin\b/.test(sumber)) return 'Izin';
        return LBL[kat];
      }
      function kategori(x) {
        if (x._kat) return x._kat;                                  // baris virtual (Alpha / OFF) sudah pasti
        var s = String(x.status || '').toLowerCase(), g = s + ' ' + String(x.keterangan || '').toLowerCase();
        var adaScan = !!(x.jamMasuk || x.jamPulang);
        function polaLibur() {                                       // hanya untuk baris TANPA scan
        if (adaScan) return null;
        if (infoHariOff(tglISO(x.tanggal), karDari(x))) return 'off';             // Off produksi -> kategori OFF
        return infoLiburRutin(tglISO(x.tanggal), karDari(x)) ? 'kosong' : null;   // Minggu / libur -> dikosongkan
        }
        if (/dinas\s*luar|luar\s*dinas/.test(g)) return 'dinas';
        if (/izin|sakit|cuti/.test(g)) return 'izin';
        if (/\b(off|libur|maintenance|maintenence|shutdown)\b/.test(s)) return polaLibur() === 'kosong' ? 'kosong' : 'off';
        if (/alpa|alpha|tanpa keterangan|tidak hadir/.test(g)) return polaLibur() || 'alpa';
        if (/anomali|belum lengkap|tidak lengkap|scan kurang|belum scan/.test(g)) return polaLibur() || 'anomali';
        if (adaScan || /hadir|masuk|pulang/.test(s)) return 'hadir';
        return polaLibur() || 'anomali';
      }

      /* ---------- karyawan + baris virtual (Alpha / OFF) ---------- */
      function jabatanManager(jabatan) {
        return String(jabatan || '').trim().toLowerCase().replace(/[\s_-]+/g, ' ') === 'manager';
      }
      function buatKar(nama, noAbsen, mulai, selesai, divisi, jabatan) {
        return { nama: nama || '', noAbsen: noAbsen || '', a: kunciNoAbsen(noAbsen), n: kunciLembur(nama), mulai: mulai || '', selesai: selesai || '', divisi: divisi || '', jabatan: jabatan || '' };
      }
      function muatRoster() {
        if (!lintas) return Promise.resolve();
        if (rosterMuat) return rosterPromise || Promise.resolve();
        rosterMuat = true;
        if (!hakDari('karyawan').lihat) { rosterVer++; return Promise.resolve(); }
        rosterPromise = api('karyawanDirektori').then(function (r) {
        rosterData = [];
        ((r && r.data) || []).forEach(function (k) {
          var nonaktif = karyawanNonaktifPabrik(k), penugasan = k.sumber === 'penugasan';
          var selesai = tglISO(penugasan ? k.tglSelesai : (nonaktif ? k.tglNonaktif : ''));
          if (nonaktif && !penugasan && !selesai) return;   // nonaktif tanpa tanggal: jangan dihitung
          rosterData.push(buatKar(k.nama, k.noAbsen, tglISO(penugasan ? k.tglMulai : k.tglMasuk), selesai, k.divisi || divisiOrang(k.noAbsen), k.jabatan));
        });
        rosterVer++; gambar();
        }).catch(function () { rosterVer++; gambar(); });
        return rosterPromise;
      }
        function daftarKaryawan() {
        if (daftarCacheData === data && daftarCacheRosterVer === rosterVer && daftarCacheOffVer === OFF_STATE.ver && daftarCacheLintas === lintas && daftarCache) return daftarCache;
        if (!lintas) {
        var s = S.karyawan || {}, no = s.noAbsen || s.no_absen;
        daftarCache = jabatanManager(s.jabatan) ? [] : [buatKar(s.nama, no, tglISO(s.tglMasuk), '', divisiOrang(no) || s.divisi || '', s.jabatan)];
        } else {
        var daftar = rosterData.filter(function (k) { return !jabatanManager(k.jabatan); }), ada = {}, awal = {};
        rosterData.forEach(function (k) { if (k.a) ada['a:' + k.a] = 1; if (k.n) ada['n:' + k.n] = 1; });
        data.forEach(function (x) {
        var a = kunciNoAbsen(x.noAbsen), n = kunciLembur(x.nama), key = a ? 'a:' + a : (n ? 'n:' + n : '');
        if (!key) return;
        var t = tglISO(x.tanggal);
        if (!awal[key] || t < awal[key]) awal[key] = t;
        });
        data.forEach(function (x) {
        var a = kunciNoAbsen(x.noAbsen), n = kunciLembur(x.nama), key = a ? 'a:' + a : (n ? 'n:' + n : '');
        if (!key || (a && ada['a:' + a]) || (n && ada['n:' + n])) return;
        if (a) ada['a:' + a] = 1; if (n) ada['n:' + n] = 1;
        daftar.push(buatKar(x.nama, x.noAbsen, awal[key], '', divisiOrang(x.noAbsen)));   // hanya terlihat di data: mulai dari catatan pertamanya
          });
        daftarCache = daftar;
        }
        daftarCacheData = data;
        daftarCacheRosterVer = rosterVer;
        daftarCacheOffVer = OFF_STATE.ver;
        daftarCacheLintas = lintas;
        return daftarCache;
      }
      function barisVirtual(k, t, kat, ket) {
        return { tanggal: t, nama: k.nama, noAbsen: k.noAbsen, divisi: k.divisi, status: ket || 'Tidak ada catatan absensi', keterangan: '', _virtual: true, _kat: kat, _ket: ket || '' };
      }
        function hitungVirtual(idxAsli) {
        var out = {};
        if (!rentangData) return out;                                  // data belum selesai dimuat
        var sekarang = new Date(), hariIni = isoHari(sekarang), tunda = sekarang.getHours() < JAM_ALPA_HARI_INI;
        var cacheKunci = ym(bulan) + '|' + rosterVer + '|' + OFF_STATE.ver + '|' + rentangData.dari + '~' + rentangData.sampai + '|' + hariIni + '|' + tunda + '|' + data.length;
        if (virtualCacheKey === cacheKunci && virtualCache) return virtualCache;
        var y = bulan.getFullYear(), m = bulan.getMonth(), n = new Date(y, m + 1, 0).getDate();
        var daftar = daftarKaryawan();
        for (var d = 1; d <= n; d++) {
        var t = y + '-' + p2(m + 1) + '-' + p2(d);
        if (t < rentangData.dari || t > rentangData.sampai) continue;
        // Alpha hanya dihitung bila jadwal Off berhasil dimuat DAN harinya sudah lewat.
        var bolehAlpa = OFF_STATE.siap && (t < hariIni || (t === hariIni && !tunda));
        var rs = idxAsli[t] || [], hadir = {};
        if (lintas) rs.forEach(function (x) {
          var a = kunciNoAbsen(x.noAbsen), nm = kunciLembur(x.nama);
          if (a) hadir['a:' + a] = 1; if (nm) hadir['n:' + nm] = 1;
        });
        daftar.forEach(function (k) {
          if ((k.mulai && t < k.mulai) || (k.selesai && t > k.selesai)) return;      // belum masuk / sudah nonaktif
          var punya = lintas ? !!((k.a && hadir['a:' + k.a]) || (k.n && hadir['n:' + k.n])) : rs.length > 0;
          if (punya) return;                                                          // sudah ada catatan nyata
          var off = infoHariOff(t, k);
          if (off) { if (BUAT_BARIS_OFF) (out[t] = out[t] || []).push(barisVirtual(k, t, 'off', off.ket)); return; }
          if (infoLiburRutin(t, k)) return;                                           // Minggu / libur: kosongkan (bukan OFF, bukan Alpha)
          if (bolehAlpa) (out[t] = out[t] || []).push(barisVirtual(k, t, 'alpa', ''));
        });
          }
        virtualCacheKey = cacheKunci;
        virtualCache = out;
        return out;
      }
      
      /* ---------- lembur ---------- */
      function muatLembur() {
        if (lemburMuat || !bisaLihatLembur) return;
        lemburMuat = true;
        api('karyawanLembur').then(function (r) {
        var idx = { noAbsen: {}, nama: {}, semua: {} };
        ((r && r.data) || []).forEach(function (row) {
          (row.rincian_harian || []).forEach(function (h) {
          var t = tglISO(h.tanggal), j = Number(h.jam) || 0;
          if (!t || j <= 0) return;
          [['noAbsen', kunciLembur(row.no_absen)], ['nama', kunciLembur(row.nama)], ['semua', '*']].forEach(function (p) {
            if (!p[1]) return;
            var mm = idx[p[0]];
            mm[p[1]] = mm[p[1]] || {};
            mm[p[1]][t] = (mm[p[1]][t] || 0) + j;
          });
          });
        });
        lemburIdx = idx;
        if (dipilih) gambar();
        }).catch(function () {
        lemburMuat = false;
        lemburIdx = false;
        if (dipilih) gambar();
        });
      }
      function lemburDi(x, t) {
        if (!lemburIdx) return null;
        var m = null, k = kunciLembur(x.noAbsen);
        if (lintas) {
        if (k && lemburIdx.noAbsen[k]) m = lemburIdx.noAbsen[k];
        else { k = kunciLembur(x.nama); if (k && lemburIdx.nama[k]) m = lemburIdx.nama[k]; }
        } else m = lemburIdx.semua['*'];
        return m && m[t] ? Number(m[t].toFixed(2)) : null;
      }
      function nilaiLembur(x, t) {
        if (x._virtual) return '';
        var asli = x.lembur, kosong = asli == null || asli === '' || Number(asli) === 0;
        if (!kosong) return asli;
        var j = lemburDi(x, t);
        if (j) return j;
        if (lemburIdx === null && bisaLihatLembur) return 'Memuat…';
        return asli;
      }

      /* ---------- tampilan ---------- */
      function aturPeringatan() {
        peringatan.innerHTML = '';
        peringatan.classList.toggle('hidden', !OFF_STATE.gagal);
        if (!OFF_STATE.gagal) return;
        peringatan.appendChild(el('span', { text: 'Jadwal Off produksi / maintenance belum dapat dimuat, jadi status Alpha sementara tidak dihitung agar tidak keliru. ' }));
        peringatan.appendChild(btn('Muat ulang jadwal', 'kecil', function () {
        muatLiburProduksi(true).then(function () { kalenderKunciRender = ''; gambar(); }).catch(function () {});
        }));
      }
      function tampilDetail(idx) {
        detail.innerHTML = '';
        aturBar();
        if (!dipilih && !filterKat) { detail.classList.add('hidden'); return; }
        detail.classList.remove('hidden');
        muatLembur();
        var batas = batasDipilih(), semuaRs = [];
        var tanggalDetail = Object.keys(idx).filter(function (t) { return !batas || dalamRentang(t, batas); }).sort();
        tanggalDetail.forEach(function (t) {
                 idx[t].forEach(function (x) {
           var k = kategori(x);
           var divisiTerpilih = pilihDivisi.value.trim().toLowerCase();
           var divisiBaris = String(x.divisi || divisiOrang(x.noAbsen) || '').trim().toLowerCase();
           if ((!filterKat || k === filterKat) && (!divisiTerpilih || divisiBaris === divisiTerpilih)) semuaRs.push({ data: x, tanggal: t, kat: k });
         });

        });
        // Baris OFF ditaruh paling akhir agar tidak menutupi catatan penting pada batas tampilan.
        semuaRs.sort(function (a, b) {
        return ((a.kat === 'off' ? 1 : 0) - (b.kat === 'off' ? 1 : 0)) || (a.tanggal < b.tanggal ? -1 : (a.tanggal > b.tanggal ? 1 : 0));
        });
        var q = lintas ? cari.value.trim().toLowerCase() : '';
        var rs = semuaRs.filter(function (item) {
        var x = item.data;
        return !q || String(x.nama || '').toLowerCase().indexOf(q) >= 0 || String(x.noAbsen || '').toLowerCase().indexOf(q) >= 0;
        });
        var labelTanggal = !batas ? judul.textContent : (batas[0] === batas[1] ? tglTeks(batas[0]) : tglTeks(batas[0]) + ' – ' + tglTeks(batas[1]));
        var eyebrow = !batas ? 'DETAIL BULAN INI' : (batas[0] === batas[1] ? 'DETAIL TANGGAL' : 'DETAIL RENTANG TANGGAL');
        if (filterKat) eyebrow += ' · FILTER: ' + LBL[filterKat].toUpperCase();
        var aksiDetail = [el('span', { class: 'abs-kal-count', text: rs.length + ' dari ' + semuaRs.length + ' catatan' })];
        if (dipilih) aksiDetail.push(btn('Hapus pilihan', 'kecil abs-kal-clear', function () { dipilih = ''; akhirDipilih = ''; gambar(); }));
        if (filterKat) aksiDetail.push(btn('Hapus filter', 'kecil abs-kal-clear', function () { filterKat = ''; gambar(); }));
        detail.appendChild(el('div', { class: 'abs-kal-detail-head' }, [el('div', null, [el('span', { class: 'abs-kal-eyebrow', text: eyebrow }), el('h3', { text: labelTanggal })]), el('div', { class: 'abs-kal-detail-actions' }, aksiDetail)]));
        if (batas && batas[0] === batas[1]) {
        var tgl = new Date(batas[0] + 'T00:00:00');
        detail.appendChild(el('div', { class: 'abs-mk-date' }, [el('strong', { text: String(tgl.getDate()) }), el('span', { text: ['Minggu','Senin','Selasa','Rabu','Kamis','Jumat','Sabtu'][tgl.getDay()] + ', ' + tglTeks(batas[0]) })]));
        var catatanHari = [];
        if (ketLibur(batas[0])) catatanHari.push((LIBUR_NASIONAL[batas[0]] ? 'Libur nasional: ' : '') + ketLibur(batas[0]));
        ringkasOffProduksi(batas[0]).forEach(function (r) { catatanHari.push('Off produksi: ' + r); });
        catatanHari.forEach(function (tks) { detail.appendChild(el('p', { class: 'abs-kal-note', text: tks })); });
        }
        if (!rs.length) {
                 var kosongTeks = semuaRs.length ? 'Tidak ada hasil yang cocok dengan pencarian nama atau nomor absen.'
           : (filterKat ? 'Tidak ada catatan berstatus ' + LBL[filterKat] + ' pada ' + (batas ? 'rentang tanggal ini.' : 'bulan ini.') : (pilihDivisi.value ? 'Tidak ada catatan absensi untuk divisi ini pada rentang yang dipilih.' : 'Belum ada catatan absensi pada rentang tanggal ini.'));

        detail.appendChild(el('p', { class: 'abs-kal-empty', text: kosongTeks }));
        return;
        }
        var BATAS_KARTU = 300;
        rs.slice(0, BATAS_KARTU).forEach(function (item) {
        var x = item.data, k = item.kat, kartu = el('article', { class: 'abs-kal-record' });
        var tampilTanggal = !batas || batas[0] !== batas[1];
        kartu.appendChild(el('div', { class: 'abs-kal-record-top' }, [el('strong', { text: (lintas ? ((x.nama || 'Karyawan') + (x.noAbsen ? ' · No. absen ' + x.noAbsen : '')) : 'Absensi Anda') + (tampilTanggal ? ' · ' + tglTeks(item.tanggal) : '') }), el('span', { class: 'abs-kal-pill ' + k, text: labelDetailAbsensi(x, k) })]));
        if (x._virtual) {
          kartu.appendChild(el('p', { class: 'abs-kal-note', text: x._ket || 'Tidak ada catatan absensi pada hari kerja ini.' }));
        } else {
          var meta = el('div', { class: 'abs-kal-meta' });
          [['Masuk', x.jamMasuk], ['Pulang', x.jamPulang], ['Lembur', nilaiLembur(x, item.tanggal)]].forEach(function (f) { meta.appendChild(el('div', null, [el('span', { text: f[0] }), el('strong', { text: String(f[1] == null || f[1] === '' ? '—' : f[1]) })])); });
          kartu.appendChild(meta);
          if (x.status) kartu.appendChild(el('p', { class: 'abs-kal-note', text: 'Status sumber: ' + x.status }));
          if (x.keterangan) kartu.appendChild(el('p', { class: 'abs-kal-note', text: 'Keterangan: ' + x.keterangan }));
          if (k === 'off') {
          var oi = infoHariOff(item.tanggal, karDari(x));
          if (oi) kartu.appendChild(el('p', { class: 'abs-kal-note', text: 'Dihitung OFF (bukan Alpha): ' + oi.ket }));
          }
        }
        detail.appendChild(kartu);
        });
        if (rs.length > BATAS_KARTU) detail.appendChild(el('p', { class: 'abs-kal-note', text: 'Menampilkan ' + BATAS_KARTU + ' catatan pertama. Persempit dengan pencarian atau pilih tanggal.' }));
      }
        function gambar() {
        var idx = {}, c = { hadir: 0, izin: 0, dinas: 0, alpa: 0, anomali: 0, off: 0 }, batas = batasDipilih(), katTgl = {};
        if (dataIndexSource !== data || !dataIndexCache) {
        dataIndexCache = {};
        data.forEach(function (x) { var t = tglISO(x.tanggal); (dataIndexCache[t] = dataIndexCache[t] || []).push(x); });
        dataIndexSource = data;
        virtualCacheKey = '';
        }
        var idxAsli = dataIndexCache;
        var virt = hitungVirtual(idxAsli);
        Object.keys(idxAsli).forEach(function (t) { idx[t] = idxAsli[t].slice(); });
        Object.keys(virt).forEach(function (t) { idx[t] = (idx[t] || []).concat(virt[t]); });
        Object.keys(idx).forEach(function (t) { idx[t] = idx[t].filter(function (x) { return kategori(x) !== 'kosong'; }); if (!idx[t].length) delete idx[t]; });   // hari libur rutin tanpa scan: dikosongkan
        Object.keys(idx).forEach(function (t) {
        idx[t].forEach(function (x) {
          var k = kategori(x);
          (katTgl[t] = katTgl[t] || {})[k] = true;
          if (!batas || pilihOtomatis || dalamRentang(t, batas)) c[k]++;
        });
        });
        var y = bulan.getFullYear(), m = bulan.getMonth(), n = new Date(y, m + 1, 0).getDate(), off = new Date(y, m, 1).getDay();
        judul.textContent = BLN[m] + ' ' + y;
        stat.innerHTML = '';
        var sebagian = !!rentangData && rentangData.dari.slice(8) !== '01';
        judulRingkasan.textContent = batas && !pilihOtomatis ? 'Ringkasan tanggal dipilih' : (sebagian ? 'Ringkasan 14 hari terakhir' : 'Ringkasan ' + BLN[m] + ' ' + y);
        wadah.classList.toggle('lintas', lintas);
        [['Hadir', 'hadir'], ['Sakit / Izin / Cuti', 'izin'], ['Dinas luar', 'dinas'], ['Alpha', 'alpa'], ['Belum lengkap', 'anomali'], ['OFF Produksi', 'off']].forEach(function (a) {
        var aktif = filterKat === a[1];
        var kotak = el('button', { type: 'button', class: 'abs-kal-stat ' + a[1] + (aktif ? ' aktif' : ''), 'aria-pressed': String(aktif), title: aktif ? 'Klik untuk menghapus filter' : 'Klik untuk menyaring: ' + a[0] }, [el('strong', { text: String(c[a[1]]) }), el('span', { text: a[0] })]);
        kotak.addEventListener('click', function () { if (pilihOtomatis) { dipilih = ''; akhirDipilih = ''; pilihOtomatis = false; } filterKat = filterKat === a[1] ? '' : a[1]; gambar(); });
        stat.appendChild(kotak);
        });
        aturPeringatan();
        idxAktif = idx;
        var kunciBulan = ym(bulan);
        var kunciKal = kunciBulan + '|' + rosterVer + '|' + OFF_STATE.ver + '|' + (rentangData ? rentangData.dari + '~' + rentangData.sampai : '-');
        if (kalenderKunciRender !== kunciKal || kalenderDataRender !== data) {
        var fr = document.createDocumentFragment(), i;
        for (i = 0; i < off; i++) fr.appendChild(el('div', { class: 'abs-kal-cell kosong', 'aria-hidden': 'true' }));
        for (i = 1; i <= n; i++) (function (d) {
          var t = y + '-' + p2(m + 1) + '-' + p2(d), rs = idx[t] || [], dow = new Date(y, m, d).getDay(), kl = ketHari(t);
          var merah = dow === 0 || !!LIBUR_NASIONAL[t];
          var cls = 'abs-kal-cell' + (rs.length ? ' has-data' : '') + (merah ? ' merah' : (CUTI_BERSAMA[t] ? ' cuti' : '')) + (adaAturanOff(t) ? ' off-prod' : '');
          var b = el('button', { type: 'button', class: cls, 'data-tanggal': t, title: kl, 'aria-label': tglTeks(t) + (kl ? ', ' + kl : '') + ', ' + rs.length + ' catatan' });
          b.appendChild(el('strong', { class: 'abs-kal-day', text: String(d) }));
          if (rs.length) {
          var dots = el('span', { class: 'abs-kal-dots' }), jenis = {};
          rs.forEach(function (x) { jenis[kategori(x)] = true; });
          KATEGORI.forEach(function (k) { if (jenis[k]) dots.appendChild(el('i', { class: k })); });
          b.appendChild(dots);
          }
          var adaScan = rs.some(function (x) { return x.jamMasuk || x.jamPulang; }), tanda = '';
          if (!adaScan && LIBUR_NASIONAL[t]) tanda = 'Libur nasional';
          else if (!adaScan && CUTI_BERSAMA[t]) tanda = 'Cuti bersama';
          else if (rs.length) tanda = lintas ? rs.length + ' catatan' : (kategori(rs[0]) === 'off' ? 'OFF' : labelDetailAbsensi(rs[0], kategori(rs[0])));
          if (tanda) b.appendChild(el('small', { class: 'abs-mk-mark', text: tanda }));
          b.addEventListener('click', function () {
          if (pilihOtomatis) { dipilih = ''; akhirDipilih = ''; pilihOtomatis = false; }
          if (!dipilih) { dipilih = t; akhirDipilih = t; }
          else if (dipilih === akhirDipilih) {
            if (t === dipilih) { dipilih = ''; akhirDipilih = ''; }
            else akhirDipilih = t;
          } else { dipilih = t; akhirDipilih = t; }
          if (dipilih && rentangAwal && t < rentangAwal.dari && !cacheBulanPenuh[kunciBulan]) {
            muatBulanPenuh(kunciBulan);
          } else gambar();
          if (dipilih) detail.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
          });
          fr.appendChild(b);
        })(i);
        for (i = 0; i < (7 - ((off + n) % 7)) % 7; i++) fr.appendChild(el('div', { class: 'abs-kal-cell kosong', 'aria-hidden': 'true' }));
        grid.replaceChildren(fr);
        kalenderKunciRender = kunciKal;
        kalenderDataRender = data;
        }
        Array.prototype.forEach.call(grid.querySelectorAll('.abs-kal-cell[data-tanggal]'), function (sel) {
        var t = sel.getAttribute('data-tanggal');
        var cocok = !!filterKat && !!(katTgl[t] && katTgl[t][filterKat]);
        sel.classList.toggle('range', dalamRentang(t, batas));
        sel.classList.toggle('selected', !!batas && (t === batas[0] || t === batas[1]));
        sel.classList.toggle('range-start', !!batas && t === batas[0]);
        sel.classList.toggle('range-end', !!batas && t === batas[1]);
        sel.classList.toggle('abs-kal-match', cocok);
        sel.classList.toggle('abs-kal-dim', !!filterKat && !cocok);
        });
                 perbaruiPilihanDivisi();
         tampilDetail(idx);
       }

       /* ---------- muat data ---------- */

      async function muatBulanPenuh(kunci) {
        var bagian = kunci.split('-'), tahun = Number(bagian[0]), bulanNomor = Number(bagian[1]);
        var dari = kunci + '-01', sampai = kunci + '-' + p2(new Date(tahun, bulanNomor, 0).getDate());
        var token = ++reqId;
        loading.className = 'info loading'; loading.textContent = 'Memuat data absensi…';
        var loadingRun = mulaiLoading(loading);
        try {
        var res = await api('karyawanAbsensi', { dari: dari, sampai: sampai });
        if (token !== reqId) return;
        data = Array.isArray(res.data) ? res.data : [];
        rentangData = { dari: dari, sampai: sampai };
        cache[kunci] = data; cacheBulanPenuh[kunci] = true;
        info.textContent = infoCakupan;
        gambar();
        selesaikanLoading(loading, false, loadingRun);
        } catch (e) {
        if (token !== reqId) return;
        loading.className = 'alert'; loading.textContent = pesanError(e) + ' ';
        loading.appendChild(btn('Coba lagi', 'kecil', function () { muatBulanPenuh(kunci); }));
        }
      }
      async function muat() {
                 var kunci = ym(bulan), dari = kunci + '-01', sampai = kunci + '-' + p2(new Date(bulan.getFullYear(), bulan.getMonth() + 1, 0).getDate());
         var blnDari = dari, blnSampai = sampai;
         var token = ++reqId;
         dipilih = pilihAwal || ''; akhirDipilih = dipilih; pilihAwal = ''; pilihOtomatis = false;
                 if (cacheBulanPenuh[kunci]) {
         if (!dipilih && kunci === ym(new Date())) { dipilih = akhirDipilih = isoHari(new Date()); pilihOtomatis = true; }
         data = cache[kunci];
         rentangData = { dari: blnDari, sampai: blnSampai };
         info.textContent = infoCakupan;
         gambar();
         selesaikanLoading(loading, false);
         return;
         }
                 var awal = muatAwal && kunci === ym(new Date()) && !dipilih;
        if (awal) {
        var hariIni = new Date();
        var tanggalAwal = new Date(hariIni.getFullYear(), hariIni.getMonth(), hariIni.getDate() - 13);
        dari = isoHari(tanggalAwal); sampai = isoHari(hariIni);
        rentangAwal = { dari: dari, sampai: sampai };
        }
        pilihOtomatis = !dipilih && kunci === ym(new Date());
        if (pilihOtomatis) { dipilih = isoHari(new Date()); akhirDipilih = dipilih; }

          // Auto-verifikasi hanya pada pemuatan awal; saat pindah bulan hindari menunggu API tambahan.
        if (awal) {
        try {
          var av = await api('absensiAutoVerifikasiHadir', { dari: dari, sampai: sampai });
          if (av && av.berhasil > 0) toast(av.berhasil + ' absensi otomatis menjadi Hadir.', 'success');
        } catch (e) { /* opsional */ }
        }
        if (token !== reqId) return;

        // 2) Ambil data
        data = []; rentangData = null; loading.className = 'info loading'; loading.textContent = 'Memuat data absensi…';
        var loadingRun = mulaiLoading(loading);
        gambar();
        try {
        var res = await api('karyawanAbsensi', { dari: dari, sampai: sampai });
        if (token !== reqId) return;
        data = Array.isArray(res.data) ? res.data : [];
        rentangData = { dari: dari, sampai: sampai };
        if (awal) {
          muatAwal = false;
          info.textContent = infoCakupan;
        } else {
          cache[kunci] = data; cacheBulanPenuh[kunci] = true;
          info.textContent = infoCakupan;
        }
        lintas = !!(res.lihatSemua || res.lihatDivisi);
                 if (!lintas) { cari.value = ''; pilihDivisi.value = ''; }
         await muatRoster();

        if (token !== reqId) return;
        gambar();
        selesaikanLoading(loading, false, loadingRun);
        } catch (e) {
        if (token !== reqId) return;
        loading.className = 'alert'; loading.textContent = pesanError(e) + ' ';
        loading.appendChild(btn('Coba lagi', 'kecil', muat));
        }
      }
             cari.addEventListener('input', function () {
         clearTimeout(cariTimer);
         cariTimer = setTimeout(function () { tampilDetail(idxAktif); }, 120);
       });
       pilihDivisi.addEventListener('change', function () { tampilDetail(idxAktif); });
       muat();

      }
        function absDinasKaryawan(isi) {
        var file = null, previewUrl = null;
        var tanggalEl = el('strong', { text: 'Memuat tanggal…' });
        var jamEl = el('span', { class: 'live-time', text: '--:--' });
        function updateClock() {
          try {
          var now = new Date();
          tanggalEl.textContent = new Intl.DateTimeFormat('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Jakarta' }).format(now);
          jamEl.textContent = new Intl.DateTimeFormat('id-ID', { hour: '2-digit', minute: '2-digit', hour12: false, timeZone: 'Asia/Jakarta' }).format(now);
          } catch (e) {}
        }
        updateClock();
        var clockTimer = setInterval(updateClock, 1000);
        var obs = new MutationObserver(function () { if (!document.body.contains(tanggalEl)) { clearInterval(clockTimer); obs.disconnect(); } });
        obs.observe(document.body, { childList: true, subtree: true });
        var dateStrip = el('div', { class: 'dinas-date-strip' }, [
          el('span', { class: 'dinas-calendar', 'aria-hidden': 'true' }),
          el('div', { class: 'dinas-date-text' }, [el('span', { class: 'dinas-date-label', text: 'Hari ini' }), tanggalEl]),
          jamEl
        ]);
        function radioPil(nilai, teks, checked) {
          var input = el('input', { type: 'radio', name: 'jenisAbsenDL', value: nilai });
          if (checked) input.checked = true;
          return el('label', { class: 'dinas-opt' }, [input, el('span', { text: teks })]);
        }
        var radioMasuk = radioPil('Masuk', 'Absen Masuk', true);
        var radioKeluar = radioPil('Keluar', 'Absen Keluar', false);
        var jenisWrap = el('fieldset', { class: 'dinas-type' }, [
          el('legend', { class: 'field-label', text: 'Jenis absensi' }),
          el('div', { class: 'dinas-options' }, [radioMasuk, radioKeluar])
        ]);
        var lokasi = el('input', { type: 'text', maxlength: '120', autocomplete: 'off', placeholder: 'Contoh : Pengapalan Cpo / Kernel ke dermaga LKS', 'aria-label': 'Lokasi atau tujuan dinas' });
        var prev = el('img', { id: 'dlPhotoPreview', alt: 'Pratinjau foto bukti kehadiran' });
        prev.hidden = true;
        var removeBtn = el('button', { type: 'button', class: 'dinas-remove-photo', 'aria-label': 'Hapus foto', text: '×' });
        var photoBox = el('div', { class: 'dinas-photo-box' });
        photoBox.hidden = true;
        photoBox.appendChild(prev);
        photoBox.appendChild(removeBtn);
        var statusMsg = el('p', { class: 'dinas-status', role: 'status', 'aria-live': 'polite' });
        function setStatus(t, err) { statusMsg.textContent = t || ''; statusMsg.classList.toggle('error', !!err); }
        var cameraInput = el('input', { type: 'file', accept: 'image/*', class: 'hidden', 'aria-label': 'Pilih aplikasi kamera atau sumber foto' });
        function resetInputs() { cameraInput.value = ''; }
        function setFoto(f) {
          if (!f) return;
          if (!fileGambarValid(f)) { setStatus('Pilih file gambar JPG, PNG, WEBP, atau GIF.', true); resetInputs(); return; }
          file = f;
          if (previewUrl) URL.revokeObjectURL(previewUrl);
          previewUrl = URL.createObjectURL(f);
          prev.src = previewUrl; prev.hidden = false;
          photoBox.hidden = false;
          setStatus('', false);
        }
        function hapusFoto() {
          if (previewUrl) URL.revokeObjectURL(previewUrl);
          previewUrl = null; file = null;
          prev.removeAttribute('src'); prev.hidden = true;
          photoBox.hidden = true;
          resetInputs(); setStatus('', false);
        }
        cameraInput.addEventListener('change', function () { setFoto(cameraInput.files && cameraInput.files[0]); });
        removeBtn.addEventListener('click', hapusFoto);
        function tombolFoto(label, ikoSvg, kelas, onClick) {
          var b = el('button', { type: 'button', class: 'btn ' + kelas, 'aria-label': label, title: label });
          b.innerHTML = ikoSvg;
          b.addEventListener('click', onClick);
          return b;
        }
        var btnKamera = tombolFoto('Pilih aplikasi kamera atau sumber foto', '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 4h-4L8 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-4l-2-3Z"/><circle cx="12" cy="13" r="3"/></svg>', 'primary', function () {
          resetInputs();
          try {
          if (typeof cameraInput.showPicker === 'function') cameraInput.showPicker();
          else cameraInput.click();
          } catch (e) { cameraInput.click(); }
        });
        var kirim = btn('Kirim Absensi', 'primary', async function () {
          if (!file) { setStatus('Tambahkan foto bukti kehadiran terlebih dahulu.', true); return; }
          var jenis = (jenisWrap.querySelector('input[name="jenisAbsenDL"]:checked') || {}).value || 'Masuk';
          if (!lokasi.value.trim()) { setStatus('Isi lokasi atau tujuan dinas.', true); lokasi.focus(); return; }
          kirim.disabled = true; kirim.setAttribute('aria-busy', 'true'); kirim.textContent = 'Mengirim…';
            
        try {
          setStatus('Mengompres foto…', false);
          var foto = await kompresFoto(file, new Date().toLocaleString('id-ID'), 1024, { targetByte: 250 * 1024 });
          setStatus('Mengirim absensi…', false);
          var r = await api('karyawanDinasLuarSimpan', { data: { jenisAbsen: jenis, keterangan: lokasi.value.trim(), fotoBukti: foto } });
          setStatus(r.pesan || 'Absensi dinas luar terkirim.', false);
          toast(r.pesan || 'Absensi dinas luar terkirim.');
          hapusFoto(); lokasi.value = '';
          } catch (e) { setStatus(pesanError(e), true); toast(pesanError(e)); }
          finally { kirim.disabled = false; kirim.removeAttribute('aria-busy'); kirim.textContent = 'Kirim Absensi'; }
        });
        var body = el('div', { class: 'pad dinas-form' }, [
          dateStrip, jenisWrap,
          fieldEl('Lokasi / tujuan dinas', lokasi),
          el('div', { class: 'dinas-photo-head' }, [el('label', { class: 'field-label', text: 'Foto bukti kehadiran' }), el('span', { class: 'dinas-badge', text: 'Wajib' })]),
          el('p', { class: 'sub2', style: 'margin:0 0 10px', text: 'Ambil foto di lokasi atau pilih dari galeri.' }),
          el('div', { class: 'dinas-photo-actions' }, [btnKamera]),
          photoBox,
          cameraInput,
          el('p', { class: 'picker-note dinas-note', text: 'Tekan ikon kamera untuk membuka pilihan kamera atau sumber foto yang tersedia di perangkat. Pilihan yang muncul mengikuti HP dan browser.' }),
          el('div', { class: 'aksi', style: 'padding-left:0;margin-top:16px' }, [kirim]),
          statusMsg
        ]);
        isi.appendChild(panelEl('Absen Dinas Luar', null, [body]));
        }

        /**
        * Form tambah/edit untuk modul yang bisa ditulis karyawan.
        * row = null ? mode tambah. row = objek ? mode edit.
        */
        function formModul(menu, row, onSelesai) {
        var mode = row ? 'Edit' : 'Tambah';
        var judul = JUDUL_MODUL[menu] || menu;
        var fields = {};

        var cakupanModul = hakDari(menu).cakupan || 'sendiri';
        var cakupanSemuaModul = cakupanModul === 'semua' || cakupanModul === 'divisi';

        var FIELD_DEF = {
          disiplin: [
          { key: 'tanggal', label: 'Tanggal', type: 'date' },
          { key: 'jenis', label: 'Jenis pelanggaran', type: 'text' },
          { key: 'keterangan', label: 'Keterangan', type: 'textarea' }
          ],
          lembur: [
          { key: 'tanggal', label: 'Tanggal', type: 'date' },
          { key: 'jam', label: 'Jam lembur', type: 'number' },
          { key: 'keterangan', label: 'Keterangan', type: 'textarea' }
          ],
          absensi: [
          { key: 'tanggal', label: 'Tanggal', type: 'date' },
          { key: 'status', label: 'Status kehadiran', type: 'text' },
          { key: 'jam_masuk', label: 'Jam masuk', type: 'time' },
          { key: 'jam_keluar', label: 'Jam keluar', type: 'time' },
          { key: 'keterangan', label: 'Keterangan', type: 'textarea' }
          ]
        };

        // Jika user ber-cakupan 'semua', tambahkan field no_absen di awal form
        // supaya bisa menambah/mengedit baris untuk karyawan lain.
        if (cakupanSemuaModul) {
          FIELD_DEF[menu] = [{ key: 'no_absen', label: 'Nomor absen karyawan', type: 'text' }]
          .concat(FIELD_DEF[menu]);
        }

        var defs = FIELD_DEF[menu] || [];
        var elems = [];

        defs.forEach(function (d) {
          var input;
          if (d.type === 'textarea') {
          input = el('textarea', { rows: '3' });
          } else {
          input = el('input', { type: d.type || 'text' });
          }
          if (row && row[d.key] != null) input.value = row[d.key];
          fields[d.key] = input;
          elems.push(fieldEl(d.label, input));
        });

        var err = el('div', { class: 'alert hidden', role: 'alert' });

        bukaModal(mode + ' Data ' + judul, elems.concat([err]), [
          { teks: 'Batal', klik: function (t) { t(); } },
          { teks: 'Simpan', kelas: 'primary', klik: async function (t, b) {
          b.disabled = true; b.textContent = 'Menyimpan...';
          try {
            var data = {};
            Object.keys(fields).forEach(function (k) { data[k] = fields[k].value; });
            var param = { menu: menu, data: data };
            if (row && row._row) param.row = row._row;
            var res = await api('karyawanModulSimpan', param);
            toast(res.pesan || 'Tersimpan.');
            t();
            if (onSelesai) onSelesai();
          } catch (e) {
            err.textContent = pesanError(e);
            err.classList.remove('hidden');
          } finally {
            b.disabled = false; b.textContent = 'Simpan';
          }
          } }
        ]).box.classList.add('lebar');
        }

        function renderGantiPassword() {
        var wajib = S.karyawan && S.karyawan.wajibGantiPassword;
        var isi = halaman(wajib ? 'Ganti Password Wajib' : 'Ganti Password', 'Perbarui password untuk menjaga keamanan akun portal Anda.');
        var lama = el('input', { type: 'password', autocomplete: 'current-password', placeholder: wajib ? 'Masukkan password sementara' : 'Masukkan password saat ini' });
        var baru = el('input', { type: 'password', autocomplete: 'new-password', placeholder: 'Minimal 8 karakter' });
        var ulang = el('input', { type: 'password', autocomplete: 'new-password', placeholder: 'Masukkan kembali password baru' });
        var b = btn('Simpan password', 'primary', async function () {
          if (baru.value.length < 8) { toast('Password baru minimal 8 karakter.'); baru.focus(); return; }
          if (baru.value !== ulang.value) { toast('Konfirmasi password tidak sama.'); ulang.focus(); return; }
          b.disabled = true; b.textContent = 'Menyimpan?';
          try {
          var r = await api('karyawanGantiPassword', { passwordLama: lama.value, passwordBaru: baru.value });
          if (S.karyawan) S.karyawan.wajibGantiPassword = false;
          toast(r.pesan || 'Password berhasil diubah.');
          pilih('profil');
          } catch (e) { toast(pesanError(e)); }
          finally { b.disabled = false; b.textContent = 'Simpan password'; }
        });
        isi.appendChild(panelEl('Keamanan akun', null, [el('div', { class: 'pad' }, [
          el('p', { class: 'sub2', text: 'Gunakan password pribadi yang tidak dibagikan kepada siapa pun.' }),
          el('div', { style: 'display:grid;gap:14px;max-width:520px;margin-top:12px' }, [
          fieldEl('Password saat ini', lama, wajib ? 'Password sementara dari HRD.' : 'Verifikasi password yang sedang digunakan.'),
          fieldEl('Password baru', baru, 'Minimal 8 karakter, sulit ditebak.'),
          fieldEl('Konfirmasi password baru', ulang, 'Harus sama persis.')
          ]),
          el('div', { class: 'aksi', style: 'padding-left:0' }, [b])
        ])]));
        }
        var PALET_TEMA = {
        sky: { bg:'#F0F6FC', paper:'#FCFDFE', side:'#B7D4F0', hd:'#B7D4F0', ac:'#78AFE2', ac2:'#D9EAF8', mut:'#354A60' },
        sage: { bg:'#F2F6EF', paper:'#FCFDFB', side:'#BED3AE', hd:'#BED3AE', ac:'#86AC71', ac2:'#DFEBD6', mut:'#3F4E37' },
        sand: { bg:'#FAF5EA', paper:'#FEFCF7', side:'#EAD1A8', hd:'#EAD1A8', ac:'#D1A45F', ac2:'#F3E5C9', mut:'#55452E' },
        neo: { bg:'#F2EFE6', paper:'#FFFDF6', side:'#B8E4E4', hd:'#B8E4E4', ac:'#FF8C69', ac2:'#F4D56F', mut:'#45483F' },
        lavender: { bg:'#F5F1FA', paper:'#FDFCFF', side:'#D8C9E8', hd:'#D8C9E8', ac:'#A58BC4', ac2:'#E9DFF3', mut:'#50445E' },
        peach: { bg:'#FCF1E9', paper:'#FFFCF8', side:'#F2CEB9', hd:'#F2CEB9', ac:'#E99A72', ac2:'#F7E0D2', mut:'#60483D' },
        mint: { bg:'#EDF6F1', paper:'#FBFEFC', side:'#B9DCD0', hd:'#B9DCD0', ac:'#69A991', ac2:'#D7ECE3', mut:'#3D554B' }
        };
        var ROOT_STYLE = document.documentElement.style;
        function terapkanPalet(nama, latarCustom) {
        if (!PALET_TEMA[nama]) nama = 'sky';
        var p = PALET_TEMA[nama];
        document.documentElement.setAttribute('data-palette', nama);
        if (document.documentElement.getAttribute('data-theme') !== 'dark') {
          ['bg','paper','side','hd','ac','ac2','mut'].forEach(function(k){ ROOT_STYLE.setProperty('--'+k, p[k]); });
          if (latarCustom) ROOT_STYLE.setProperty('--bg', latarCustom);
        }
        try { localStorage.setItem('hrd_palett', nama); if (latarCustom) localStorage.setItem('hrd_latar_custom', latarCustom); else localStorage.removeItem('hrd_latar_custom'); } catch(e) {}
        document.querySelectorAll('.appearance-swatches [data-palette]').forEach(function(b){ b.setAttribute('aria-pressed', String(b.getAttribute('data-palette') === nama)); });
        if ($('customBackground')) $('customBackground').value = latarCustom || p.bg;
        if ($('appearanceStatus')) $('appearanceStatus').textContent = 'Tema diterapkan';
        }
        var fontSizeValue = 13;
        function terapkanUkuranFont(nilai){
          fontSizeValue = Math.max(10, Math.min(22, Number(nilai) || 13));
          ROOT_STYLE.setProperty('--rp-font-size', fontSizeValue + 'px');
          try { localStorage.setItem('hrd_font_size', String(fontSizeValue)); } catch(e) {}
          $('fontDecrease').disabled = fontSizeValue <= 10;
          $('fontIncrease').disabled = fontSizeValue >= 22;
        }
        try { terapkanUkuranFont(Number(localStorage.getItem('hrd_font_size')) || 13); }
        catch(e) { terapkanUkuranFont(13); }
        $('fontDecrease').addEventListener('click', function(){ terapkanUkuranFont(fontSizeValue - 1); });
        $('fontIncrease').addEventListener('click', function(){ terapkanUkuranFont(fontSizeValue + 1); });

        var appearanceTimer = null;
        function tutupAppearance(){
        clearTimeout(appearanceTimer);
        if ($('appearancePanel')) $('appearancePanel').classList.add('hidden');
        if ($('fontSizeControls')) $('fontSizeControls').classList.remove('is-open');
        if ($('fontPanelToggle')) $('fontPanelToggle').setAttribute('aria-expanded', 'false');
        }
        function jadwalkanTutupAppearance(){
        clearTimeout(appearanceTimer);
        if (!$('appearancePanel') || $('appearancePanel').classList.contains('hidden')) return;
        appearanceTimer = setTimeout(tutupAppearance, 5000);
        }
        var paletteImage = $('fontPanelToggle').querySelector('img');
        if (paletteImage) paletteImage.addEventListener('error', function () {
        this.replaceWith(ikon('<path d="M12 3a9 9 0 1 0 0 18h1.2a2 2 0 0 0 1.4-3.4 1.5 1.5 0 0 1 1.1-2.6H18a3 3 0 0 0 3-3A9 9 0 0 0 12 3Z"/><circle cx="7.5" cy="10" r=".8"/><circle cx="10" cy="6.8" r=".8"/><circle cx="14" cy="7" r=".8"/><circle cx="17" cy="10" r=".8"/>'));
        });
        $('fontPanelToggle').addEventListener('click', function(){
        var panel = $('appearancePanel');
        if (!panel) return;
        var akanDibuka = panel.classList.contains('hidden');
        panel.classList.toggle('hidden', !akanDibuka);
        $('fontSizeControls').classList.toggle('is-open', akanDibuka);
        this.setAttribute('aria-expanded', String(akanDibuka));
        if (akanDibuka) jadwalkanTutupAppearance();
        else tutupAppearance();
        });
        ['pointermove', 'pointerdown', 'keydown', 'focusin'].forEach(function(eventName){
        $('appearancePanel').addEventListener(eventName, jadwalkanTutupAppearance);
        });
        $('appearanceClose').addEventListener('click', tutupAppearance);
        document.querySelectorAll('.appearance-swatches [data-palette]').forEach(function(b){ b.setAttribute('aria-pressed','false'); b.addEventListener('click',function(){ terapkanPalet(this.getAttribute('data-palette'), ''); }); });
        $('customBackground').addEventListener('input',function(){
        var nama = 'sky'; try { nama = localStorage.getItem('hrd_palett') || 'sky'; } catch(e) {}
        terapkanPalet(nama, this.value);
        });
        $('resetAppearance').addEventListener('click',function(){ terapkanPalet('sky',''); if ($('appearanceStatus')) $('appearanceStatus').textContent='Tampilan direset'; });
        document.addEventListener('click',function(e){
        if ($('appearancePanel').classList.contains('hidden')) return;
        if ($('appearancePanel').contains(e.target) || $('fontSizeControls').contains(e.target)) return;
        tutupAppearance();
        });
        try {
        var paletTersimpan = localStorage.getItem('hrd_palett') || 'sky';
        var latarTersimpan = localStorage.getItem('hrd_latar_custom') || '';
        if (document.documentElement.getAttribute('data-theme') !== 'dark') terapkanPalet(paletTersimpan, latarTersimpan);
        if ($('appearanceStatus')) $('appearanceStatus').textContent='';
        } catch(e) { if (document.documentElement.getAttribute('data-theme') !== 'dark') terapkanPalet('sky',''); }

        var tombolTema = $('themeToggle');
        if (tombolTema) tombolTema.addEventListener('click', function(){
        setTimeout(function(){
          if (document.documentElement.getAttribute('data-theme') !== 'dark') {
          var n='sky', bg=''; try { n=localStorage.getItem('hrd_palett')||'sky'; bg=localStorage.getItem('hrd_latar_custom')||''; } catch(e) {}
          terapkanPalet(n,bg);
          }
        },0);
        });

        initBersama();
        toggleLihat('employeePassword', 'lihatEmployee');

        // Enter memindahkan fokus ke kolom berikutnya, lalu menjalankan aksi di akhir.
        document.addEventListener('keydown', function (e) {
        if (e.key !== 'Enter' || e.defaultPrevented || e.isComposing || e.shiftKey || e.altKey || e.ctrlKey || e.metaKey) return;
        var target = e.target;
        if (!target || target.tagName !== 'INPUT' || !/^(text|password|search|date|time|number|email|tel|url)$/i.test(target.type)) return;
        var scope = target.closest('.modal, .dinas-form, .panel, .card, #isi') || document;
        var fields = Array.prototype.filter.call(scope.querySelectorAll('input, select, textarea'), function (field) {
          if (field.disabled || field.type === 'hidden' || field.type === 'file' || field.type === 'checkbox' || field.type === 'radio') return false;
          return !!(field.offsetWidth || field.offsetHeight || field.getClientRects().length);
        });
        var current = fields.indexOf(target);
        if (current < 0) return;
        e.preventDefault();
        if (current < fields.length - 1) {
          fields[current + 1].focus();
          return;
        }
        var actions = Array.prototype.filter.call(scope.querySelectorAll('button:not(:disabled)'), function (button) {
          if (!(button.offsetWidth || button.offsetHeight || button.getClientRects().length)) return false;
          if (button.classList.contains('tema-toggle') || button.id === 'menuToggle' || button.id === 'profilToggle') return false;
          var label = String(button.textContent || '').trim();
          return button.id === 'masuk' || /^(terapkan(?: filter)?|simpan(?: password)?|kirim(?: absensi)?|ajukan|masuk(?: ke portal)?)$/i.test(label);
        });
        var action = actions.find(function (button) {
          return !!(target.compareDocumentPosition(button) & Node.DOCUMENT_POSITION_FOLLOWING);
        });
        if (action) action.click();
        });
        pulihkanSesi();
        })();