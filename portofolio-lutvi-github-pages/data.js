import { local, locale } from './locale.js';

export const months = local(
  ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'],
  ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
);
const revenue = [64, 57, 72, 68, 75, 80, 66, 91, 84, 112, 103, 134];
const orders = [520, 478, 562, 551, 603, 690, 558, 718, 680, 829, 775, 960];
const number = new Intl.NumberFormat(locale, { maximumFractionDigits: 1 });
export const formatNumber = (value) => number.format(value);
export const rupiah = (value) => 'Rp' + formatNumber(value);
const percent = (part, total) => formatNumber(100 * part / total) + '%';

export const salesRows = months.map((_, i) => [
  '2025-' + String(i + 1).padStart(2, '0'), revenue[i] * 1_000_000, orders[i]
]);
const healthRows = [
  ['Puskesmas A', 240, 186], ['Puskesmas B', 190, 104], ['Puskesmas C', 280, 231],
  ['Puskesmas D', 160, 110], ['Puskesmas E', 210, 148], ['Puskesmas F', 130, 71]
];
const wasteRows = [
  [local('Pekan 1', 'Week 1'), 420, 126], [local('Pekan 2', 'Week 2'), 408, 142], [local('Pekan 3', 'Week 3'), 399, 146],
  [local('Pekan 4', 'Week 4'), 376, 155], [local('Pekan 5', 'Week 5'), 372, 171], [local('Pekan 6', 'Week 6'), 350, 182]
];
const feedbackRows = [
  [local('Akses platform', 'Platform access'), 130, 78], [local('Materi', 'Materials'), 100, 85], [local('Jadwal', 'Schedule'), 88, 57], [local('Pendampingan', 'Support'), 112, 94]
];

export const sumColumn = (rows, column) => rows.reduce((sum, row) => sum + row[column], 0);
const ratios = (rows) => rows.map((row) => 100 * row[2] / row[1]);
const wasteStart = ratios(wasteRows)[0];
const wasteEnd = ratios(wasteRows).at(-1);

