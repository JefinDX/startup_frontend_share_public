
let billingStore = {
  plan: "Pro",
  renewsAt: new Date(Date.now() + 1000 * 60 * 60 * 24 * 25).toISOString(),
  autoRenew: true,
  invoices: [
    {
      id: "inv_001",
      date: new Date(Date.now() - 1000 * 60 * 60 * 24 * 30).toISOString(),
      amount: 49,
      currency: "USD",
      status: "Paid",
    },
    {
      id: "inv_002",
      date: new Date(Date.now() - 1000 * 60 * 60 * 24 * 60).toISOString(),
      amount: 49,
      currency: "USD",
      status: "Paid",
    },
  ],
  history: [
    {
      id: "pay_001",
      date: new Date(Date.now() - 1000 * 60 * 60 * 24 * 30).toISOString(),
      method: "Card",
      amount: 49,
      currency: "USD",
      status: "Succeeded",
    },
    {
      id: "pay_002",
      date: new Date(Date.now() - 1000 * 60 * 60 * 24 * 60).toISOString(),
      method: "Card",
      amount: 49,
      currency: "USD",
      status: "Succeeded",
    },
  ],
}

export default billingStore
