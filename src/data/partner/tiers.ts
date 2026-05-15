
let state = {
  autoUpgrade: true,
  tiers: [
    { name: "Bronze", threshold: 0, discount: 0, bonusRate: 0 },
    { name: "Silver", threshold: 1000, discount: 2, bonusRate: 0.5 },
    { name: "Gold", threshold: 5000, discount: 5, bonusRate: 1 },
    { name: "Platinum", threshold: 15000, discount: 10, bonusRate: 2 },
  ],
  distribution: [
    { name: "Bronze", count: 2100, percent: 43 },
    { name: "Silver", count: 1500, percent: 31 },
    { name: "Gold", count: 900, percent: 18 },
    { name: "Platinum", count: 320, percent: 8 },
  ],
  perks: { birthdayBonus: 100, anniversaryBonus: 150 },
}

export default state
