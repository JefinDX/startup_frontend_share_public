"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Bar,
  BarChart,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  Cell,
} from "@/components/ui_custom/Charts";

// Sample data - replace with your actual data
const itemDetails = {
  id: "1",
  name: "Product Alpha",
  category: "Electronics",
  description: "High-performance electronic device with advanced features",
  price: "$299.99",
  manufacturer: "Tech Corp",
  sku: "TECH-001",
  weight: "1.5 kg",
  dimensions: "25 x 15 x 5 cm",
  warrantyPeriod: "12 months",
};

const salesData = [
  { month: "Jan", sales: 45 },
  { month: "Feb", sales: 52 },
  { month: "Mar", sales: 48 },
  { month: "Apr", sales: 70 },
  { month: "May", sales: 65 },
  { month: "Jun", sales: 58 },
];

const marketShareData = [
  { name: "Online", value: 45 },
  { name: "Retail", value: 30 },
  { name: "Distributors", value: 25 },
];

const inventoryHistory = [
  { date: "2024-01", stock: 120 },
  { date: "2024-02", stock: 150 },
  { date: "2024-03", stock: 100 },
  { date: "2024-04", stock: 180 },
  { date: "2024-05", stock: 130 },
  { date: "2024-06", stock: 160 },
];

const relatedProducts = [
  { name: "Product A", sales: 245, stock: 120 },
  { name: "Product B", sales: 185, stock: 85 },
  { name: "Product C", sales: 320, stock: 220 },
  { name: "Product D", sales: 135, stock: 95 },
];

const COLORS = ["#0088FE", "#00C49F", "#FFBB28"];

