
const insigts = {
  repeatCustomers: [
    {
      id: "c1",
      name: "Aisha Khan",
      score: 0.87,
      lastPurchase: (new Date(Date.now() - 1000 * 60 * 60 * 24 * 10)).toISOString(),
    },
    {
      id: "c2",
      name: "Leo Martinez",
      score: 0.79,
      lastPurchase: (new Date(Date.now() - 1000 * 60 * 60 * 24 * 10)).toISOString(),
    },
  ],
  reengage: [
    { id: "c3", name: "Mina Patel", daysInactive: 32 },
    { id: "c4", name: "Tom Nguyen", daysInactive: 45 },
  ],
  recommendations: [
    { segment: "New signups", offer: "10% off first order", reason: "Increase first-purchase conversion" },
    { segment: "High-value", offer: "Double points weekend", reason: "Boost loyalty engagement" },
  ],
  reminders: [
    "50 customers inactive for 30+ days",
    "Campaign CTR decreased 8% WoW",
    "Tier Gold churn risk increased in last 14 days",
  ],
}

export default insigts

