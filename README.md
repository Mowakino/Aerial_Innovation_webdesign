# JCI - Aerial Innovation Platform

Sebuah website multi-halaman yang menghadirkan platform untuk drone profesional, forum komunitas, dan toko online. Dirancang dengan teknologi modern dan UI futuristik.

---

## 📋 Daftar Isi
1. [Gambaran Umum](#gambaran-umum)
2. [Teknologi](#teknologi)
3. [Struktur Proyek](#struktur-proyek)
4. [Fitur Utama](#fitur-utama)
5. [Referensi Aset](#referensi-aset)
6. [Panduan Penggunaan](#panduan-penggunaan)
7. [Struktur File](#struktur-file)

---

## 🎯 Gambaran Umum

**JCI (Aerial Innovation)** adalah platform web komprehensif untuk:
- **Katalog Produk**: Menampilkan 5 drone terbaik dengan spesifikasi lengkap
- **Forum Komunitas**: Tempat pengguna berbagi tips, trik, dan diskusi teknis
- **Toko Online**: Fitur checkout untuk membeli produk melalui berbagai saluran
- **Halaman Kontak**: Form kontak dengan validasi lengkap untuk customer support

Aplikasi ini dibangun dengan arsitektur **multi-halaman (SPA style)** tanpa backend, menggunakan **JavaScript vanilla** untuk interaktivitas dan komponen yang dapat digunakan kembali.

---

## 🛠 Teknologi

### Frontend Stack
| Teknologi | Versi | Tujuan |
|-----------|-------|--------|
| HTML5 | - | Struktur semantik |
| CSS3 | - | Styling & animasi |
| JavaScript (Vanilla) | ES6+ | Interaktivitas & logika |
| Google Fonts | - | Typography (Orbitron, Exo 2) |

### Fitur Teknis
- **Responsive Design** — Mobile-first dengan breakpoints di 768px
- **CSS Variables** — Tema warna terpusat (primary-dark, primary-blue, accent-purple)
- **Gradient & Animations** — Efek glow, float, dan fade-in untuk UX modern
- **Client-side Routing** — Navigasi antar halaman via URL parameters
- **Intersection Observer** — Infinite scroll di forum
- **Local Storage Ready** — Struktur siap untuk persisten data (future enhancement)

---

## 📁 Struktur Proyek

```
jci/
├── home.html                  # Halaman beranda utama
├── products.html              # Katalog produk 
├── forum.html                 # Forum komunitas
├── forum-post.html            # Detail diskusi
├── store.html                 # Toko & checkout 
├── contact.html               # Form kontak
│
├── css/
│   ├── home.css               # Styling halaman home 
│   ├── navbar.footer.css      # Header & footer styles 
│   ├── products.css           # Styling katalog produk
│   ├── forum.css              # Styling forum
│   ├── forum-post.css         # Styling detail post
│   ├── store.css              # Styling store
│   └── contact.css            # Styling form kontak
│
├── js/
│   ├── components.js          # Navbar & footer components (injected via JS)
│   ├── products.js            # Logic katalog + modal
│   ├── forum.js               # Logic forum 
│   ├── forum-post.js          # Logic detail post
│   ├── store.js               # Logic toko & checkout
│   └── contact.js             # Validasi form & submission
│
└──  assets/                    # Folder untuk aset lokal

```

---

## ✨ Fitur Utama

### 1. **Home (Halaman Beranda)**
- Hero section dengan value proposition
- Showcase 5 produk unggulan dengan quick action
- Section "Innovation & Awards" dengan statistik
- Responsive grid layout
- CTA buttons ke products & store pages

### 2. **Products (Katalog Produk)**
- Grid katalog 5 drone (SkyVision X7, AerialPro Series, Rescue R1, AgriScout, Inspector V)
- **Filter by Category**: All, Flagship, Professional, Search & Rescue, Agriculture, Inspection
- **Search Real-time**: Cari berdasarkan nama, fitur, atau tag
- **Modal Quick View**: Preview spesifikasi lengkap (harga, fitur, waktu terbang)
- **"Buy Now" dari Modal**: Navigate ke store dengan product ID via query param (`?product=id`)

### 3. **Forum (Komunitas)**
- **5 Post Kategori**: Cinema, Rescue, Agriculture, Inspection, General
- **Sort Options**: Newest, Popular (by likes)
- **Search Posts**: Cari berdasarkan judul atau deskripsi
- **Infinite Scroll**: Auto-load post saat scroll ke bawah
- **Modal Preview**: Lihat ringkas post sebelum buka halaman penuh
- **Badges Pengguna**: Official, Verified, User badges

### 4. **Forum Post (Detail Diskusi)**
- Tampilan lengkap post dengan image, title, author, views, likes
- **Like Counter**: Fungsi like yang interactive
- **Reply Section**: User bisa reply dengan form input
- **Related Metadata**: Author role, post time, view count

### 5. **Store (Toko Online)**
- **Dynamic Product Display**: Menerima product ID via URL (`?product=skyvision-x7`)
- **Checkout Modal**: Form checkout dengan fields (Nama, Email, Alamat, Payment Method)
- **Multiple Payment Methods**: Credit Card, Bank Transfer, Cash on Delivery
- **Partner Store Options**: Menampilkan platform penjualan (e-commerce partners)

### 6. **Contact (Formulir Kontak)**
- **Form Fields**:
  - Nama (text)
  - Email (email validation)
  - Nomor Telepon (numeric validation)
  - Subjek (text)
  - Pesan (textarea)
  - Kategori (select)
- **Validasi JS** (tanpa regex):
  - Tidak boleh kosong
  - Email format check
  - Phone numeric only
  - Min length checks
- **Success Message**: Feedback visual setelah submit
- **Premium UI**: Gradient backgrounds, glow effects, smooth animations

### 7. **Components (Injected via JavaScript)**
- **Navbar**: Logo, nav links, scroll effect (header.scrolled class)
- **Footer**: 5 sektor (Products, Solutions, Support, Company) + social links + copyright
- **Centralized Management**: Edit navbar/footer di `js/components.js` → semua halaman update otomatis

---

## 🖼 Referensi Aset

### Sumber Gambar (Pexels - Free Stock Photos)
| Produk/Post | URL |
|-------------|-----|
| AgriScout A2 (Forum Cinema) | `https://images.pexels.com/photos/343238/pexels-photo-343238.jpeg?auto=compress&cs=tinysrgb&w=900` |
| Rescue R1 (Forum Rescue) | `https://images.pexels.com/photos/3019403/pexels-photo-3019403.jpeg?auto=compress&cs=tinysrgb&w=900` |
| AgriScout (Forum Agriculture) | `https://images.pexels.com/photos/11602798/pexels-photo-11602798.jpeg?auto=compress&cs=tinysrgb&w=900` |
| Inspector V (Forum Inspection) | `https://www.pexels.com/photo/close-up-photography-of-a-drone-mini-2-11829001/` |
| General Accessories (Forum General) | `https://images.pexels.com/photos/2797273/pexels-photo-2797273.jpeg?auto=compress&cs=tinysrgb&w=900` |

**Sumber Data Brand**:
- Brand assets & referensi warna: `brandfetch.com`
- Gambar stok gratis: `pexels.com`

### Tipografi (Google Fonts)
- **Headings**: `Orbitron` (400, 700, 900 weights) — futuristik, modern
- **Body**: `Exo 2` (300, 400, 500, 600, 700 weights) — clean, readable

### Palet Warna (CSS Variables)
```css
--primary-dark:      #0a0a0a   /* Background utama */
--primary-blue:      #00d4ff   /* Accent utama, hover */
--accent-cyan:       #00ffff   /* Highlight sekunder */
--accent-purple:     #8b5cf6   /* Gradient secondary */
--text-light:        #ffffff   /* Text primary */
--text-gray:         #a0a0a0   /* Text secondary */
--gradient-primary:  linear-gradient(135deg, #00d4ff 0%, #8b5cf6 100%)
--shadow-glow:       0 0 30px rgba(0, 212, 255, 0.3)
```

---

## 🚀 Panduan Penggunaan

### Cara Membuka Aplikasi
1. **Local Testing (File System)**:
   - Buka `home.html` di browser (atau `index.html` jika ada)
   - Gunakan file explorer atau drag-drop ke browser
   - **Catatan**: Beberapa fitur mungkin terbatas di `file://` protocol

2. **Local Server (Recommended)**:
   ```bash
   # Jika punya Python
   python -m http.server 8000
   
   # Jika punya Node.js
   npx http-server
   
   # Jika punya PHP
   php -S localhost:8000
   ```
   Kemudian buka `http://localhost:8000/home.html`

### Navigasi Antar Halaman

**Menu Navbar** (tersedia di semua halaman):
- **Home** → `home.html` (landing page)
- **Products** → `products.html` (katalog)
- **Forum** → `forum.html` (diskusi komunitas)
- **Contact** → `contact.html` (form kontak)

**Direct Navigation via URL**:
```
/products.html                    # Katalog semua produk
/products.html?product=skyvision-x7  # Highlight produk tertentu
/store.html?product=rescue-r1     # Toko dengan produk dipilih
/forum.html                       # Forum dengan filter
/forum-post.html?id=p1            # Detail post tertentu
```

### Interaksi User

**Products Page**:
- Ketik di search box untuk filter real-time
- Klik chip category untuk filter by kategori
- Klik card → Modal buka
- Klik "Buy Now" di modal → Go to store dengan product ID

**Forum Page**:
- Klik chip filter untuk kategori
- Ketik di search untuk cari post
- Pilih sorting (Newest/Popular)
- Scroll ke bawah → Auto-load lebih banyak post
- Klik card → Modal preview
- Klik "View Full Discussion" → Ke forum-post.html dengan post ID

**Forum Post Page**:
- Lihat diskusi lengkap
- Klik tombol hati untuk like (counter berubah)
- Ketik reply di input box, klik reply → Reply ditambah

**Contact Page**:
- Isi form dengan validasi real-time
- Error message muncul jika ada field invalid
- Submit → Success message dengan data dihapus

---

## 📊 Struktur Data

### Products Array (di `js/products.js`)
```javascript
{
  id: 'skyvision-x7',
  name: 'SkyVision X7',
  tag: 'Flagship',
  price: 2499,
  img: 'https://...',
  desc: 'Advanced cinematography drone...',
  specs: ['4K 60fps', '...'],
  flight: '28 min'
}
```

### Posts Array (di `js/forum.js` & `js/forum-post.js`)
```javascript
{
  id: 'p1',
  title: 'Best camera setting...',
  cat: 'cinema',  // cinema|rescue|agriculture|inspection|general
  author: 'Rico',
  role: 'verified',  // verified|official|user
  img: 'https://...',
  desc: 'Anyone have recommended...',
  likes: 63,
  views: 209,
  time: '2d ago',
  replies: [{author: 'Liam', text: 'Try D-Log profile...'}]
}
```

---

## 🔧 Maintenance & Development

### Menambah Produk Baru
1. Edit `js/products.js` → tambah object ke array `drones`
2. Update aset gambar di Pexels atau hosting lokal
3. Halaman otomatis akan render produk baru

### Menambah Forum Post
1. Edit `js/forum.js` (untuk listing) & `js/forum-post.js` (untuk detail)
2. Tambah object ke array `posts`
3. Gambar harus tersedia di URL yang sama

### Update Navbar/Footer
1. Edit `js/components.js` → function `getNavbar()` atau `getFooter()`
2. Perubahan otomatis reflect ke semua 6 halaman

### Styling Konsisten
- Gunakan CSS variables dari `css/navbar.footer.css` & `css/home.css`
- Jangan hardcode warna — gunakan `var(--primary-blue)` dll
- Responsive breakpoint utama: 768px (`@media (max-width: 768px)`)

---

## 📝 Catatan Penting

### Limitations (Saat Ini)
- ❌ Tidak ada backend/database — semua data static di JavaScript
- ❌ Form kontak tidak submit ke server (hanya validasi client-side)
- ❌ Tidak ada user authentication/login
- ❌ Data tidak persistent across sessions

### Future Enhancements
- ✅ Koneksi ke REST API backend
- ✅ Database untuk products, posts, users
- ✅ User authentication & profiles
- ✅ Real form submission
- ✅ Image upload & management
- ✅ Payment gateway integration
- ✅ Comment moderation system

---

## 📞 Support & Kontak

Untuk pertanyaan atau feedback terkait aplikasi JCI:
- **Email**: contact@jci-innovation.com (via Contact page)
- **Forum**: Diskusikan di Community Forum page

---

## 📜 Lisensi & Attribution

### Assets
- **Gambar**: Dari [Pexels.com](https://pexels.com) - Free stock photos
- **Brand References**: [BrandFetch.com](https://brandfetch.com)
- **Fonts**: Google Fonts - Orbitron & Exo 2 (Open Source)

### Attributions
- Design & Development: JCI Development Team
- Icons & SVGs: Custom inline (no external dependencies)

---

**Versi**: 1.0  
**Last Updated**: December 2025  
**Status**: Active Development
