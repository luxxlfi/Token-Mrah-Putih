/**
 * Semua teks dan angka landing page dikumpulkan di sini.
 * Nanti, ketika panel admin dibuat, file ini diganti dengan data dari database
 * tanpa perlu mengubah komponen tampilan.
 *
 * Satuan: "M" = miliar TMP (pasokan total 300 miliar).
 */

export const site = {
  name: "Token Merah Putih",
  ticker: "TMP",
  network: "BNB Smart Chain (BEP-20)",
  tagline: "Token utilitas dengan inti yang beku dan modul yang bisa tumbuh.",
  description:
    "TMP adalah token BEP-20 berpasokan tetap 300 miliar. Token intinya tidak bisa dicetak ulang, dijeda, atau diganti kodenya. Semua fitur berjalan di modul berversi yang diatur lewat multisig dan timelock 72 jam.",
  status: {
    label: "Status saat ini",
    value: "Kode selesai dan teruji internal. Gladi testnet lulus. Belum diaudit eksternal, belum di-deploy ke jaringan publik.",
    updatedAt: "3 Desember 2026",
  },
  links: {
    whitepaper: "#dokumen",
    github: "#",
    telegram: "#",
    x: "#",
    explorer: "https://testnet.bscscan.com",
  },
  contractAddress: null as string | null, // diisi setelah deploy
};

export const navItems = [
  { label: "Tentang", href: "#tentang" },
  { label: "Tokenomics", href: "#tokenomics" },
  { label: "Cara Kerja", href: "#cara-kerja" },
  { label: "Keamanan", href: "#keamanan" },
  { label: "Roadmap", href: "#roadmap" },
  { label: "FAQ", href: "#faq" },
];

export const heroStats = [
  { value: "300 M", label: "pasokan tetap TMP" },
  { value: "0", label: "fungsi mint / owner / proxy" },
  { value: "72 jam", label: "timelock setiap aksi tata kelola" },
  { value: "18", label: "smart contract" },
];

export const principles = [
  {
    title: "Inti beku",
    badge: "tidak bisa diubah",
    text: "Token, genesis, dan Piagam dikunci selamanya. Tidak ada pemilik, tidak ada cara mencetak token baru, tidak ada proxy.",
    items: ["TMPToken", "TMPGenesis", "TMPCharter"],
  },
  {
    title: "Pemegang dana immutable",
    badge: "tidak bisa diubah",
    text: "Vesting, vault investor, treasury, kas emisi, dan penampung bakar berjalan sesuai jadwal yang tidak bisa dipercepat siapa pun.",
    items: ["TMPVesting", "InvestorRoundVault ×3", "TreasuryVault", "RewardPool", "BurnVault"],
  },
  {
    title: "Modul berversi",
    badge: "bisa diganti versi baru",
    text: "Fitur utilitas hidup di modul terpisah. Versi baru dipasang di alamat baru setelah audit, lewat timelock, dan publik melihatnya 72 jam sebelumnya.",
    items: ["RewardDistributor", "Airdrop", "StakingTier", "RedeemBurn", "CardModule", "PartnerRegistry", "AccountPassport", "GovernanceVote"],
  },
  {
    title: "Tata kelola",
    badge: "Safe + timelock",
    text: "Gnosis Safe 4-dari-7 hanya bisa mengusulkan. TimelockController 72 jam yang mengeksekusi. Guardian hanya bisa menjeda modul, tidak bisa memindahkan dana.",
    items: ["Gnosis Safe 4-dari-7", "TimelockController 72 jam", "Guardian"],
  },
];

export type Allocation = {
  name: string;
  amount: number; // miliar TMP
  color: string;
  note: string;
};

