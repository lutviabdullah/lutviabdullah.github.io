<div align="center">

<!-- Header Wave · Pastel Pink -> Blush -> Lavender -->
<img src="https://capsule-render.vercel.app/api?type=waving&color=0:FADADD,55:FCEEF5,100:E6E0F8&height=190&section=header&text=Lutvi%20Abdullah&fontSize=44&fontColor=433A4D&fontAlignY=38&desc=Portfolio%20%C2%B7%20Data%20Analytics%20%C2%B7%20Health%20%26%20ESG%20%F0%9F%8D%93&descSize=16&descAlignY=58&descColor=6B5870" width="100%" alt="Lutvi Abdullah Header Banner"/>

<p>
  <strong>✨ Welcome to my pastel-toned portfolio hub!</strong><br/>
  <sub>Static portfolio site powered by GitHub Pages, structured JSON data, and automated Notion sync.</sub>
</p>

<!-- Quick Links -->
<p>
  <a href="https://lutviabdullah.github.io">
    <img src="https://img.shields.io/badge/Live_Portfolio-FADADD?style=for-the-badge&logo=githubpages&logoColor=433A4D" alt="Live Portfolio"/>
  </a>
  <a href="https://github.com/lutviabdullah/SQL">
    <img src="https://img.shields.io/badge/GitHub_SQL-E57373?style=for-the-badge&logo=postgresql&logoColor=FFFFFF" alt="GitHub SQL"/>
  </a>
  <a href="https://multidisciplinaryupi.vercel.app">
    <img src="https://img.shields.io/badge/Vercel_Portfolio-E6E0F8?style=for-the-badge&logo=vercel&logoColor=433A4D" alt="Vercel Portfolio"/>
  </a>
  <a href="https://sites.google.com/view/lutviabdullah">
    <img src="https://img.shields.io/badge/Google_Sites-D4ECFC?style=for-the-badge&logo=google&logoColor=433A4D" alt="Google Sites"/>
  </a>
  <a href="https://beacons.ai/lutviabdullah">
    <img src="https://img.shields.io/badge/Beacons-FCE7B2?style=for-the-badge&logo=linktree&logoColor=433A4D" alt="Beacons"/>
  </a>
  <a href="https://scholar.google.com/citations?user=Sfmie5YAAAAJ">
    <img src="https://img.shields.io/badge/Google_Scholar-C9F2E3?style=for-the-badge&logo=googlescholar&logoColor=433A4D" alt="Google Scholar"/>
  </a>
</p>

<img src="https://img.shields.io/badge/Theme-Pastel_Pink_%F0%9F%8D%93-FCEEF5?style=flat-square&labelColor=433A4D" alt="Theme"/>
<img src="https://img.shields.io/badge/Hosted_on-GitHub_Pages-FADADD?style=flat-square&labelColor=433A4D" alt="GitHub Pages"/>
<img src="https://img.shields.io/badge/Sync-Notion_Workflow-E6E0F8?style=flat-square&labelColor=433A4D" alt="Notion Sync"/>

</div>

---

## 🍓 About This Repo

