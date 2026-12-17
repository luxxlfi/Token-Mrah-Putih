const items = [
  "TMPToken", "TMPGenesis", "TMPCharter", "TMPVesting", "InvestorRoundVault", "TreasuryVault", "RewardPool",
  "RewardDistributor", "Airdrop", "StakingTier", "RedeemBurn", "CardModule", "PartnerRegistry",
  "AccountPassport", "GovernanceVote", "BurnVault", "ModuleRegistry", "MigrationGateway",
];

/** Baris 18 nama kontrak berjalan tanpa putus. Animasi CSS murni, berhenti saat hover. */
export default function Marquee() {
  return (
    <div className="marquee border-y border-line bg-white/60 py-4" aria-hidden>
      <div className="track flex w-max items-center gap-10 whitespace-nowrap">
        {[...items, ...items].map((it, i) => (
          <span key={i} className="flex items-center gap-10 font-mono text-sm text-ink-soft">
            {it}
            <span className="h-1.5 w-1.5 rounded-full bg-merah-300" />
          </span>
        ))}
      </div>
    </div>
  );
}