export const allocations: Allocation[] = [
  { name: "Emisi atensi", amount: 125, color: "#B91C1C", note: "RewardPool, dibagikan 10 tahun" },
  { name: "Pengembang", amount: 60, color: "#7F1D1D", note: "Vesting mulai bulan 12, linear 48 bulan" },
  { name: "Treasury", amount: 35, color: "#DC2626", note: "Hanya keluar lewat timelock untuk 3 tujuan" },
  { name: "Investor (3 ronde)", amount: 30, color: "#EF4444", note: "20 / 6 / 4 M, vesting per ronde" },
  { name: "Penjualan publik", amount: 15, color: "#F87171", note: "Linear 12 bulan sejak TGE" },
  { name: "Airdrop", amount: 12, color: "#FCA5A5", note: "3 musim, 4 lapis kunci" },
  { name: "Likuiditas peluncuran", amount: 10, color: "#9F1239", note: "Kolam DEX saat TGE, LP dikunci" },
  { name: "Likuiditas bursa", amount: 10, color: "#BE123C", note: "5 M bulan 3 + 5 M bulan 12" },
  { name: "Hibah", amount: 3, color: "#FDA4AF", note: "Mulai bulan 6, linear 24 bulan" },
];

export const totalSupply = 300;

export const vesting = [
  { bucket: "Pengembang 60 M", start: "bulan 12", pattern: "linear 48 bulan (1,25 M/bulan)", end: "bulan 60" },
  { bucket: "Investor R1 20 M", start: "TGE", pattern: "linear 24 bulan", end: "bulan 24" },
  { bucket: "Investor R2 6 M", start: "bulan 4", pattern: "linear 18 bulan", end: "bulan 22" },
  { bucket: "Investor R3 4 M", start: "bulan 13", pattern: "linear 12 bulan", end: "bulan 25" },
  { bucket: "Penjualan publik 15 M", start: "TGE", pattern: "linear 12 bulan", end: "bulan 12" },
  { bucket: "Likuiditas bursa 10 M", start: "bulan 3", pattern: "5 M di bulan 3 + 5 M di bulan 12", end: "bulan 12" },
  { bucket: "Hibah 3 M", start: "bulan 6", pattern: "linear 24 bulan (+ jalur wajib stake)", end: "bulan 30" },
  { bucket: "Treasury 35 M", start: "—", pattern: "tidak dilepas otomatis; hanya lewat timelock", end: "—" },
];

export const emissionSchedule = [25, 21, 18, 15, 13, 10, 9, 6, 4, 4]; // miliar TMP per tahun

export const utilities = [
  {
    title: "Reward atensi",
    text: "Setiap epoch (harian di tahun 1, mingguan setelahnya) backend menerbitkan Merkle root. Ada tinjauan 7 hari untuk membatalkan fraud, lalu masa klaim 90 hari. Sisa yang tidak diklaim dibakar.",
    icon: "spark",
  },
  {
    title: "Buyback & bakar",
    text: "25% pendapatan iklan dipakai buyback di pedagang berizin. Hasilnya: 55% ke kas reward, 25% dibakar, 20% jadi likuiditas milik protokol.",
    icon: "flame",
  },
  {
    title: "Staking & tier",
    text: "Kunci 3 / 12 / 36 bulan memberi bobot ×1 / ×2 / ×4 poin. Tier Warga, Penggerak, Pelopor, Tokoh memberi akses dan hak suara, bukan bunga. Penarikan setelah jatuh tempo tidak bisa dijeda siapa pun.",
    icon: "layers",
  },
  {
    title: "Penebusan benefit & kartu",
    text: "Backend menandatangani kutipan EIP-712, kontrak membakar 100% token, benefit dipenuhi di luar rantai oleh pihak berizin. Tidak ada token yang berpindah ke PT atau merchant.",
    icon: "ticket",
  },
  {
    title: "Registri mitra",
    text: "Mitra lintas industri mengunci jaminan TMP, dikurasi, menerbitkan katalog benefit. Sanksi berarti jaminan dibakar, bukan diambil.",
    icon: "handshake",
  },
  {
    title: "Paspor akun",
    text: "Token soulbound setelah KYC: Skor Kepercayaan 5 dimensi dan lencana permanen. Skor meluruh bila akun ditinggal. Tier tidak bisa dibeli.",
    icon: "id",
  },
];