export const projects = [
  {
    id: 'penjualan-ecommerce', filter: 'E-commerce', category: 'E-commerce', title: local('Performa Penjualan E-commerce', 'E-commerce Sales Performance'),
    description: local('Telusuri tren pendapatan, volume pesanan, dan nilai rata-rata per pesanan.', 'Explore trends in revenue, order volume, and average order value.'),
    tools: ['SQL', 'Power BI'], theme: ['#203822', '#c7ef8c'], visual: 'line', values: revenue,
    columns: local(['Bulan', 'Pendapatan (Rp)', 'Pesanan'], ['Month', 'Revenue (Rp)', 'Orders']), fields: ['bulan', 'pendapatan_rp', 'pesanan'], rows: salesRows,
    highlight: local('Desember mencatat pendapatan tertinggi, sebesar ', 'December recorded the highest revenue at ') + rupiah(Math.max(...revenue)) + local(' juta.', ' million.'),
    question: local('Apakah periode dengan jumlah pesanan tertinggi juga menghasilkan pendapatan terbesar?', 'Did the period with the most orders also generate the most revenue?'),
    method: local('Bandingkan jumlah pesanan dan pendapatan per bulan. Bagi pendapatan total dengan jumlah pesanan untuk menghitung nilai rata-rata per pesanan pada periode terpilih.', 'Compare order volume and revenue by month. Divide total revenue by order volume to calculate average order value for the selected period.'),
    decision: local('Tinjau stok dan kapasitas pemenuhan pesanan menjelang akhir tahun. Gunakan data beberapa tahun untuk menguji apakah lonjakan tersebut benar-benar musiman.', 'Review inventory and fulfillment capacity ahead of year-end. Use several years of data to test whether the spike is seasonal.'),
  },
  {
    id: 'cakupan-skrining', filter: 'health', category: local('Kesehatan', 'Health'), title: local('Cakupan Skrining Kesehatan', 'Health Screening Coverage'),
    description: local('Bandingkan proporsi warga yang telah mengikuti skrining di enam puskesmas.', 'Compare screening coverage across six community health centers.'),
    tools: ['R', 'Excel'], theme: ['#17382f', '#86e3c6'], visual: 'bars', values: ratios(healthRows),
    columns: local(['Lokasi', 'Sasaran', 'Sudah skrining'], ['Location', 'Target population', 'Screened']), fields: ['lokasi', 'sasaran', 'sudah_skrining'], rows: healthRows,
    highlight: local('Cakupan gabungan ', 'Overall coverage was ') + percent(sumColumn(healthRows, 2), sumColumn(healthRows, 1)) + local(' dari ', ' across a target population of ') + formatNumber(sumColumn(healthRows, 1)) + local(' orang sasaran.', ' people.'),
    question: local('Puskesmas mana yang memiliki cakupan skrining terendah?', 'Which community health centers had the lowest screening coverage?'),
    method: local('Bagi jumlah orang yang telah menjalani skrining dengan jumlah sasaran di setiap puskesmas. Hitung cakupan gabungan dari total kedua kolom.', 'Divide the number screened by the target population at each center. Use the column totals to calculate overall coverage.'),
    decision: local('Puskesmas F dan B memiliki cakupan terendah. Telusuri kendala akses dan jadwal layanan di dua lokasi tersebut sebelum menambah kegiatan penjangkauan.', 'Centers F and B had the lowest coverage. Investigate access and scheduling barriers at both sites before expanding outreach.'),
  },
  {
    id: 'sampah-retail', filter: 'sustainability', category: local('Keberlanjutan', 'Sustainability'), title: local('Pengalihan Sampah Ritel', 'Retail Waste Diversion'),
    description: local('Ukur perubahan porsi sampah yang dialihkan ke pengomposan atau daur ulang.', 'Measure changes in the share of waste diverted to composting or recycling.'),
    tools: ['Python', 'Tableau'], theme: ['#33361d', '#e4e591'], visual: 'area', values: ratios(wasteRows),
    columns: local(['Periode', 'Total sampah (kg)', 'Dialihkan (kg)'], ['Period', 'Total waste (kg)', 'Diverted waste (kg)']), fields: ['periode', 'total_kg', 'dialihkan_kg'], rows: wasteRows,
    highlight: local('Tingkat pengalihan naik dari ', 'Waste diversion rose from ') + formatNumber(wasteStart) + local('% ke ', '% to ') + formatNumber(wasteEnd) + local('% dalam enam pekan.', '% over six weeks.'),
    question: local('Apakah porsi sampah yang dialihkan dari pembuangan akhir meningkat selama periode pemilahan?', 'Did the share of waste diverted from disposal increase during the sorting period?'),
    method: local('Bagi berat sampah yang dikomposkan atau didaur ulang dengan total sampah setiap pekan. Pantau berat total agar perubahan persentase dapat dibaca dalam konteks.', 'Divide the weight of composted or recycled waste by total weekly waste. Track the total weight to put percentage changes in context.'),
    decision: local('Lanjutkan pencatatan per jenis sampah dan per gerai untuk menilai apakah perubahan berlangsung konsisten.', 'Continue tracking waste by type and store to see whether the change holds over time.'),
  },
  {
    id: 'layanan-program', filter: 'policy', category: local('Kebijakan', 'Policy'), title: local('Evaluasi Layanan Program', 'Program Service Evaluation'),
    description: local('Temukan aspek layanan dengan proporsi penilaian positif terendah.', 'Find the areas of the program with the lowest share of positive feedback.'),
    tools: ['SQL', 'Excel'], theme: ['#2b2e3a', '#b7c3f4'], visual: 'horizontal', values: ratios(feedbackRows),
    columns: local(['Aspek', 'Respons', 'Respons positif'], ['Area', 'Responses', 'Positive responses']), fields: ['aspek', 'respons', 'respons_positif'], rows: feedbackRows,
    highlight: local('Akses platform punya proporsi respons positif terendah, sebesar ', 'Platform access had the lowest share of positive responses at ') + percent(feedbackRows[0][2], feedbackRows[0][1]) + '.',
    question: local('Aspek mana yang perlu ditinjau lebih dulu sebelum program diperluas?', 'Which areas should be reviewed first before expanding the program?'),
    method: local('Bandingkan proporsi respons positif per aspek dan periksa jumlah responsnya. Satu orang bisa menilai lebih dari satu aspek.', 'Compare the share of positive feedback and the total number of responses for each area. A participant can rate more than one area.'),
    decision: local('Kaji komentar tentang akses platform dan jadwal untuk membedakan kendala teknis dari kendala waktu.', 'Review comments on platform access and scheduling to distinguish technical barriers from timing constraints.'),
  }
];
