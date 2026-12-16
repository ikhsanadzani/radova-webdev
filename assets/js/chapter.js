window.RADOVA_SLIDES = ['Daylight', 'Obsidian Night', 'Blueprint', 'Crimson Motif'];

window.RADOVA_CHAPTERS = [
  {
    id: 'hokkaido', num: '01', code: 'CH.01', island: 'Hokkaido', kanji: '北海道',
    channel: 'lts', badge: 'LTS', coords: '43.2203° N · 142.8635° E',
    region: 'Jepang Utara', climate: 'Subarktik Bersalju', essence: 'Ketahanan dingin',
    focus: 'Ketahanan Cold-Storage & Disiplin Termal',
    summary: 'Dirancang bagi server arsip dingin yang menyala 24/7 dengan kontrol suhu ketat dan umur media penyimpanan panjang.',
    heading: 'Ketahanan Musim Dingin di Batas Utara.',
    para: 'Hokkaido menghadapi musim dingin panjang dengan salju tebal dan es apung Laut Okhotsk. Infrastruktur utara tidak mengejar kecepatan sesaat, melainkan daya tahan stabil tanpa henti di kondisi ekstrem.',
    trans: 'Menekan panas CPU dan keausan disk agar lemari arsip fisik berjalan senyap bertahun-tahun.',
    contrast: 'Lebih dingin & konservatif untuk penyimpanan jangka panjang.',
    svg: 'M160,26 L186,62 L244,88 L272,78 L256,114 L224,132 L198,174 L170,158 L138,166 L114,192 L88,198 L74,172 L100,148 L88,120 L122,94 L136,56 Z',
    palette: ['#0F2347', '#3B6E9C', '#E8F1F8', '#C8102E'],
    bridges: [
      { trait: 'Disiplin suhu dingin', traitDesc: 'Bangunan utara menjaga keseimbangan energi secara ketat.', patch: 'Governor Termal Konservatif', patchDesc: 'Menahan lonjakan frekuensi CPU agar suhu rak arsip turun hingga 18%.', cfg: 'kernel.sched_energy_aware = 1\nvm.dirty_writeback_centisecs = 1500' },
      { trait: 'Lapisan es apung Okhotsk', traitDesc: 'Pergerakan massa es berlangsung lambat dan teratur.', patch: 'Penjadwalan I/O Cold-Tier', patchDesc: 'Mengelompokkan penulisan disk guna memperpanjang usia HDD/SSD.', cfg: 'ACTION=="add", KERNEL=="sd*", ATTR{queue/scheduler}="bfq"' },
      { trait: 'Ketahanan badai salju', traitDesc: 'Sistem tetap pulih bersih meski pasokan daya terganggu.', patch: 'Jurnal Crash-Safe Otomatis', patchDesc: 'Menjamin integritas sistem berkas setelah listrik padam mendadak.', cfg: 'fs.xfs.error_level = 11\nvm.panic_on_oom = 0' }
    ],
    monthly: [
      { tag: '2026.12', date: '2026-12-08', latest: true, kernel: '6.12.4', size: { x86_64: '2.38 GB', aarch64: '2.24 GB' }, sha: { x86_64: 'SHA256_HOKKAIDO_2026_12_X86_64', aarch64: 'SHA256_HOKKAIDO_2026_12_ARM64' }, note: 'Pengerasan keamanan bulanan & optimasi profil termal.', bullets: ['Penyesuaian governor termal pada rak arsip.', 'Pembaruan paket inti Memora, Evrocks, Coretez, dan Linkers.'] },
      { tag: '2026.11', date: '2026-11-06', latest: false, kernel: '6.12.2', size: { x86_64: '2.38 GB', aarch64: '2.24 GB' }, sha: { x86_64: 'SHA256_HOKKAIDO_2026_11_X86_64', aarch64: 'SHA256_HOKKAIDO_2026_11_ARM64' }, note: 'Stabilisasi driver NVMe/SATA & keyring GPG luring.', bullets: ['Perbaikan latensi I/O cold-tier.', 'Pembaruan keyring penandatanganan rilis resmi.'] },
      { tag: '2026.10', date: '2026-10-04', latest: false, kernel: '6.12.0', size: { x86_64: '2.37 GB', aarch64: '2.23 GB' }, sha: { x86_64: 'SHA256_HOKKAIDO_2026_10_X86_64', aarch64: 'SHA256_HOKKAIDO_2026_10_ARM64' }, note: 'Rilis fondasi Chapter 01 dengan paket wallpaper 4K.', bullets: ['Fondasi kernel 6.12 LTS & konfigurasi Hokkaido.', 'Integrasi 4 wallpaper 4K resmi.'] }
    ]
  },
  {
    id: 'honshu', num: '02', code: 'CH.02', island: 'Honshu', kanji: '本州',
    channel: 'lts', badge: 'LTS · Flagship', coords: '36.2048° N · 138.2529° E',
    region: 'Pulau Utama Tengah', climate: 'Empat Musim Seimbang', essence: 'Presisi jalur utama',
    focus: 'Tulang Punggung Institusional & Throughput Tinggi',
    summary: 'Chapter utama Long-Term Support bagi perpustakaan, arsip, dan museum — menyeimbangkan kecepatan, zero-trust, dan dukungan 5 tahun.',
    heading: 'Presisi Jalur Utama Honshu.',
    para: 'Honshu menghubungkan perpustakaan nasional, universitas, dan koridor Shinkansen yang menuntut ketepatan hingga hitungan detik. Kapasitas besar dan keteraturan sistematis berjalan beriringan setiap hari.',
    trans: 'Menjadi fondasi LTS serba bisa yang cepat melayani ribuan kueri katalog sekaligus tetap terverifikasi.',
    contrast: 'Lebih seimbang untuk beban kerja institusi harian.',
    svg: 'M242,20 L260,48 L250,104 L232,148 L194,168 L142,172 L86,188 L46,180 L56,154 L106,142 L158,132 L194,108 L212,66 L218,28 Z',
    palette: ['#1B2A4A', '#475569', '#F4F3FA', '#C8102E'],
    bridges: [
      { trait: 'Ketepatan jadwal Shinkansen', traitDesc: 'Lalu lintas padat tetap tiba tepat waktu tanpa penumpukan.', patch: 'Penjadwalan I/O Deterministik', patchDesc: 'Menjaga latensi pencarian katalog p99 tetap di bawah 4.2ms.', cfg: 'net.core.default_qdisc = fq_codel\nnet.ipv4.tcp_congestion_control = bbr' },
      { trait: 'Arsip nasional terpusat', traitDesc: 'Setiap dokumen resmi melalui validasi ketat sebelum disimpan.', patch: 'Verifikasi Integritas Real-Time', patchDesc: 'Memvalidasi setiap berkas arsip secara otomatis saat ditulis ke disk.', cfg: 'kernel.kptr_restrict = 2\nfs.protected_hardlinks = 1' },
      { trait: 'Koridor trunk berkapasitas besar', traitDesc: 'Jalur antar-kota dirancang untuk volume data dan manusia besar.', patch: 'Optimasi Buffer Jaringan 10GbE', patchDesc: 'Mempercepat transfer koleksi media resolusi tinggi hingga 41%.', cfg: 'net.core.rmem_max = 16777216\nnet.core.wmem_max = 16777216' }
    ],
    monthly: [
      { tag: '2026.12', date: '2026-12-08', latest: true, kernel: '6.12.4', size: { x86_64: '2.42 GB', aarch64: '2.29 GB' }, sha: { x86_64: 'SHA256_HONSHU_2026_12_X86_64', aarch64: 'SHA256_HONSHU_2026_12_ARM64' }, note: 'Pengerasan LTS bulanan & optimasi throughput katalog.', bullets: ['Tuning BBR & fq_codel untuk lonjakan trafik OPAC.', 'Pembaruan paket inti Memora, Evrocks, Coretez, dan Linkers.'] },
      { tag: '2026.11', date: '2026-11-06', latest: false, kernel: '6.12.2', size: { x86_64: '2.41 GB', aarch64: '2.28 GB' }, sha: { x86_64: 'SHA256_HONSHU_2026_11_X86_64', aarch64: 'SHA256_HONSHU_2026_11_ARM64' }, note: 'Stabilisasi driver jaringan 10GbE & audit GPG.', bullets: ['Perbaikan buffer transfer media museum.', 'Pembaruan keyring penandatanganan rilis resmi.'] },
      { tag: '2026.10', date: '2026-10-04', latest: false, kernel: '6.12.0', size: { x86_64: '2.40 GB', aarch64: '2.27 GB' }, sha: { x86_64: 'SHA256_HONSHU_2026_10_X86_64', aarch64: 'SHA256_HONSHU_2026_10_ARM64' }, note: 'Rilis fondasi Chapter 02 Flagship LTS.', bullets: ['Fondasi kernel 6.12 LTS untuk instalasi utama.', 'Integrasi 4 wallpaper 4K Honshu.'] }
    ]
  },
  {
    id: 'shikoku', num: '03', code: 'CH.03', island: 'Shikoku', kanji: '四國',
    channel: 'stable', badge: 'Stable', coords: '33.7417° N · 133.6373° E',
    region: 'Kepulauan Seto Selatan', climate: 'Sedang & Tenang', essence: 'Minimalisme ziarah',
    focus: 'Minimalisme Ziarah & Pengerasan Tanpa Bloat',
    summary: 'Edisi super ringkas yang memangkas layanan tak perlu demi permukaan serangan terkecil dan boot cepat.',
    heading: 'Esensi Murni Jalur 88 Kuil.',
    para: 'Peziarah di Shikoku hanya membawa barang paling esensial karena setiap gram tambahan terasa di tanjakan panjang. Kesederhanaan radikal ini melahirkan ketenangan sekaligus efisiensi.',
    trans: 'Mengurangi kompleksitas OS secara drastis—makin sedikit daemon aktif, makin kecil celah keamanan.',
    contrast: 'Jauh lebih ringan & ringkas tanpa layanan grafis berlebih.',
    svg: 'M64,148 L96,96 L154,78 L210,68 L266,88 L252,138 L218,160 L188,134 L148,136 L112,172 L82,168 Z',
    palette: ['#2F3E35', '#6B8074', '#F3F5F2', '#A80D1E'],
    bridges: [
      { trait: 'Beban ringan peziarah', traitDesc: 'Hanya membawa perlengkapan yang benar-benar terpakai.', patch: 'Pemangkasan Daemon Default', patchDesc: 'Menonaktifkan 24 layanan non-esensial dan memangkas RAM idle 48%.', cfg: 'systemctl mask bluetooth cups avahi-daemon' },
      { trait: 'Gerbang kuil yang terjaga', traitDesc: 'Akses masuk dibatasi hanya pada jalur yang diizinkan.', patch: 'Profil Seccomp Ketat', patchDesc: 'Membatasi syscall setiap layanan institusi pada daftar izin eksplisit.', cfg: 'SystemCallFilter=@system-service\nNoNewPrivileges=yes' },
      { trait: 'Jalur setapak yang jelas', traitDesc: 'Tidak ada belokan tak perlu menuju tujuan utama.', patch: 'Boot Initramfs Ringkas', patchDesc: 'Mempercepat cold boot sistem hingga di bawah 3.8 detik.', cfg: 'MODULES=(ext4 xfs)\nCOMPRESSION="zstd"' }
    ],
    monthly: [
      { tag: '2026.12', date: '2026-12-08', latest: true, kernel: '6.10.4', size: { x86_64: '1.48 GB', aarch64: '1.39 GB' }, sha: { x86_64: 'SHA256_SHIKOKU_2026_12_X86_64', aarch64: 'SHA256_SHIKOKU_2026_12_ARM64' }, note: 'Pemangkasan daemon lanjutan & profil seccomp.', bullets: ['Reduksi konsumsi RAM idle di bawah 190 MB.', 'Pembaruan paket inti minimal.'] },
      { tag: '2026.11', date: '2026-11-06', latest: false, kernel: '6.10.2', size: { x86_64: '1.48 GB', aarch64: '1.39 GB' }, sha: { x86_64: 'SHA256_SHIKOKU_2026_11_X86_64', aarch64: 'SHA256_SHIKOKU_2026_11_ARM64' }, note: 'Kompresi initramfs zstd & audit izin.', bullets: ['Percepatan waktu boot dingin.', 'Pembaruan keyring GPG.'] },
      { tag: '2026.10', date: '2026-10-04', latest: false, kernel: '6.10.0', size: { x86_64: '1.47 GB', aarch64: '1.38 GB' }, sha: { x86_64: 'SHA256_SHIKOKU_2026_10_X86_64', aarch64: 'SHA256_SHIKOKU_2026_10_ARM64' }, note: 'Rilis fondasi Chapter 03 Minimalis.', bullets: ['Profil server headless zero-bloat.', 'Integrasi 4 wallpaper 4K Shikoku.'] }
    ]
  },
  {
    id: 'kyushu', num: '04', code: 'CH.04', island: 'Kyushu', kanji: '九州',
    channel: 'stable', badge: 'Stable', coords: '32.7503° N · 130.7417° E',
    region: 'Jepang Barat Daya', climate: 'Hangat & Vulkanik', essence: 'Ketahanan geotermal',
    focus: 'Ketahanan Geotermal & Klaster Toleran Gangguan',
    summary: 'Dioptimalkan bagi klaster multi-node institusi dengan failover sub-detik dan replikasi sinkron otomatis.',
    heading: 'Energi Vulkanik yang Tak Pernah Padam.',
    para: 'Kyushu berdiri di atas kaldera aktif yang menyuplai energi geotermal terus-menerus. Masyarakatnya terbiasa membangun struktur yang menyerap guncangan tanpa menghentikan aktivitas.',
    trans: 'Menjaga layanan perpustakaan tetap menyala meski salah satu server dalam klaster mendadak gagal.',
    contrast: 'Fokus pada klaster multi-server & failover otomatis.',
    svg: 'M158,24 L212,46 L222,102 L198,152 L184,200 L154,194 L146,162 L124,178 L108,144 L126,106 L106,80 L132,46 Z',
    palette: ['#2B1B1E', '#7C2D12', '#F8F2F0', '#DC2626'],
    bridges: [
      { trait: 'Sirkulasi energi kaldera', traitDesc: 'Aliran panas bumi terus berputar tanpa jeda.', patch: 'Heartbeat Klaster Sub-Detik', patchDesc: 'Mendeteksi kegagalan node di bawah 450ms untuk failover instan.', cfg: 'net.ipv4.tcp_keepalive_time = 15\nnet.ipv4.tcp_keepalive_intvl = 5' },
      { trait: 'Struktur tahan gempa', traitDesc: 'Beban guncangan dibagi merata ke beberapa titik tumpu.', patch: 'Replikasi Blok Sinkron', patchDesc: 'Menyalin transaksi basis data arsip secara atomik (RPO = 0s).', cfg: 'vm.dirty_ratio = 10\nvm.dirty_background_ratio = 5' },
      { trait: 'Pemulihan cepat pasca-erupsi', traitDesc: 'Aktivitas pulih otomatis begitu gangguan berlalu.', patch: 'Watchdog Kernel Otomatis', patchDesc: 'Memulai ulang layanan macet secara bersih tanpa intervensi manual.', cfg: 'RuntimeWatchdogSec=20s\nRebootWatchdogSec=2min' }
    ],
    monthly: [
      { tag: '2026.12', date: '2026-12-08', latest: true, kernel: '6.12.4', size: { x86_64: '2.54 GB', aarch64: '2.40 GB' }, sha: { x86_64: 'SHA256_KYUSHU_2026_12_X86_64', aarch64: 'SHA256_KYUSHU_2026_12_ARM64' }, note: 'Optimasi failover klaster & replikasi blok.', bullets: ['Latensi deteksi kegagalan node di bawah 450ms.', 'Pembaruan paket inti klaster.'] },
      { tag: '2026.11', date: '2026-11-06', latest: false, kernel: '6.12.2', size: { x86_64: '2.53 GB', aarch64: '2.39 GB' }, sha: { x86_64: 'SHA256_KYUSHU_2026_11_X86_64', aarch64: 'SHA256_KYUSHU_2026_11_ARM64' }, note: 'Stabilisasi watchdog kernel & sinkronisasi.', bullets: ['Peningkatan pemulihan layanan otomatis.', 'Pembaruan keyring GPG.'] },
      { tag: '2026.10', date: '2026-10-04', latest: false, kernel: '6.12.0', size: { x86_64: '2.52 GB', aarch64: '2.38 GB' }, sha: { x86_64: 'SHA256_KYUSHU_2026_10_X86_64', aarch64: 'SHA256_KYUSHU_2026_10_ARM64' }, note: 'Rilis fondasi Chapter 04 High-Availability.', bullets: ['Fondasi klaster multi-node Kyushu.', 'Integrasi 4 wallpaper 4K Kyushu.'] }
    ]
  },
  {
    id: 'okinawa', num: '05', code: 'CH.05', island: 'Okinawa', kanji: '沖縄',
    channel: 'stable', badge: 'Stable', coords: '26.3344° N · 127.8056° E',
    region: 'Kepulauan Ryukyu', climate: 'Subtropis Maritim', essence: 'Jaringan maritim',
    focus: 'Sinkronisasi Edge Maritim & Mesh Latensi Rendah',
    summary: 'Dirancang bagi perpustakaan cabang di daerah terpencil dengan koneksi tak menentu melalui sinkronisasi mesh tahan putus.',
    heading: 'Terhubung di Tengah Samudra Luas.',
    para: 'Okinawa adalah gugus pulau kecil yang dipisahkan lautan namun tetap terikat erat lewat jalur pelayaran. Setiap pulau mandiri saat badai, lalu kembali bertukar sumber daya saat laut tenang.',
    trans: 'Memungkinkan cabang perpustakaan tetap berjalan penuh secara luring lalu menyinkronkan delta saat sinyal kembali.',
    contrast: 'Tahan koneksi putus-nyambung untuk cabang jarak jauh.',
    svg: 'M222,26 L242,42 L214,92 L184,132 L160,168 L128,198 L104,186 L126,148 L158,110 L190,64 Z',
    palette: ['#0F4C5C', '#2A9D8F', '#EBF7F8', '#E63946'],
    bridges: [
      { trait: 'Jalur laut antar-pulau', traitDesc: 'Rute pelayaran tetap tersambung meski cuaca berubah.', patch: 'Mesh WireGuard Adaptif', patchDesc: 'Memulihkan terowongan terenkripsi otomatis saat IP berubah.', cfg: 'PersistentKeepalive = 25\nnet.ipv4.tcp_mtu_probing = 1' },
      { trait: 'Kemandirian saat topan', traitDesc: 'Pulau tetap hidup mandiri saat jalur laut tertutup.', patch: 'Antrean Sinkronisasi Tahan Putus', patchDesc: 'Menyimpan delta katalog lokal dan melanjutkannya tanpa konflik.', cfg: 'net.ipv4.tcp_retries2 = 8' },
      { trait: 'Efisiensi muatan kapal', traitDesc: 'Setiap pengiriman membawa muatan sepadat mungkin.', patch: 'Kompresi Aliran Zstd Adaptif', patchDesc: 'Menghemat bandwidth sinkronisasi metadata hingga 60%.', cfg: 'RADOVA_SYNC_COMPRESS=zstd:6' }
    ],
    monthly: [
      { tag: '2026.12', date: '2026-12-08', latest: true, kernel: '6.11.4', size: { x86_64: '2.10 GB', aarch64: '1.98 GB' }, sha: { x86_64: 'SHA256_OKINAWA_2026_12_X86_64', aarch64: 'SHA256_OKINAWA_2026_12_ARM64' }, note: 'Optimasi mesh WireGuard & kompresi delta.', bullets: ['Penghematan bandwidth sinkronisasi hingga 60%.', 'Pembaruan modul cabang luring.'] },
      { tag: '2026.11', date: '2026-11-06', latest: false, kernel: '6.11.2', size: { x86_64: '2.09 GB', aarch64: '1.97 GB' }, sha: { x86_64: 'SHA256_OKINAWA_2026_11_X86_64', aarch64: 'SHA256_OKINAWA_2026_11_ARM64' }, note: 'Stabilitas koneksi roaming & MTU probing.', bullets: ['Pemulihan tunnel lebih cepat saat ganti jaringan.', 'Pembaruan keyring GPG.'] },
      { tag: '2026.10', date: '2026-10-04', latest: false, kernel: '6.11.0', size: { x86_64: '2.08 GB', aarch64: '1.96 GB' }, sha: { x86_64: 'SHA256_OKINAWA_2026_10_X86_64', aarch64: 'SHA256_OKINAWA_2026_10_ARM64' }, note: 'Rilis fondasi Chapter 05 Maritime Edge.', bullets: ['Fondasi sinkronisasi cabang jarak jauh.', 'Integrasi 4 wallpaper 4K Okinawa.'] }
    ]
  },
  {
    id: 'sado', num: '06', code: 'CH.06', island: 'Sado', kanji: '佐渡',
    channel: 'specialized', badge: 'Specialized', coords: '38.0186° N · 138.3688° E',
    region: 'Laut Jepang (Niigata)', climate: 'Maritim Terisolasi', essence: 'Brankas terisolasi',
    focus: 'Brankas Arsip Air-Gapped & Keamanan Luring',
    summary: 'Edisi khusus tanpa koneksi jaringan luar bagi brankas arsip rahasia, manuskrip langka, dan kustodi kriptografi fisik.',
    heading: 'Brankas Terjaga di Tengah Laut Jepang.',
    para: 'Pulau Sado dahulu menyimpan tambang emas paling berharga bagi shogunat. Isolasi geografisnya menjadi lapisan perlindungan alami yang tak mudah ditembus dari luar.',
    trans: 'Menghapus total stack nirkabel dan mengunci brankas arsip dengan autentikasi perangkat keras fisik.',
    contrast: 'Terisolasi penuh tanpa modul Wi-Fi/Bluetooth.',
    svg: 'M140,34 L212,26 L236,56 L192,102 L226,154 L178,194 L112,182 L94,142 L134,104 L106,66 Z',
    palette: ['#1E1B18', '#9A7B2C', '#F6F3EB', '#A80D1E'],
    bridges: [
      { trait: 'Isolasi pulau tambang', traitDesc: 'Terpisah total dari jalur darat utama.', patch: 'Blokir Total Modul Nirkabel', patchDesc: 'Menghapus driver Wi-Fi dan Bluetooth langsung di tingkat kernel.', cfg: 'blacklist iwlwifi\nblacklist btusb\nblacklist bluetooth' },
      { trait: 'Segel brankas emas', traitDesc: 'Pembukaan brankas mensyaratkan kehadiran kunci fisik.', patch: 'Enkripsi LUKS2 + Kunci TPM', patchDesc: 'Memerlukan kunci fisik FIDO2/TPM untuk membuka partisi koleksi.', cfg: 'cryptsetup luksFormat --type luks2 --cipher aes-xts-plain64' },
      { trait: 'Pencatatan gerbang fisik', traitDesc: 'Setiap barang masuk dan keluar tercatat rapi.', patch: 'Audit USB Read-Only Ketat', patchDesc: 'Memblokir perangkat USB tak dikenal dan mencatat setiap akses.', cfg: 'USBGuard: ImplicitPolicyTarget=block' }
    ],
    monthly: [
      { tag: '2026.12', date: '2026-12-08', latest: true, kernel: '6.12.4', size: { x86_64: '1.86 GB', aarch64: '1.78 GB' }, sha: { x86_64: 'SHA256_SADO_2026_12_X86_64', aarch64: 'SHA256_SADO_2026_12_ARM64' }, note: 'Pengerasan USBGuard & profil air-gap.', bullets: ['Blokir otomatis perangkat USB tak terdaftar.', 'Pembaruan skrip audit LUKS2/TPM.'] },
      { tag: '2026.11', date: '2026-11-06', latest: false, kernel: '6.12.2', size: { x86_64: '1.85 GB', aarch64: '1.77 GB' }, sha: { x86_64: 'SHA256_SADO_2026_11_X86_64', aarch64: 'SHA256_SADO_2026_11_ARM64' }, note: 'Pembaruan verifikasi repositori luring.', bullets: ['Dukungan penuh bundle update via media optik.', 'Pembaruan keyring GPG.'] },
      { tag: '2026.10', date: '2026-10-04', latest: false, kernel: '6.12.0', size: { x86_64: '1.84 GB', aarch64: '1.76 GB' }, sha: { x86_64: 'SHA256_SADO_2026_10_X86_64', aarch64: 'SHA256_SADO_2026_10_ARM64' }, note: 'Rilis fondasi Chapter 06 Air-Gapped Vault.', bullets: ['Kernel tanpa modul nirkabel.', 'Integrasi 4 wallpaper 4K Sado.'] }
    ]
  },
  {
    id: 'awaji', num: '07', code: 'CH.07', island: 'Awaji', kanji: '淡路',
    channel: 'specialized', badge: 'Specialized', coords: '34.4320° N · 134.8920° E',
    region: 'Selat Akashi', climate: 'Pesisir Hangat', essence: 'Jembatan federasi',
    focus: 'Gerbang Jembatan & Federasi Lintas Protokol',
    summary: 'Menghubungkan sistem perpustakaan lawas dan repositori modern melalui gerbang protokol OAI-PMH, Z39.50, dan IIIF.',
    heading: 'Jembatan yang Menyatukan Dua Dunia.',
    para: 'Pulau Awaji menjadi tumpuan Jembatan Akashi Kaikyo yang menyatukan Honshu dan Shikoku. Perannya sebagai penghubung lintas wilayah telah berlangsung berabad-abad.',
    trans: 'Memungkinkan institusi memigrasikan katalog lawas ke standar web modern tanpa memutus akses.',
    contrast: 'Khusus gerbang protokol lintas sistem lawas & modern.',
    svg: 'M186,24 L208,58 L194,114 L152,164 L106,188 L88,162 L124,118 L146,72 Z',
    palette: ['#1E3A5F', '#4A6FA5', '#EFF4FA', '#C8102E'],
    bridges: [
      { trait: 'Bentang Jembatan Akashi', traitDesc: 'Menyalurkan arus lalu lintas besar tanpa hambatan.', patch: 'Reverse Proxy Zero-Copy', patchDesc: 'Meneruskan trafik API IIIF & OAI-PMH dengan peningkatan 52% req/s.', cfg: 'net.core.somaxconn = 8192\nnet.ipv4.tcp_fastopen = 3' },
      { trait: 'Jalur dua arah terpisah', traitDesc: 'Arus berbeda tidak saling mengganggu.', patch: 'Isolasi Namespace Protokol', patchDesc: 'Menjalankan adaptor protokol lawas di kontainer jaringan terisolasi.', cfg: 'PrivateNetwork=yes\nRestrictAddressFamilies=AF_INET AF_INET6' },
      { trait: 'Keseimbangan kabel gantung', traitDesc: 'Beban terdistribusi adil di sepanjang bentang.', patch: 'Rate-Limiter Harvester Cerdas', patchDesc: 'Menahan bot crawler agresif tanpa menghambat peneliti.', cfg: 'nft add rule inet filter input tcp dport 443 limit rate 120/second accept' }
    ],
    monthly: [
      { tag: '2026.12', date: '2026-12-08', latest: true, kernel: '6.12.4', size: { x86_64: '2.18 GB', aarch64: '2.06 GB' }, sha: { x86_64: 'SHA256_AWAJI_2026_12_X86_64', aarch64: 'SHA256_AWAJI_2026_12_ARM64' }, note: 'Optimasi proxy zero-copy & federasi IIIF.', bullets: ['Peningkatan throughput adaptor OAI-PMH/Z39.50.', 'Pembaruan aturan rate-limiter harvester.'] },
      { tag: '2026.11', date: '2026-11-06', latest: false, kernel: '6.12.2', size: { x86_64: '2.17 GB', aarch64: '2.05 GB' }, sha: { x86_64: 'SHA256_AWAJI_2026_11_X86_64', aarch64: 'SHA256_AWAJI_2026_11_ARM64' }, note: 'Isolasi namespace adaptor lawas.', bullets: ['Pembatasan keluarga alamat protokol.', 'Pembaruan keyring GPG.'] },
      { tag: '2026.10', date: '2026-10-04', latest: false, kernel: '6.12.0', size: { x86_64: '2.16 GB', aarch64: '2.04 GB' }, sha: { x86_64: 'SHA256_AWAJI_2026_10_X86_64', aarch64: 'SHA256_AWAJI_2026_10_ARM64' }, note: 'Rilis fondasi Chapter 07 Federation Gateway.', bullets: ['Bundel gerbang federasi repositori.', 'Integrasi 4 wallpaper 4K Awaji.'] }
    ]
  },
  {
    id: 'yakushima', num: '08', code: 'CH.08', island: 'Yakushima', kanji: '屋久島',
    channel: 'lts', badge: 'LTS', coords: '30.3586° N · 130.5285° E',
    region: 'Kagoshima Selatan', climate: 'Hutan Hujan Purba', essence: 'Preservasi milenial',
    focus: 'Preservasi Milenial & Kekebalan Bit-Rot',
    summary: 'Didedikasikan untuk penyimpanan jangka panjang puluhan tahun dengan deteksi dan pemulihan bit-rot otomatis.',
    heading: 'Pohon Cedar yang Melampaui Seribu Tahun.',
    para: 'Di Yakushima, pohon Jomon Sugi bertahan lebih dari dua ribu tahun di tengah hujan lebat. Ketahanannya berasal dari regenerasi perlahan yang menjaga inti kayu tetap utuh.',
    trans: 'Melindungi arsip digital dari kerusakan diam-diam (bit-rot) agar tetap terbaca utuh lintas generasi.',
    contrast: 'Prioritas utama pada integritas blok & anti bit-rot.',
    svg: 'M158,34 L218,56 L248,108 L224,166 L162,190 L102,168 L78,112 L104,58 Z',
    palette: ['#1D352B', '#4A6B5D', '#EEF4F1', '#A80D1E'],
    bridges: [
      { trait: 'Lingkaran tahun Jomon Sugi', traitDesc: 'Setiap zaman terekam permanen tanpa menimpa masa lalu.', patch: 'Snapshot Copy-on-Write Imutabel', patchDesc: 'Mengunci setiap generasi arsip sebagai snapshot read-only.', cfg: 'btrfs subvolume snapshot -r /vault /vault/.snapshots/2026-12' },
      { trait: 'Regenerasi hutan hujan', traitDesc: 'Ekosistem memperbaiki bagian rapuh sebelum menyebar.', patch: 'Scrubbing Bit-Rot Otomatis', patchDesc: 'Memeriksa checksum blok berkala dan memulihkan sektor rusak.', cfg: 'btrfs scrub start -Bd /vault' },
      { trait: 'Akar dalam di batu granit', traitDesc: 'Berpegang pada fondasi standar yang tak lekang waktu.', patch: 'Validasi Format Terbuka OAIS', patchDesc: 'Memvalidasi standar PDF/A, TIFF, dan FLAC sebelum masuk brankas.', cfg: 'RADOVA_INGEST_STRICT_OAIS=true' }
    ],
    monthly: [
      { tag: '2026.12', date: '2026-12-08', latest: true, kernel: '6.12.4', size: { x86_64: '2.36 GB', aarch64: '2.22 GB' }, sha: { x86_64: 'SHA256_YAKUSHIMA_2026_12_X86_64', aarch64: 'SHA256_YAKUSHIMA_2026_12_ARM64' }, note: 'Penjadwalan scrub bit-rot & validator OAIS.', bullets: ['Otomatisasi snapshot CoW bulanan.', 'Pembaruan validator PDF/A & TIFF.'] },
      { tag: '2026.11', date: '2026-11-06', latest: false, kernel: '6.12.2', size: { x86_64: '2.35 GB', aarch64: '2.21 GB' }, sha: { x86_64: 'SHA256_YAKUSHIMA_2026_11_X86_64', aarch64: 'SHA256_YAKUSHIMA_2026_11_ARM64' }, note: 'Stabilitas Btrfs/ZFS untuk array besar.', bullets: ['Optimasi pemulihan sektor rusak.', 'Pembaruan keyring GPG.'] },
      { tag: '2026.10', date: '2026-10-04', latest: false, kernel: '6.12.0', size: { x86_64: '2.34 GB', aarch64: '2.20 GB' }, sha: { x86_64: 'SHA256_YAKUSHIMA_2026_10_X86_64', aarch64: 'SHA256_YAKUSHIMA_2026_10_ARM64' }, note: 'Rilis fondasi Chapter 08 Preservation LTS.', bullets: ['Fondasi preservasi digital OAIS.', 'Integrasi 4 wallpaper 4K Yakushima.'] }
    ]
  },
  {
    id: 'miyajima', num: '09', code: 'CH.09', island: 'Miyajima', kanji: '宮島',
    channel: 'stable', badge: 'Stable', coords: '34.2730° N · 132.3198° E',
    region: 'Teluk Hiroshima', climate: 'Pesisir Pasang Surut', essence: 'Akar sistem imutabel',
    focus: 'Root Imutabel Mengapung & Rollback Atomik',
    summary: 'Memisahkan OS inti (read-only) dari data institusi sehingga pembaruan gagal dapat dikembalikan dalam satu reboot.',
    heading: 'Tetap Tegak Saat Pasang dan Surut.',
    para: 'Gerbang Torii Itsukushima tampak mengapung saat air pasang, namun berdiri kokoh di atas pondasinya sendiri tanpa goyah meski permukaan laut terus berubah.',
    trans: 'Membuat pembaruan bulanan bebas risiko karena kondisi stabil sebelumnya selalu siap dipulihkan secara atomik.',
    contrast: 'Menggunakan partisi A/B read-only untuk rollback instan.',
    svg: 'M198,26 L232,54 L208,116 L154,168 L108,192 L88,168 L114,122 L152,68 Z',
    palette: ['#1D2D44', '#748CAB', '#F4F3FA', '#C8102E'],
    bridges: [
      { trait: 'Pondasi kokoh Gerbang Torii', traitDesc: 'Struktur inti tetap utuh tak tersentuh perubahan air.', patch: 'Partisi /usr Read-Only A/B', patchDesc: 'Pembaruan ditulis ke slot pasif tanpa mengganggu sistem aktif.', cfg: 'mount -o remount,ro /usr' },
      { trait: 'Siklus pasang surut terukur', traitDesc: 'Peralihan berlangsung halus dan dapat diprediksi.', patch: 'Rollback Otomatis Saat Gagal', patchDesc: 'Bootloader kembali ke slot sehat jika health-check gagal.', cfg: 'BOOT_TRIES_LEFT=3\nRADOVA_ATOMIC_FALLBACK=1' },
      { trait: 'Batas suci pulau', traitDesc: 'Ruang sakral dipisahkan jelas dari lalu lintas harian.', patch: 'Pemisahan Ketat /var/lib/radova', patchDesc: 'Data arsip terpisah total dari siklus upgrade sistem operasi.', cfg: '/dev/mapper/radova-data /var/lib/radova xfs nodev,nosuid 0 2' }
    ],
    monthly: [
      { tag: '2026.12', date: '2026-12-08', latest: true, kernel: '6.12.4', size: { x86_64: '2.26 GB', aarch64: '2.14 GB' }, sha: { x86_64: 'SHA256_MIYAJIMA_2026_12_X86_64', aarch64: 'SHA256_MIYAJIMA_2026_12_ARM64' }, note: 'Penyempurnaan slot A/B & fallback bootloader.', bullets: ['Health-check boot lebih cepat sebelum kunci slot.', 'Pembaruan paket inti imutabel.'] },
      { tag: '2026.11', date: '2026-11-06', latest: false, kernel: '6.12.2', size: { x86_64: '2.25 GB', aarch64: '2.13 GB' }, sha: { x86_64: 'SHA256_MIYAJIMA_2026_11_X86_64', aarch64: 'SHA256_MIYAJIMA_2026_11_ARM64' }, note: 'Isolasi mount /var/lib/radova.', bullets: ['Pemisahan penuh partisi data dari OS.', 'Pembaruan keyring GPG.'] },
      { tag: '2026.10', date: '2026-10-04', latest: false, kernel: '6.12.0', size: { x86_64: '2.24 GB', aarch64: '2.12 GB' }, sha: { x86_64: 'SHA256_MIYAJIMA_2026_10_X86_64', aarch64: 'SHA256_MIYAJIMA_2026_10_ARM64' }, note: 'Rilis fondasi Chapter 09 Immutable Root.', bullets: ['Arsitektur pembaruan atomik A/B.', 'Integrasi 4 wallpaper 4K Miyajima.'] }
    ]
  },
  {
    id: 'naoshima', num: '10', code: 'CH.10', island: 'Naoshima', kanji: '直島',
    channel: 'specialized', badge: 'Specialized', coords: '34.4601° N · 133.9956° E',
    region: 'Laut Pedalaman Seto', climate: 'Cerah & Minimalis', essence: 'Akurasi warna kurasi',
    focus: 'Media Kuratorial & DAM Akurat Warna 10-Bit',
    summary: 'Disetel bagi museum dan galeri untuk digitalisasi lukisan, arsip foto, dan manajemen warna ICC 10-bit yang presisi.',
    heading: 'Ruang Sunyi bagi Cahaya dan Warna.',
    para: 'Naoshima dikenal sebagai pulau seni tempat arsitektur beton minimalis membiarkan cahaya alami menonjolkan detail karya tanpa distraksi visual sedikit pun.',
    trans: 'Menyediakan pipeline warna terkalibrasi dan akselerasi gambar gigapiksel langsung di dalam Coretez DAM.',
    contrast: 'Dioptimalkan untuk akurasi warna & koleksi visual resolusi tinggi.',
    svg: 'M148,32 L212,58 L234,116 L196,174 L132,188 L92,146 L104,84 Z',
    palette: ['#262626', '#737373', '#F5F5F4', '#EAB308'],
    bridges: [
      { trait: 'Cahaya alami Museum Chichu', traitDesc: 'Pencahayaan presisi menjaga keaslian pigmen karya.', patch: 'Pipeline Warna ICC 10-Bit Native', patchDesc: 'Mengaktifkan manajemen warna Wayland dengan akurasi Delta-E < 1.0.', cfg: 'RADOVA_COLOR_DEPTH=10\nCOLORD_AUTO_PROFILE=true' },
      { trait: 'Geometri presisi galeri', traitDesc: 'Setiap proporsi ruang diukur hingga milimeter.', patch: 'Akselerasi Tile TIFF Gigapiksel', patchDesc: 'Mempercepat pratinjau pindaian lukisan 600 DPI hingga 3.4×.', cfg: 'VIPS_CONCURRENCY=8\nVIPS_DISC_THRESHOLD=512m' },
      { trait: 'Ruang pamer bebas distraksi', traitDesc: 'Dinding netral membiarkan mata fokus pada objek.', patch: 'Profil Desktop Kuratorial Fokus', patchDesc: 'Menyediakan tema abu-abu 18% netral agar persepsi warna tidak bias.', cfg: 'RADOVA_THEME_NEUTRAL_CURATION=1' }
    ],
    monthly: [
      { tag: '2026.12', date: '2026-12-08', latest: true, kernel: '6.12.4', size: { x86_64: '2.68 GB', aarch64: '2.52 GB' }, sha: { x86_64: 'SHA256_NAOSHIMA_2026_12_X86_64', aarch64: 'SHA256_NAOSHIMA_2026_12_ARM64' }, note: 'Kalibrasi ICC 10-bit & akselerasi libvips.', bullets: ['Rendering tile TIFF 600 DPI 3.4× lebih cepat.', 'Pembaruan profil warna Coretez DAM.'] },
      { tag: '2026.11', date: '2026-11-06', latest: false, kernel: '6.12.2', size: { x86_64: '2.67 GB', aarch64: '2.51 GB' }, sha: { x86_64: 'SHA256_NAOSHIMA_2026_11_X86_64', aarch64: 'SHA256_NAOSHIMA_2026_11_ARM64' }, note: 'Dukungan kolorimeter USB & Wayland HDR.', bullets: ['Deteksi otomatis profil monitor kurasi.', 'Pembaruan keyring GPG.'] },
      { tag: '2026.10', date: '2026-10-04', latest: false, kernel: '6.12.0', size: { x86_64: '2.66 GB', aarch64: '2.50 GB' }, sha: { x86_64: 'SHA256_NAOSHIMA_2026_10_X86_64', aarch64: 'SHA256_NAOSHIMA_2026_10_ARM64' }, note: 'Rilis fondasi Chapter 10 Curatorial DAM.', bullets: ['Pipeline digitalisasi museum 10-bit.', 'Integrasi 4 wallpaper 4K Naoshima.'] }
    ]
  },
  {
    id: 'rishiri', num: '11', code: 'CH.11', island: 'Rishiri', kanji: '利尻',
    channel: 'specialized', badge: 'Specialized', coords: '45.1824° N · 141.2421° E',
    region: 'Hokkaido Paling Utara', climate: 'Alpin Subarktik', essence: 'Efisiensi daya ekstrem',
    focus: 'Telemetri Alpin & Komputasi Daya Ultra-Rendah',
    summary: 'Dibangun bagi papan ARM64 hemat daya, kiosk katalog OPAC, dan sensor suhu-kelembaban ruang arsip.',
    heading: 'Puncak Mandiri di Ujung Utara.',
    para: 'Rishiri menjulang sebagai kerucut vulkanik tunggal di utara Jepang. Hidup di pulau terpencil ini menuntut efisiensi sumber daya tanpa pemborosan sedikit pun.',
    trans: 'Menekan konsumsi listrik hingga di bawah 4 Watt agar terminal OPAC dan sensor ruang arsip berjalan tanpa kipas.',
    contrast: 'Super hemat daya (<4W) untuk perangkat mini ARM64.',
    svg: 'M160,26 L224,78 L236,144 L188,188 L128,186 L86,140 L98,78 Z',
    palette: ['#162436', '#4A6FA5', '#EDF4FA', '#C8102E'],
    bridges: [
      { trait: 'Efisiensi puncak terpencil', traitDesc: 'Setiap watt energi dimanfaatkan secara hemat.', patch: 'Kernel Tickless Hemat Daya', patchDesc: 'Mengurangi CPU wakeup saat idle sehingga daya turun di bawah 4W.', cfg: 'CONFIG_NO_HZ_FULL=y\nprocessor.max_cstate=9' },
      { trait: 'Kejernihan udara alpin', traitDesc: 'Sederhana, bersih, dan langsung pada fungsinya.', patch: 'Mode Kiosk OPAC Read-Only', patchDesc: 'Mengunci sesi terminal katalog publik agar bersih otomatis.', cfg: 'RADOVA_KIOSK_AUTO_RESET=180s' },
      { trait: 'Pemantauan cuaca gunung', traitDesc: 'Perubahan suhu dan kelembaban dipantau terus-menerus.', patch: 'Daemon Telemetri Ruang Arsip', patchDesc: 'Mencatat suhu dan kelembaban rak fisik langsung ke dasbor.', cfg: 'RADOVA_SENSOR_INTERVAL=60s' }
    ],
    monthly: [
      { tag: '2026.12', date: '2026-12-08', latest: true, kernel: '6.12.4', size: { x86_64: '1.12 GB', aarch64: '980 MB' }, sha: { x86_64: 'SHA256_RISHIRI_2026_12_X86_64', aarch64: 'SHA256_RISHIRI_2026_12_ARM64' }, note: 'Kernel tickless ARM64 & auto-reset kiosk.', bullets: ['Konsumsi daya idle turun di bawah 4W.', 'Pembaruan daemon sensor iklim arsip.'] },
      { tag: '2026.11', date: '2026-11-06', latest: false, kernel: '6.12.2', size: { x86_64: '1.11 GB', aarch64: '975 MB' }, sha: { x86_64: 'SHA256_RISHIRI_2026_11_X86_64', aarch64: 'SHA256_RISHIRI_2026_11_ARM64' }, note: 'Dukungan papan SBC ARM64 fanless.', bullets: ['Stabilisasi driver I2C sensor kelembaban.', 'Pembaruan keyring GPG.'] },
      { tag: '2026.10', date: '2026-10-04', latest: false, kernel: '6.12.0', size: { x86_64: '1.10 GB', aarch64: '970 MB' }, sha: { x86_64: 'SHA256_RISHIRI_2026_10_X86_64', aarch64: 'SHA256_RISHIRI_2026_10_ARM64' }, note: 'Rilis fondasi Chapter 11 Alpine Edge.', bullets: ['Profil kiosk OPAC & sensor ultra-hemat daya.', 'Integrasi 4 wallpaper 4K Rishiri.'] }
    ]
  },
  {
    id: 'tsushima', num: '12', code: 'CH.12', island: 'Tsushima', kanji: '対馬',
    channel: 'specialized', badge: 'Specialized', coords: '34.4167° N · 129.3333° E',
    region: 'Selat Korea (Nagasaki)', climate: 'Maritim Perbatasan', essence: 'Pos penjagaan ketat',
    focus: 'Firewall Zero-Trust Perbatasan & Audit Paket',
    summary: 'Berfungsi sebagai garda terdepan jaringan institusi dengan firewall default-deny dan inspeksi paket eBPF.',
    heading: 'Garda Terdepan di Selat Perbatasan.',
    para: 'Terletak di selat strategis antara Jepang dan Semenanjung Korea, Tsushima selama berabad-abad berperan sebagai pos penjagaan yang memverifikasi setiap kapal yang melintas.',
    trans: 'Memeriksa dan menyaring setiap paket di garis depan sebelum sempat menyentuh server arsip utama.',
    contrast: 'Dikhususkan sebagai gerbang keamanan jaringan zero-trust.',
    svg: 'M178,22 L206,42 L192,98 L168,148 L142,196 L114,186 L128,136 L146,84 L156,36 Z',
    palette: ['#111827', '#334155', '#F1F5F9', '#C8102E'],
    bridges: [
      { trait: 'Pos jaga selat Tsushima', traitDesc: 'Ancaman dihentikan jauh sebelum mencapai pelabuhan.', patch: 'Filter Paket eBPF XDP', patchDesc: 'Membuang paket berbahaya di lapisan driver NIC hingga 10M pps.', cfg: 'ip link set dev eth0 xdp obj radova_xdp.o sec xdp' },
      { trait: 'Pemeriksaan gerbang ketat', traitDesc: 'Hanya pihak berizin eksplisit yang boleh melintas.', patch: 'Kebijakan nftables Default-Deny', patchDesc: 'Menolak seluruh trafik kecuali port layanan institusi terdaftar.', cfg: 'table inet radova { chain input { policy drop; } }' },
      { trait: 'Catatan kapal lintas selat', traitDesc: 'Setiap pergerakan tercatat untuk audit cepat.', patch: 'Audit Aliran Jaringan Real-Time', patchDesc: 'Merekam anomali akses repositori dalam hitungan sub-milidetik.', cfg: 'net.netfilter.nf_conntrack_acct = 1' }
    ],
    monthly: [
      { tag: '2026.12', date: '2026-12-08', latest: true, kernel: '6.12.4', size: { x86_64: '1.64 GB', aarch64: '1.56 GB' }, sha: { x86_64: 'SHA256_TSUSHIMA_2026_12_X86_64', aarch64: 'SHA256_TSUSHIMA_2026_12_ARM64' }, note: 'Pembaruan filter eBPF XDP & aturan nftables.', bullets: ['Peningkatan mitigasi banjir paket di lapisan NIC.', 'Pembaruan telemetri aliran conntrack.'] },
      { tag: '2026.11', date: '2026-11-06', latest: false, kernel: '6.12.2', size: { x86_64: '1.63 GB', aarch64: '1.55 GB' }, sha: { x86_64: 'SHA256_TSUSHIMA_2026_11_X86_64', aarch64: 'SHA256_TSUSHIMA_2026_11_ARM64' }, note: 'Audit default-deny & profil NIC 10GbE.', bullets: ['Stabilitas XDP native pada driver Intel/Mellanox.', 'Pembaruan keyring GPG.'] },
      { tag: '2026.10', date: '2026-10-04', latest: false, kernel: '6.12.0', size: { x86_64: '1.62 GB', aarch64: '1.54 GB' }, sha: { x86_64: 'SHA256_TSUSHIMA_2026_10_X86_64', aarch64: 'SHA256_TSUSHIMA_2026_10_ARM64' }, note: 'Rilis fondasi Chapter 12 Perimeter Firewall.', bullets: ['Fondasi firewall zero-trust Tsushima.', 'Integrasi 4 wallpaper 4K Tsushima.'] }
    ]
  }
];