export const securityPoints = [
  { title: "Tanpa mint, owner, pause, blacklist, fee, proxy", text: "Token intinya adalah ERC-20 murni dengan burn dan permit. Pasokan 300 miliar tidak akan pernah bertambah." },
  { title: "Deployer tidak memegang peran apa pun", text: "Setelah distribusi genesis selesai, kunci deployer tidak punya kuasa. Ini diverifikasi otomatis pasca-deploy." },
  { title: "Setiap perubahan terlihat 72 jam sebelumnya", text: "Pendaftaran modul, parameter, dan alokasi treasury harus lewat Safe lalu timelock. Siapa pun bisa memantau antrean." },
  { title: "Guardian hanya bisa menekan saklar mati", text: "Saat darurat satu modul bisa dijeda seketika, tetapi dana pengguna yang sudah jatuh tempo tetap bisa ditarik." },
  { title: "Kunci backend dibatasi plafon dan kuota", text: "Publisher, quote signer, dan attester tidak bisa membagikan lebih dari anggaran epoch atau kuota bulanan, dan bisa diganti kapan saja." },
  { title: "Emisi hanya bisa turun", text: "Jadwal 25 → 4 miliar per tahun dikunci di kontrak. Governance boleh menurunkan satu tingkat, kenaikan tidak mungkin." },
];

export const testing = [
  { value: "1.652", label: "tes otomatis lulus, 0 gagal" },
  { value: "46", label: "suite: unit, serangan, fuzz, invariant, integrasi" },
  { value: "103 / 0", label: "pemeriksaan pasca-deploy pada gladi testnet" },
  { value: "26", label: "transaksi untuk memasang seluruh sistem" },
];

export type RoadmapStatus = "selesai" | "berjalan" | "rencana";

export const roadmap: { stage: string; title: string; text: string; status: RoadmapStatus }[] = [
  { stage: "Tahap 1", title: "Whitepaper Draft v1.0", text: "Desain token, alokasi, kalender vesting, dan Piagam 7 butir.", status: "selesai" },
  { stage: "Tahap 2", title: "Devnet", text: "18 kontrak ditulis dan diuji internal. 1.652 tes lulus, review adversarial, fuzz dan invariant.", status: "selesai" },
  { stage: "Gladi", title: "Gladi testnet lokal", text: "Deploy 26 transaksi dan 5 aksi governance di chain lokal identik BSC testnet. Panduan diuji ulang kata per kata.", status: "selesai" },
  { stage: "Tahap 3", title: "Testnet tertutup", text: "Deploy ke BSC Testnet, 500–2.000 pengguna terpilih, 30 hari tanpa bug kritis.", status: "berjalan" },
  { stage: "Tahap 4", title: "Testnet publik", text: "Terbuka untuk umum, program bug bounty, dashboard beta.", status: "rencana" },
  { stage: "Tahap 5", title: "Audit & pengerasan", text: "Dua audit eksternal independen. Semua temuan kritis dan tinggi ditutup.", status: "rencana" },
  { stage: "Tahap 6", title: "Mainnet dorman", text: "Kontrak dipasang di BNB Smart Chain tanpa token beredar. TGE dijadwalkan lewat timelock.", status: "rencana" },
];

