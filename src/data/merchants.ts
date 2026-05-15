// import { Merchant } from "@/features/Admin/partners/types/partners";

import { Customer, Employee, Receipt } from "@/features/Admin/partners/types/partners";

// export const MERCHANTS: Merchant[] = [
//   { id: "m_01", name: "Cafe Bloom", plan: "Pro", status: "pending", users: 420, pointsIssued: 151_200 },
//   { id: "m_02", name: "Urban Mart", plan: "Enterprise", status: "active", users: 6310, pointsIssued: 2_121_990 },
//   { id: "m_03", name: "FitHub", plan: "Free", status: "active", users: 1140, pointsIssued: 81_440 },
// ]

// export const MERCHANTS: Merchant[] = [
//   { _id: "m_01", store_name: "Cafe Bloom", users_count: 420, points_issued: 151_200 },
//   { _id: "m_02", store_name: "Urban Mart", users_count: 6310, points_issued: 2_121_990 },
//   { _id: "m_03", store_name: "FitHub", users_count: 1140, points_issued: 81_440 },
// ]

// const MERCHANTS: Record<string, MerchantDetail> = {
//     m_01: {
//         id: "m_01",
//         name: "Cafe Bloom",
//         email: "contact@cafebloom.com",
//         phone: "+1 (555) 123-4567",
//         address: "123 Main St, San Francisco, CA 94105",
//         plan: "Pro",
//         status: "pending",
//         users: 420,
//         pointsIssued: 151_200,
//         totalTransactions: 1240,
//         contactPerson: "Sarah Johnson",
//     },
//     m_02: {
//         id: "m_02",
//         name: "Urban Mart",
//         email: "info@urbanmart.com",
//         phone: "+1 (555) 987-6543",
//         address: "456 Oak Ave, New York, NY 10001",
//         plan: "Enterprise",
//         status: "active",
//         users: 6310,
//         pointsIssued: 2_121_990,
//         totalTransactions: 8940,
//         contactPerson: "Michael Chen",
//     },
//     m_03: {
//         id: "m_03",
//         name: "FitHub",
//         email: "support@fithub.com",
//         phone: "+1 (555) 456-7890",
//         address: "789 Fitness Way, Austin, TX 78701",
//         plan: "Free",
//         status: "active",
//         users: 1140,
//         pointsIssued: 81_440,
//         totalTransactions: 3200,
//         contactPerson: "Alex Rivera",
//     },
// }



