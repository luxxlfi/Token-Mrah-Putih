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



export const totalSupply = 300;
export const distributionNotes = [
  "Seluruh 300 M diterima TMPGenesis saat token dibuat, lalu dibagikan sesuai Tabel 10 dalam satu transaksi.",
  "Setelah distribusi, deployer tidak punya kuasa apa pun. Token belum beredar karena semua alokasi masih terkunci di kontrak.",
];
export const vestingNotes = [
  "Tanggal TGE diusulkan Safe lewat timelock dan terkunci selamanya setelah 72 jam. Semua jadwal dihitung dari tanggal itu (1 bulan = 365/12 hari).",
  "Siapa pun boleh memanggil release() pada vesting, dan token selalu mengalir ke penerimanya.",
  "Investor yang menandatangani perjanjian setelah tanggal mulai rondenya tetap mendapat vesting penuh sejak tanda tangan, tidak dipendekkan.",
];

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
  { icon: "lock", title: "Tanpa mint, owner, pause, blacklist, fee, proxy", text: "Token intinya adalah ERC-20 murni dengan burn dan permit. Pasokan 300 miliar tidak akan pernah bertambah." },
  { icon: "id", title: "Deployer tidak memegang peran apa pun", text: "Setelah distribusi genesis selesai, kunci deployer tidak punya kuasa. Ini diverifikasi otomatis pasca-deploy." },
  { icon: "clock", title: "Setiap perubahan terlihat 72 jam sebelumnya", text: "Pendaftaran modul, parameter, dan alokasi treasury harus lewat Safe lalu timelock. Siapa pun bisa memantau antrean." },
  { icon: "shield", title: "Guardian hanya bisa menekan saklar mati", text: "Saat darurat satu modul bisa dijeda seketika, tetapi dana pengguna yang sudah jatuh tempo tetap bisa ditarik." },
  { icon: "layers", title: "Kunci backend dibatasi plafon dan kuota", text: "Publisher, quote signer, dan attester tidak bisa membagikan lebih dari anggaran epoch atau kuota bulanan, dan bisa diganti kapan saja." },
  { icon: "trend", title: "Emisi hanya bisa turun", text: "Jadwal 25 → 4 miliar per tahun dikunci di kontrak. Governance boleh menurunkan satu tingkat, kenaikan tidak mungkin." },
];

export const testing = [
  { icon: "check", value: "1.652", label: "tes otomatis lulus, 0 gagal" },
  { icon: "layers", value: "46", label: "suite: unit, serangan, fuzz, invariant, integrasi" },
  { icon: "doc", value: "103 / 0", label: "pemeriksaan pasca-deploy pada gladi testnet" },
  { icon: "chain", value: "26", label: "transaksi untuk memasang seluruh sistem" },
];
export const upgradeSteps = [
  "Tulis V2 dengan moduleId sama",
  "Audit, hash laporan wajib",
  "Safe usulkan registerModule",
  "Publik melihat 72 jam",
  "V2 aktif, modul lain ikut",
  "V1 pensiun, notifikasi ≥ 30 hari",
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
export type AllocationPart = {
  name: string;
  amount: number; // miliar TMP
  storage: string; // kontrak/tempat penyimpanan (Rangkuman, Tabel 10 kolom "Disimpan di")
  color: string;
};
export type AllocationGroup = {
  key: "reward" | "tradable" | "dev";
  label: string; // huruf blok di Tabel 10 whitepaper
  name: string;
  amount: number; // miliar TMP
  color: string;
  text: string;
  parts: AllocationPart[];
};

export const allocationGroups: AllocationGroup[] = [
  {
    key: "reward",
    label: "A",
    name: "Pool reward",
    amount: 140,
    color: "#c62828",
    text: "Membayar atensi dan loyalitas penonton, kreator, dan mitra selama sepuluh tahun. Emisi hanya bisa turun.",
    parts: [
      { name: "Emisi atensi", amount: 125, storage: "RewardPool", color: "#c62828" },
      { name: "Airdrop", amount: 12, storage: "Airdrop", color: "#e05252" },
      { name: "Hibah", amount: 3, storage: "TMPVesting (hibah)", color: "#f08a8a" },
    ],
  },
  {
    key: "tradable",
    label: "B",
    name: "Diperdagangkan",
    amount: 100,
    color: "#7c8da1",
    text: "Likuiditas, ronde investor, penjualan publik lewat pedagang berizin, dan cadangan treasury.",
    parts: [
      { name: "Kolam likuiditas peluncuran", amount: 10, storage: "Safe likuiditas", color: "#94a3b8" },
      { name: "Investor ronde 1", amount: 20, storage: "InvestorRoundVault", color: "#64748b" },
      { name: "Investor ronde 2", amount: 6, storage: "InvestorRoundVault", color: "#64748b" },
      { name: "Investor ronde 3", amount: 4, storage: "InvestorRoundVault", color: "#64748b" },
      { name: "Penjualan publik", amount: 15, storage: "TMPVesting", color: "#7c8da1" },
      { name: "Likuiditas bursa", amount: 10, storage: "TMPVesting", color: "#aab6c6" },
      { name: "Treasury", amount: 35, storage: "TreasuryVault", color: "#475569" },
    ],
  },
  {
    key: "dev",
    label: "C",
    name: "Pengembang",
    amount: 60,
    color: "#5e0b0b",
    text: "Tim dan cadangan perusahaan. Cliff 12 bulan, lalu linear 48 bulan, tidak dapat dipercepat oleh siapa pun.",
    parts: [{ name: "Pengembang", amount: 60, storage: "TMPVesting per developer", color: "#5e0b0b" }],
  },
];

export const tokenFacts = [
  { label: "Nama token", value: "Token Merah Putih", icon: "cube" },
  { label: "Blockchain", value: "BNB Smart Chain", icon: "chain" },
  { label: "Standar", value: "BEP-20", icon: "badge" },
  { label: "Desimal", value: "18", icon: "coins" },
  { label: "Pasokan maksimum", value: "300.000.000.000 TMP", icon: "star" },
] as const;
