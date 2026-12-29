# FLOW-ANIMATION — Roadmap

Daftar rencana pengembangan berikutnya yang belum dikerjakan.

---

## A. Deploy & Hosting

- [ ] **Deploy Static ke Cloudflare Pages**: Publikasi langsung dari repo GitHub (`npm run build` → `dist/`) dengan HTTPS gratis, domain kustom, dan auto-deploy lintas OS tanpa server backend.

---

## B. Pengembangan Map Baru (Selesai ✅)

Map yang sudah tersedia saat ini: **17 map standar** (`darat`, `gunung`, `ladang`, `laut`, `padang`, `pesisir`, `salju`, `sirkuit`, `udara`, `pelabuhan_kontainer`, `gunung_berapi`, `kota_cyberpunk`, `gurun_ngarai`, `kota_terbengkalai`, `kota_mini`, `taman_dino`, `mega_ramp`) dan **4 map kids** (`kebun_traktor`, `pantai_pesawat`, `parade_warna`, `tanjakan_bola`).

### 1. Aksi, Truk & Roblox Battle
- [x] **Pelabuhan Kontainer** *(Prioritas)* — Tumpukan kontainer warna-warni membentuk labirin perang Roblox, crane tinggi, dermaga laut, plus jalur truk trailer angkut barang.
- [x] **Gunung Berapi / Kawah Lava** *(Prioritas)* — Jembatan batu di atas sungai lava, bebatuan tajam untuk cover tembak, dan arena Boss Raksasa dengan kontras merah-oranye kuat untuk thumbnail.
- [x] **Kota Cyberpunk / Neon Malam** *(Prioritas)* — Jalanan aspal basah, gedung tinggi bercahaya neon, jembatan layang, serta gang sempit untuk kejar-kejaran gank motor dan duel Roblox malam hari.
- [x] **Gurun Ngarai / Tambang Batu** — Tebing merah tinggi ala Grand Canyon, terowongan tambang, dan jembatan kayu sempit untuk konvoi truk dump, excavator, serta tabrakan beruntun.
- [x] **Kota Terbengkalai (Apocalypse / Jembatan Runtuh)** — Mobil rongsokan berjejer, barricade beton, dan jalan tol retak untuk mode Wave/Survival melawan monster dan rival.

### 2. Edukasi Anak & Viral Shorts
- [x] **Kota Mini / Kompleks Sekolah** — Jalanan rapi lengkap dengan zebra cross, rambu lalu lintas, sekolah, rumah sakit, pemadam, dan car wash untuk belajar rambu, profesi, serta cerita kendaraan penyelamat.
- [x] **Taman Dino / Hutan Prasejarah** — Pohon raksasa, air terjun, fosil/batu besar, serta hewan/dino besar untuk kuis *"Find It!"* atau kejar-kejaran mobil off-road.
- [x] **Arena Bola Raksasa / Perosotan Pelangi (Mega Ramp)** — Jalur lompat ekstrem panjang, gawang/rintangan warna, dan bola raksasa untuk konten Shorts *satisfying*.

---

## C. Karakter, Kendaraan & Mode Perang Baru (Berjalan)

