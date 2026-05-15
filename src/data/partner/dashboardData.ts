const data = {
    totals: {
      customers: 4821,
      pointsIssued: 928340,
      pointsRedeemed: 612430,
      repeatRate: 36,
    },
    salesTrend: [
      { label: "Mon", sales: 12400, points: 8200 },
      { label: "Tue", sales: 13900, points: 9100 },
      { label: "Wed", sales: 18000, points: 10000 },
      { label: "Thu", sales: 15300, points: 10400 },
      { label: "Fri", sales: 20100, points: 13200 },
      { label: "Sat", sales: 26100, points: 23100 },
      { label: "Sun", sales: 19000, points: 12000 },
    ],
  }

export default data

// import { NextResponse } from "next/server"

// export async function GET() {
//   const data = {
//     totals: {
//       customers: 4821,
//       pointsIssued: 928340,
//       pointsRedeemed: 612430,
//       repeatRate: 36,
//     },
//     salesTrend: [
//       { label: "Mon", sales: 124000, points: 8200 },
//       { label: "Tue", sales: 139000, points: 9100 },
//       { label: "Wed", sales: 98000, points: 7000 },
//       { label: "Thu", sales: 153000, points: 10400 },
//       { label: "Fri", sales: 201000, points: 13200 },
//       { label: "Sat", sales: 261000, points: 17100 },
//       { label: "Sun", sales: 190000, points: 12000 },
//     ],
//   }
//   return NextResponse.json(data)
// }