Repository ini menyimpan source code untuk website portfolio **[lutviabdullah.github.io](https://lutviabdullah.github.io)**—menggabungkan frontend ringan (`HTML`, `CSS`, `JavaScript`) dengan data portfolio terpusat di `data/portfolio.json` dan pipeline sinkronisasi Notion otomatis.

> 💡 *Didesain dengan nuansa lembut **pastel pink, blush, lavender, dan aksen strawberry** agar tetap rapi, playful, dan nyaman dibaca.*

---

## 🎨 Pastel Pink Color Palette

Palet warna yang dipakai agar README dan tampilan visual portfolio terasa serasi:

| Role | Color Preview | Hex | Dipakai Untuk |
| :--- | :---: | :---: | :--- |
| **Blush Canvas** | ![#FCEEF5](https://img.shields.io/badge/Blush-FCEEF5-FCEEF5?style=flat-square&labelColor=433A4D) | `#FCEEF5` | Background banner & callout lembut |
| **Pastel Pink** | ![#FADADD](https://img.shields.io/badge/Pink-FADADD-FADADD?style=flat-square&labelColor=433A4D) | `#FADADD` | Badge utama & aksen section |
| **Petal Rose** | ![#F7C6D9](https://img.shields.io/badge/Rose-F7C6D9-F7C6D9?style=flat-square&labelColor=433A4D) | `#F7C6D9` | Highlight card & tabel heatmap |
| **Strawberry CTA** | ![#E57373](https://img.shields.io/badge/Berry-E57373-E57373?style=flat-square&labelColor=433A4D) | `#E57373` | Tombol aksi utama (`GitHub - SQL`) |
| **Soft Lavender** | ![#E6E0F8](https://img.shields.io/badge/Lavender-E6E0F8-E6E0F8?style=flat-square&labelColor=433A4D) | `#E6E0F8` | Aksen sekunder & gradien header |
| **Baby Blue** | ![#D4ECFC](https://img.shields.io/badge/Blue-D4ECFC-D4ECFC?style=flat-square&labelColor=433A4D) | `#D4ECFC` | Kategori data & link pendukung |
| **Mint Cream** | ![#C9F2E3](https://img.shields.io/badge/Mint-C9F2E3-C9F2E3?style=flat-square&labelColor=433A4D) | `#C9F2E3` | Status automation & riset |
| **Butter Yellow** | ![#FCE7B2](https://img.shields.io/badge/Butter-FCE7B2-FCE7B2?style=flat-square&labelColor=433A4D) | `#FCE7B2` | Highlight metrik & tautan cepat |
| **Plum Text** | ![#433A4D](https://img.shields.io/badge/Text-433A4D-433A4D?style=flat-square&labelColor=FCEEF5) | `#433A4D` | Warna teks utama agar kontras tetap aman |

---

## 🌸 Architecture & Sync Flow

Alur sinkronisasi dari Notion ke GitHub Pages berdasarkan komponen di repository:

```mermaid
flowchart LR
    A["📝 Notion Workspace"] --> B["☁️ Cloudflare Worker<br/>notion-sync-worker.js"]
    B --> C["⚙️ GitHub Actions<br/>sync-notion.yml"]
    C --> D["🧩 Sync Script<br/>scripts/sync-notion.mjs"]
    D --> E["📦 Portfolio Data<br/>data/portfolio.json"]
    E --> F["🌷 Static Site<br/>index.html · styles.css · script.js"]

    classDef pink fill:#FADADD,stroke:#E57373,stroke-width:1.5px,color:#433A4D
    classDef blush fill:#FCEEF5,stroke:#F7C6D9,stroke-width:1.5px,color:#433A4D
    classDef lavender fill:#E6E0F8,stroke:#B8A8E8,stroke-width:1.5px,color:#433A4D
    classDef blue fill:#D4ECFC,stroke:#8CC5EA,stroke-width:1.5px,color:#433A4D
    classDef mint fill:#C9F2E3,stroke:#76C7AC,stroke-width:1.5px,color:#433A4D
    classDef butter fill:#FCE7B2,stroke:#E5BF6D,stroke-width:1.5px,color:#433A4D

    class A blush
    class B blue
    class C mint
    class D butter
    class E lavender
    class F pink
```

---

## 🎀 Featured Showcase

### 📊 E-Commerce Sales Funnel · PostgreSQL × Looker Studio

> **Repo terkait:** [`lutviabdullah/SQL`](https://github.com/lutviabdullah/SQL)  
> *Funnel analysis dari Page View sampai Purchase dengan visual pastel interaktif.*

<!-- Setelah upload dashboard_preview.png ke folder assets/ atau root repo, hapus komentar di bawah:
<p align="center">
  <img src="./dashboard_preview.png" alt="E-Commerce Sales Funnel Dashboard Preview" width="90%" />
</p>
-->

| Metric | Value | Note |
| :--- | :---: | :--- |
| **Total Visitors** | `5,000` | Unique users pada tahap *Page View* |
| **Conversion Rate** | `16.52%` | Konversi keseluruhan *View → Purchase* |
| **Total Revenue** | `$88.0K` | Total pendapatan dari `826` transaksi |
| **AOV** | `$107` | Average Order Value |
| **Avg. Journey** | `13.47` | Rata-rata perjalanan interaksi user |

<details>
<summary><b>🍓 Lihat Key Takeaways Funnel</b></summary>

1. **Funnel Bottleneck:** Drop terbesar terjadi di `View → Cart (-69%)`, sementara `Payment → Purchase` tetap kuat (`91.88%`).
2. **Channel Performance:** `email` punya conversion rate tertinggi (`33.91%`), `organic` memimpin volume (`343` orders), dan `paid_ads` paling efektif menutup cart (`56.98%`).
3. **Growth Opportunity:** `social` (`6.93%`) sebenarnya cukup baik saat checkout (`51.00% cart → buy`)—prioritas utamanya ada di perbaikan hook dan landing page untuk menaikkan `View → Cart (13.59%)`.

</details>

---

## 🗂️ Repository Structure

```text
lutviabdullah.github.io/
├── .github/
│   └── workflows/
│       └── sync-notion.yml            # GitHub Actions workflow untuk sync Notion
├── cloudflare-worker/
│   └── notion-sync-worker.js          # Worker endpoint penghubung Notion sync
├── data/
│   └── portfolio.json                 # Data portfolio terstruktur
├── scripts/
│   └── sync-notion.mjs                # Script update data/portfolio.json
├── index.html                         # Markup utama portfolio
├── styles.css                         # Styling & layout
├── script.js                          # Interaktivitas frontend
└── README.md                          # Dokumentasi pastel pink ini 🍓
```

---

## 🛠️ Tech Stack

<p>
  <img src="https://img.shields.io/badge/HTML5-FADADD?style=flat-square&logo=html5&logoColor=433A4D" alt="HTML5"/>
  <img src="https://img.shields.io/badge/CSS3-E6E0F8?style=flat-square&logo=css3&logoColor=433A4D" alt="CSS3"/>
  <img src="https://img.shields.io/badge/JavaScript-FCE7B2?style=flat-square&logo=javascript&logoColor=433A4D" alt="JavaScript"/>
  <img src="https://img.shields.io/badge/Notion_Sync-F7C6D9?style=flat-square&logo=notion&logoColor=433A4D" alt="Notion"/>
  <img src="https://img.shields.io/badge/Cloudflare_Workers-D4ECFC?style=flat-square&logo=cloudflareworkers&logoColor=433A4D" alt="Cloudflare Workers"/>
  <img src="https://img.shields.io/badge/GitHub_Actions-C9F2E3?style=flat-square&logo=githubactions&logoColor=433A4D" alt="GitHub Actions"/>
  <img src="https://img.shields.io/badge/GitHub_Pages-FCEEF5?style=flat-square&logo=github&logoColor=433A4D" alt="GitHub Pages"/>
</p>

---

## ✨ Highlighted Projects

| Project | Focus | Link / Stack |
| :--- | :--- | :--- |
| **Nutrio** | Nutrition & sustainability platform (SEAMEO RECFON 2026 Top 30 Finalist) | [Live App](https://nutrioappsux-34xa.vercel.app) |
| **E-Commerce Sales Funnel** | Funnel & channel conversion analytics | [GitHub SQL](https://github.com/lutviabdullah/SQL) · PostgreSQL · Looker Studio |
| **Clinic & Pharmacy Dashboard** | Inventory management web app | FastAPI · Vue 3 Composition API |
| **Cognitive Neuroscience & ML** | Predictive coding / EEG & behavioral epidemiology | R |
| **Smart Hospital Ward & I-MEALTH** | Health telemetry IoT prototypes | ESP32 · MicroPython · Wokwi |

---

<details>
<summary><b>🌷 Quick Local Preview</b></summary>

Karena ini situs statis (`index.html`, `styles.css`, `script.js`), jalankan server lokal dari root folder repo:

```bash
git clone [https://github.com/lutviabdullah/lutviabdullah.github.io.git](https://github.com/lutviabdullah/lutviabdullah.github.io.git)
cd lutviabdullah.github.io
python3 -m http.server 8000
```

Lalu buka `http://localhost:8000` di browser.

</details>

---

<div align="center">

<sub>Made with 🍓, pastel pink vibes, and lots of data by <b><a href="https://github.com/lutviabdullah">Lutvi Abdullah</a></b></sub>

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:E6E0F8,50:FCEEF5,100:FADADD&height=110&section=footer" width="100%" alt="Footer Wave"/>

</div>