export const faq = [
  {
    q: "Apakah TMP alat pembayaran?",
    a: "Bukan. Penebusan benefit dan isi kartu membakar token, lalu benefit atau saldo Rupiah diselesaikan oleh pihak berizin di luar rantai. Tidak ada token yang dikirim ke PT, mitra, atau merchant.",
  },
  {
    q: "Bisakah pasokan TMP bertambah?",
    a: "Tidak. Kontrak token tidak punya fungsi mint, tidak punya pemilik, dan tidak memakai proxy. Pasokan 300 miliar dibuat sekali saat genesis dan hanya bisa berkurang lewat pembakaran.",
  },
  {
    q: "Kalau tidak ada proxy, bagaimana sistemnya di-upgrade?",
    a: "Lewat modul berversi. Versi baru dipasang di alamat baru, diaudit, lalu didaftarkan ke ModuleRegistry melalui Safe dan timelock 72 jam. Token dan kontrak pemegang dana tidak pernah berubah.",
  },
  {
    q: "Siapa yang mengendalikan parameter sistem?",
    a: "Gnosis Safe 4-dari-7 mengusulkan, TimelockController mengeksekusi setelah 72 jam. Guardian hanya bisa menjeda modul saat darurat dan tidak bisa memindahkan dana.",
  },
  {
    q: "Kapan token mulai beredar?",
    a: "Belum dijadwalkan. Urutannya: testnet tertutup, testnet publik, dua audit eksternal, mainnet dorman, lalu TGE ditetapkan lewat timelock. Tidak ada penjualan sebelum itu.",
  },
  {
    q: "Apa itu Hari Bakar 17 Agustus?",
    a: "Token yang terkumpul di BurnVault (lantai 25% buyback, 10% laba bersih, token investor tak terjual) dibakar secara publik setiap 17 Agustus WIB. Siapa pun boleh memicunya.",
  },
];

export const documents = [
  { title: "Whitepaper TMP Draft v1.0", text: "Dokumen utama: visi, alokasi, kalender vesting, tata kelola.", href: "#", badge: "PDF" },
  { title: "Rangkuman progres smart contract", text: "Status kode, alur kerja 12 alur, konsep upgrade, persiapan testnet.", href: "#", badge: "PDF" },
  { title: "Spesifikasi teknis", text: "Arsitektur 18 kontrak, peran, parameter yang bisa diatur.", href: "#", badge: "Docs" },
];

/** Pengelompokan Tabel 10 (140 / 100 / 60) untuk kartu "Alokasi Token". */
export type AllocationGroup = {
  key: "reward" | "tradable" | "dev";
  name: string;
  amount: number; // miliar TMP
  color: string;
  text: string;
  parts: { name: string; amount: number; color: string }[];
};

export const allocationGroups: AllocationGroup[] = [
  {
    key: "reward",
    name: "Pool Reward",
    amount: 140,
    color: "#c62828",
    text: "Reward atensi, airdrop, dan hibah untuk komunitas serta kreator.",
    parts: [
      { name: "Emisi atensi", amount: 125, color: "#c62828" },
      { name: "Airdrop", amount: 12, color: "#e05252" },
      { name: "Hibah", amount: 3, color: "#f08a8a" },
    ],
  },
  {
    key: "tradable",
    name: "Alokasi Tradable",
    amount: 100,
    color: "#7c8da1",
    text: "Peredaran publik: investor, penjualan publik, likuiditas, dan treasury.",
    parts: [
      { name: "Treasury", amount: 35, color: "#475569" },
      { name: "Investor (3 ronde)", amount: 30, color: "#64748b" },
      { name: "Penjualan publik", amount: 15, color: "#7c8da1" },
      { name: "Likuiditas peluncuran", amount: 10, color: "#94a3b8" },
      { name: "Likuiditas bursa", amount: 10, color: "#aab6c6" },
    ],
  },
  {
    key: "dev",
    name: "Alokasi Pengembang",
    amount: 60,
    color: "#5e0b0b",
    text: "Vesting 48 bulan mulai bulan ke-12 untuk pengembangan jangka panjang.",
    parts: [{ name: "Pengembang", amount: 60, color: "#5e0b0b" }],
  },
];

export const tokenFacts = [
  { label: "Nama token", value: "Token Merah Putih", icon: "cube" },
  { label: "Blockchain", value: "BNB Smart Chain", icon: "chain" },
  { label: "Standar", value: "BEP-20", icon: "badge" },
  { label: "Desimal", value: "18", icon: "coins" },
  { label: "Pasokan maksimum", value: "300.000.000.000 TMP", icon: "star" },
] as const;
