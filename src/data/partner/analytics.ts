const analytics = {
  acquisitionTrend: [
    { label: "Week 1", newCustomers: 120 },
    { label: "Week 2", newCustomers: 160 },
    { label: "Week 3", newCustomers: 140 },
    { label: "Week 4", newCustomers: 190 },
  ],
  retention: [
    { label: "Jan", repeatRate: 32 },
    { label: "Feb", repeatRate: 34 },
    { label: "Mar", repeatRate: 35 },
    { label: "Apr", repeatRate: 36 },
    { label: "May", repeatRate: 38 },
  ],
  redemptionVsEarning: [
    { label: "Jan", issued: 92000, redeemed: 61000 },
    { label: "Feb", issued: 98000, redeemed: 64000 },
    { label: "Mar", issued: 101000, redeemed: 69000 },
    { label: "Apr", issued: 110000, redeemed: 71000 },
  ],
  avgBasketSize: [
    { segment: "Loyal", value: 1450 },
    { segment: "Non-loyal", value: 980 },
  ],
  campaignPerformance: [
    { title: "2x Weekend", reach: 3200, redemptions: 640, roi: 145 },
    { title: "Refer 50", reach: 1800, redemptions: 210, roi: 162 },
    { title: "₹500 -> ₹50", reach: 900, redemptions: 75, roi: 118 },
  ],
}

export default analytics
