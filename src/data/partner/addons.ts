type ApiKey = { id: string; label: string; value: string; masked: string; createdAt: string }

let addonsStore: {
  inventorySync: boolean
  referralDashboard: boolean
  partnerStore: boolean
  apiKeys: ApiKey[]
} = {
  inventorySync: false,
  referralDashboard: true,
  partnerStore: false,
  apiKeys: [
    {
      id: "k_001",
      label: "ERP",
      value: "sk_live_EXAMPLE_ERP_KEY",
      masked: "sk_live_EXA•••KEY",
      createdAt: new Date().toISOString(),
    },
  ],
}

export default addonsStore
