"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Eye } from "lucide-react";

// Sample data - replace with your actual data structure
const items = [
  {
    id: "1",
    name: "Product Alpha",
    category: "Electronics",
    status: "Active",
    price: "$299.99",
    stock: 150,
  },
  {
    id: "2",
    name: "Product Beta",
    category: "Furniture",
    status: "Low Stock",
    price: "$599.99",
    stock: 25,
  },
  {
    id: "3",
    name: "Product Gamma",
    category: "Electronics",
    status: "Active",
    price: "$199.99",
    stock: 300,
  },
  {
    id: "4",
    name: "Product Delta",
    category: "Accessories",
    status: "Inactive",
    price: "$49.99",
    stock: 0,
  },
];

export default function ItemsList() {
  //   const router = useRouter()

  return (
    <div className="container mx-auto py-8">
      <h1 className="text-2xl font-bold mb-6">Items List</h1>
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Price</TableHead>
              <TableHead>Stock</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {items.map((item) => (
              <TableRow key={item.id}>
                <TableCell className="font-medium">{item.name}</TableCell>
                <TableCell>{item.category}</TableCell>
                <TableCell>
                  <div
                    className={`inline-flex px-2 py-1 rounded-full text-xs font-medium ${
                      item.status === "Active"
                        ? "bg-green-100 text-green-700"
                        : item.status === "Low Stock"
                        ? "bg-yellow-100 text-yellow-700"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    {item.status}
                  </div>
                </TableCell>
                <TableCell>{item.price}</TableCell>
                <TableCell>{item.stock}</TableCell>
                <TableCell className="text-right">
                  <Button
                    variant="ghost"
                    size="icon"
                    //    onClick={() => router.push(`/items/${item.id}`)}
                  >
                    <Eye className="h-4 w-4" />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}

// V0 original code
// "use client"
// import { useRouter } from "next/navigation"
// import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
// import { Button } from "@/components/ui/button"
// import { Eye } from "lucide-react"

// // Sample data - replace with your actual data structure
// const items = [
//   {
//     id: "1",
//     name: "Product Alpha",
//     category: "Electronics",
//     status: "Active",
//     price: "$299.99",
//     stock: 150,
//   },
//   {
//     id: "2",
//     name: "Product Beta",
//     category: "Furniture",
//     status: "Low Stock",
//     price: "$599.99",
//     stock: 25,
//   },
//   {
//     id: "3",
//     name: "Product Gamma",
//     category: "Electronics",
//     status: "Active",
//     price: "$199.99",
//     stock: 300,
//   },
//   {
//     id: "4",
//     name: "Product Delta",
//     category: "Accessories",
//     status: "Inactive",
//     price: "$49.99",
//     stock: 0,
//   },
// ]

// export default function ItemsList() {
//   const router = useRouter()

//   return (
//     <div className="container mx-auto py-8">
//       <h1 className="text-2xl font-bold mb-6">Items List</h1>
//       <div className="rounded-md border">
//         <Table>
//           <TableHeader>
//             <TableRow>
//               <TableHead>Name</TableHead>
//               <TableHead>Category</TableHead>
//               <TableHead>Status</TableHead>
//               <TableHead>Price</TableHead>
//               <TableHead>Stock</TableHead>
//               <TableHead className="text-right">Actions</TableHead>
//             </TableRow>
//           </TableHeader>
//           <TableBody>
//             {items.map((item) => (
//               <TableRow key={item.id}>
//                 <TableCell className="font-medium">{item.name}</TableCell>
//                 <TableCell>{item.category}</TableCell>
//                 <TableCell>
//                   <div
//                     className={`inline-flex px-2 py-1 rounded-full text-xs font-medium ${
//                       item.status === "Active"
//                         ? "bg-green-100 text-green-700"
//                         : item.status === "Low Stock"
//                           ? "bg-yellow-100 text-yellow-700"
//                           : "bg-red-100 text-red-700"
//                     }`}
//                   >
//                     {item.status}
//                   </div>
//                 </TableCell>
//                 <TableCell>{item.price}</TableCell>
//                 <TableCell>{item.stock}</TableCell>
//                 <TableCell className="text-right">
//                   <Button variant="ghost" size="icon" onClick={() => router.push(`/items/${item.id}`)}>
//                     <Eye className="h-4 w-4" />
//                   </Button>
//                 </TableCell>
//               </TableRow>
//             ))}
//           </TableBody>
//         </Table>
//       </div>
//     </div>
//   )
// }