export default function ItemDetails() {
  return (
    <div className="container mx-auto py-8 space-y-6">
      <h1 className="text-2xl font-bold mb-6">Item Details</h1>

      {/* Basic Information */}
      <Card>
        <CardHeader>
          <CardTitle>Basic Information</CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {Object.entries(itemDetails).map(([key, value]) => (
            <div key={key} className="space-y-1">
              <Label className="text-sm text-muted-foreground capitalize">
                {key.replace(/([A-Z])/g, " $1").trim()}
              </Label>
              <p className="font-medium">{value}</p>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Charts Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Sales Trend */}
        <Card>
          <CardHeader>
            <CardTitle>Monthly Sales Trend</CardTitle>
          </CardHeader>
          <CardContent className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={salesData}>
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="sales"
                  stroke="#8884d8"
                  strokeWidth={2}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Market Share */}
        <Card>
          <CardHeader>
            <CardTitle>Sales Distribution</CardTitle>
          </CardHeader>
          <CardContent className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={marketShareData}
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                  label={({ name, percent }) =>
                    `${name} ${(percent * 100).toFixed(0)}%`
                  }
                >
                  {marketShareData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Inventory History */}
        <Card>
          <CardHeader>
            <CardTitle>Inventory History</CardTitle>
          </CardHeader>
          <CardContent className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={inventoryHistory}>
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="stock" fill="#8884d8" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Related Products Table */}
      <Card>
        <CardHeader>
          <CardTitle>Related Products</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Product Name</TableHead>
                <TableHead>Sales</TableHead>
                <TableHead>Stock</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {relatedProducts.map((product) => (
                <TableRow key={product.name}>
                  <TableCell className="font-medium">{product.name}</TableCell>
                  <TableCell>{product.sales}</TableCell>
                  <TableCell>{product.stock}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}

// V0 original code
// "use client"

// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
// import { Label } from "@/components/ui/label"
// import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
// import {
//   Bar,
//   BarChart,
//   Line,
//   LineChart,
//   Pie,
//   PieChart,
//   ResponsiveContainer,
//   Tooltip,
//   XAxis,
//   YAxis,
//   Cell,
// } from "@/components/ui/chart"

// // Sample data - replace with your actual data
// const itemDetails = {
//   id: "1",
//   name: "Product Alpha",
//   category: "Electronics",
//   description: "High-performance electronic device with advanced features",
//   price: "$299.99",
//   manufacturer: "Tech Corp",
//   sku: "TECH-001",
//   weight: "1.5 kg",
//   dimensions: "25 x 15 x 5 cm",
//   warrantyPeriod: "12 months",
// }

// const salesData = [
//   { month: "Jan", sales: 45 },
//   { month: "Feb", sales: 52 },
//   { month: "Mar", sales: 48 },
//   { month: "Apr", sales: 70 },
//   { month: "May", sales: 65 },
//   { month: "Jun", sales: 58 },
// ]

// const marketShareData = [
//   { name: "Online", value: 45 },
//   { name: "Retail", value: 30 },
//   { name: "Distributors", value: 25 },
// ]

// const inventoryHistory = [
//   { date: "2024-01", stock: 120 },
//   { date: "2024-02", stock: 150 },
//   { date: "2024-03", stock: 100 },
//   { date: "2024-04", stock: 180 },
//   { date: "2024-05", stock: 130 },
//   { date: "2024-06", stock: 160 },
// ]

// const relatedProducts = [
//   { name: "Product A", sales: 245, stock: 120 },
//   { name: "Product B", sales: 185, stock: 85 },
//   { name: "Product C", sales: 320, stock: 220 },
//   { name: "Product D", sales: 135, stock: 95 },
// ]

// const COLORS = ["#0088FE", "#00C49F", "#FFBB28"]

// export default function ItemDetails({ params }: { params: { id: string } }) {
//   return (
//     <div className="container mx-auto py-8 space-y-6">
//       <h1 className="text-2xl font-bold mb-6">Item Details</h1>

//       {/* Basic Information */}
//       <Card>
//         <CardHeader>
//           <CardTitle>Basic Information</CardTitle>
//         </CardHeader>
//         <CardContent className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
//           {Object.entries(itemDetails).map(([key, value]) => (
//             <div key={key} className="space-y-1">
//               <Label className="text-sm text-muted-foreground capitalize">
//                 {key.replace(/([A-Z])/g, " $1").trim()}
//               </Label>
//               <p className="font-medium">{value}</p>
//             </div>
//           ))}
//         </CardContent>
//       </Card>

//       {/* Charts Section */}
//       <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//         {/* Sales Trend */}
//         <Card>
//           <CardHeader>
//             <CardTitle>Monthly Sales Trend</CardTitle>
//           </CardHeader>
//           <CardContent className="h-[300px]">
//             <ResponsiveContainer width="100%" height="100%">
//               <LineChart data={salesData}>
//                 <XAxis dataKey="month" />
//                 <YAxis />
//                 <Tooltip />
//                 <Line type="monotone" dataKey="sales" stroke="#8884d8" strokeWidth={2} />
//               </LineChart>
//             </ResponsiveContainer>
//           </CardContent>
//         </Card>

//         {/* Market Share */}
//         <Card>
//           <CardHeader>
//             <CardTitle>Sales Distribution</CardTitle>
//           </CardHeader>
//           <CardContent className="h-[300px]">
//             <ResponsiveContainer width="100%" height="100%">
//               <PieChart>
//                 <Pie
//                   data={marketShareData}
//                   cx="50%"
//                   cy="50%"
//                   outerRadius={80}
//                   fill="#8884d8"
//                   dataKey="value"
//                   label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
//                 >
//                   {marketShareData.map((entry, index) => (
//                     <Cell key={`cell-${index}`} fill={COLORS[index]} />
//                   ))}
//                 </Pie>
//                 <Tooltip />
//               </PieChart>
//             </ResponsiveContainer>
//           </CardContent>
//         </Card>

//         {/* Inventory History */}
//         <Card>
//           <CardHeader>
//             <CardTitle>Inventory History</CardTitle>
//           </CardHeader>
//           <CardContent className="h-[300px]">
//             <ResponsiveContainer width="100%" height="100%">
//               <BarChart data={inventoryHistory}>
//                 <XAxis dataKey="date" />
//                 <YAxis />
//                 <Tooltip />
//                 <Bar dataKey="stock" fill="#8884d8" />
//               </BarChart>
//             </ResponsiveContainer>
//           </CardContent>
//         </Card>
//       </div>

//       {/* Related Products Table */}
//       <Card>
//         <CardHeader>
//           <CardTitle>Related Products</CardTitle>
//         </CardHeader>
//         <CardContent>
//           <Table>
//             <TableHeader>
//               <TableRow>
//                 <TableHead>Product Name</TableHead>
//                 <TableHead>Sales</TableHead>
//                 <TableHead>Stock</TableHead>
//               </TableRow>
//             </TableHeader>
//             <TableBody>
//               {relatedProducts.map((product) => (
//                 <TableRow key={product.name}>
//                   <TableCell className="font-medium">{product.name}</TableCell>
//                   <TableCell>{product.sales}</TableCell>
//                   <TableCell>{product.stock}</TableCell>
//                 </TableRow>
//               ))}
//             </TableBody>
//           </Table>
//         </CardContent>
//       </Card>
//     </div>
//   )
// }