- [x] **5 Karakter Utama + Senjata & Kekuatan Unik** — Semua 5 karakter di tab `KARAKTER` bisa jadi `★ Utama` / `◆ Ke-2` di `Mode Tempur`: **Ninja Katana** (`ninja_unit`, koreografi lompat-bacok combo 3 jurus + tebasan X-cross cyan + postur tegak), **RoboCop Cyber** (`robot_unit`, armor polisi cyber + **Meriam Laser Plasma**), **Superhero Petir** (`citizen`, jubah merah + **Palu Petir Super** emas), **Karakter Roblox** (`roblox_avatar`, **Bazoka Blok**), dan **Monster Raksasa** (`monster_titan`, **Palu Magma Titan & Semburan Lava**). Tombol pintas `Pakai Roblox Utama` / `Pakai Ninja` sudah dibersihkan karena semua karakter & mobil otomatis siap jadi pemeran utama.
- [ ] **Mode *Vehicle Battle* (Perang Mobil, Truk & Tank)** — *(Fondasi aktif ✅: `Mode Tempur` sudah terbuka untuk semua kendaraan/truk/karakter lengkap dengan roda berputar, peluncuran wave/zone/batch, dan HUD senjata masing-masing.)* Sisa: turret otomatis di atap, tabrakan mental (*ramming damage*), **Demolition Derby**, dan **Convoy Escape** dikejar Boss/Gank.
- [x] **Boss Dengan *Skill* Khusus** — Boss punya serangan *telegraph* **ground slam & sweep lane**, ayunan **Palu Magma Titan**, lemparan bola lava terarah, plus skill **panggil 2 pasukan mini** otomatis saat HP turun ≤ 50%.
- [ ] **Mode *Ninja vs Roblox* / *Melee Duel*** — Pertarungan jarak dekat dengan efek *parry* (pedang beradu + percikan + *slow-mo* tipis) dan *dash* kilat.
- [x] **Kendaraan Tempur Baru (Tank Mini & Truk Monster)** — **Tank Mini** (`tank_mini`, meriam lapis baja `tank_cannon`) dan **Truk Monster** (`monster_truck`, roda raksasa + gelombang kejut `monster_crush`) sudah aktif di tab `KENDARAAN` & `Mode Tempur`. Sisa opsional: Bumerang/Shuriken Neon & Laser Genggam.

---

## D. Format Shorts Viral (Non-Perang)

- [ ] **Tantangan *"1 Mobil vs 100 Rintangan"*** — Jalur lurus panjang berisi susunan domino, kaca pecah, bola raksasa, tong meledak, atau jurang yang di-*generate* acak dalam 1 klik (*satisfying*).
- [ ] **Mode *Police Chase* (Kejar-Kejaran Polisi)** — Mobil sport kabur ugal-ugalan melewati map sementara 3–5 mobil polisi mengejar dengan sirine aktif hingga berhasil mengepung.
- [ ] **Balapan *Elimination Race*** — 6–8 mobil/karakter balapan melewati rintangan; tiap 10 detik posisi paling belakang meledak/tereliminasi sampai tersisa 1 juara.
- [ ] **Simulator *Bridge Test* (Uji Kekuatan Jembatan)** — Truk dump/monster melewati jembatan goyang/kayu; makin berat muatannya makin goyang hingga ambruk dramatis.

---

## E. Edukasi Anak Interaktif Next-Level

- [ ] **Tebak Bayangan (*Shadow Quiz*)** — Menampilkan siluet kendaraan/hewan/huruf besar selama 3 detik dengan *countdown* detak suara, lalu lampu sorot menyala + suara jawabannya.
- [ ] **Mode *Build the Vehicle* (Rakit Kendaraan)** — Roda, bodi, bak truk, dan sirine jatuh dari langit satu per satu menempel menjadi 1 kendaraan utuh sambil menyebut nama bagiannya.
- [ ] **Traffic Light Simulator (Belajar Rambu)** — Lampu merah/kuning/hijau otomatis di persimpangan; kendaraan berhenti rapi saat merah dan jalan saat hijau lengkap dengan suara edukasi.

---

## F. Otomasi Kreator

- [ ] **Auto-Cut & Highlight Reel** — Setelah sesi main/battle selesai, sistem otomatis memilih 3 momen paling seru (KO/ledakan terbesar) lalu menggabungkannya jadi 1 klip pendek siap upload.
- [ ] **Auto-Title, Deskripsi & Hashtag Pack** — Setiap selesai rekam Shorts/YT, otomatis ikut mengunduh file `.txt` berisi ide judul viral, deskripsi, dan hashtag sesuai mode/map/karakter yang baru direkam.
- [x] **Modifikasi Auto-Thumbnail → Mode *VS Thumbnail* 1 Klik** — Fitur Auto-Thumbnail yang sudah ada ditingkatkan dengan tombol **`VS Split`** 1 klik (layout diagonal biru vs merah + sambaran petir emas + emblem **`VS`** + tangkap frame kiri/kanan terpisah + nama kubu & judul otomatis).