export const partnerStores = [
  {
    name: "AL NASSER",
    keywords: ["with your trust we grow", "www.alnasser.net"]
  },
  {
    name: "FRESH & MORE",
    keywords: ["FRESH & MORE"]
  },
  {
    name: "MATHA FOOD COURT",
    keywords: ["St Marys Hospital Building", "GSTIN: 32ABHFM9908R1ZI ", "Olamattom, Idukki"]
  },
  {
    name: "RADHAKRISHNA TEXTILES",
    keywords: ["RADHAKRISHNA TEXTILES"]
  },
  {
    name: "RELIANCE SMART",
    keywords: ["ONYX", "ONYX", "ONYX"]
  },
  {
    name: "RJ MY MART ",
    keywords: ["RJ MY MART ", "SUPERMARKET , MANEED", "GSTIN: 32ABBFR8496HIZV"]
  },
  {
    name: "SAFARI HYPER MARKET",
    keywords: ["http://onelink.to/mysafari", "TEL: 40001004, FAX: 44099000", "SAFARI HYPER MARKET"]
  },
  // {
  //   name: "ONYX",
  //   keywords: ["ONYX", "ONYX", "ONYX"]
  // },
  // {
  //   name: "ONYX HYPERMARKET",
  //   keywords: ["ONYX HYPERMARKET", "sree subrahmanya arcade", "arakkunnam, mulanthuruthy"]
  // },
  // {
  //   name: "CINEPOLIS",
  //   keywords: ["cinepolis india private limited", "cinepolis modi mall space", "cinepo55883720487840"]
  // },
  // {
  //   name: "OEATS",
  //   keywords: ["oeats pvt ltd", "33AAECO0557H1ZN", "9043332054"]
  // },
  // {
  //   name: "BEST BAKERS",
  //   keywords: ["best bakers", "Mob : , 9895722844", "GSTIN : 32AAHFB5901A1Z9", "FSSAI NO : 11315007000732"]
  // },
  // {
  //   name: "AYAN KIRANA",
  //   keywords: ["BYHPP6977M", "11422890000008", "8839178214", "23BYHPP6977M2ZJ"]
  // },
  // {
  //   name: "BANANA LEAF",
  //   keywords: ["banana leaf mira road", "golden nest circle, bhayandar", "GST;-27ABPFM2127GIZ7"]
  // },
  // {
  //   name: "HALDIRAM",
  //   keywords: ["haldiram products pvt. ltd", "haldiram - model town", "phone: 8586999873", "gstin:07aaach8461r1zx", "fssaino.: 13316006000208"]
  // },
  // {
  //   name: "IRCTC",
  //   keywords: ["IRCTC", "R k associates and hoteliers", "gst number: 19aagf135137p2zy"]
  // },
  // {
  //   name: "KANDHAVILAS",
  //   keywords: ["KANDHAVILAS", "pure veg restaurant", "3/22,omr road,kelambakkam,ch-603103"]
  // },
  // {
  //   name: "KFDC",
  //   keywords: ["KFDC", "krishna tower", "chilimbi"]
  // },
  // {
  //   name: "NAVEEN",
  //   keywords: ["naveen beach restaurant", "a unit of naveen hotels private", "29aaacn7433r1zr"]
  // },
  // {
  //   name: "NOVEL NUTRIENTS",
  //   keywords: ["innovative natural research & technology", "novel nutrients pvt ltd", "abbigere, bangalore"]
  // },
  // {
  //   name: "STARBUCKS",
  //   keywords: ["tata starbucks private limited", "new pune airport domestic dep", "fssaino 10025812000006"]
  // },
  // {
  //   name: "PANTALOONS",
  //   keywords: ["PANTALOONS", "MGF METROPOLIS MALL", "PANTALOONS DIVISION", "gstin no: 06aaecp2371c1zt", "Company PAN: aaecp2371c"]
  // },
  // {
  //   name: "S.L.V STORE",
  //   keywords: ["s.l.v store", "no-14, eidgah complex", "chitennery road bangalore-560005limbi"]
  // },
  // {
  //   name: "Sangam Sweets",
  //   keywords: ["Sangam Sweets", "Contact No: 8867769873", "gstin-29aacph9005l1zk", "fssai: 11216333001091"]
  // },
  // {
  //   name: "RATANDEEP SUPER MARKET",
  //   keywords: ["RATANDEEP SUPER MARKET PVT LTD", "PHONE NO:9100499956", "GSTIN-36AABCR8939B1ZB"]
  // },
];

// export const MOCK_EMPLOYEES: Employee[] = [
//   {
//     _id: "e_01",
//     member_name: "Sarah Manager",
//     member_email: "sarah@store.com",
//     member_role: "manager",
//     created_at: "2023-06-01",
//     status: "active",
//   },
//   {
//     _id: "e_02",
//     member_name: "Tom Cashier",
//     member_email: "tom@store.com",
//     member_role: "cashier",
//     created_at: "2023-08-15",
//     status: "active",
//   },
//   {
//     _id: "e_03",
//     member_name: "Lisa Inventory",
//     member_email: "lisa@store.com",
//     member_role: "inventory",
//     created_at: "2023-09-20",
//     status: "active",
//   },
// ]

export const MOCK_CUSTOMERS: Customer[] = [
  {
    _id: "c_01",
    name: "John Doe",
    user_email: "john@example.com",
    receipts_count: 23,
    points_earned: 2300,
    last_receipt_at: "2024-01-15",
    status: "active",
  },
  {
    _id: "c_02",
    name: "Jane Smith",
    user_email: "jane@example.com",
    receipts_count: 45,
    points_earned: 4500,
    last_receipt_at: "2024-01-14",
    status: "active",
  },
  {
    _id: "c_03",
    name: "Bob Johnson",
    user_email: "bob@example.com",
    receipts_count: 12,
    points_earned: 1200,
    last_receipt_at: "2024-01-10",
    status: "inactive",
  },
]

export const MOCK_RECEIPTS: Record<string, Receipt[]> = {
  c_01: [
    { id: "r_01", date: "2024-01-15", amount: 45.5, pointsEarned: 450, itemCount: 5 },
    { id: "r_02", date: "2024-01-12", amount: 32.75, pointsEarned: 327, itemCount: 3 },
  ],
  c_02: [
    { id: "r_03", date: "2024-01-14", amount: 78.2, pointsEarned: 782, itemCount: 8 },
    { id: "r_04", date: "2024-01-11", amount: 55.0, pointsEarned: 550, itemCount: 6 },
  ],
  c_03: [{ id: "r_05", date: "2024-01-10", amount: 25.0, pointsEarned: 250, itemCount: 2 }],
}
