import { useEffect, useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
// import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
// import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
// import { Eye } from "lucide-react"
import { Customer } from "../types/partners"
// import { MOCK_CUSTOMERS } from "@/data/merchants"
import { getPartnerCustomers } from "../utils/BackendApiCalls"
import { MerchantUserDetails } from "./merchant-user-details"

interface MerchantUsersProps {
  partnerId: string
  // partnerName: string
}

export function MerchantUsers({ partnerId }: MerchantUsersProps) {
  const [query, setQuery] = useState("")
  const [customers, setCustomers] = useState<Customer[] | null>([])
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null)

  useEffect(() => {
    const getData = async () => {
      let response = await getPartnerCustomers(partnerId);
      setCustomers(response);
    };
    getData();
  }, []);


  const filtered = customers?.filter(
    (c) => c.name?.toLowerCase().includes(query.toLowerCase()) || c.user_email.toLowerCase().includes(query.toLowerCase()),
  )

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle>Customers & Transactions</CardTitle>
          <CardDescription>View all customers and their receipt history</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search by name or email..." />
          <Separator />
          <Table>
            <TableHeader>
              <TableRow>
                {/* <TableHead>Customer Name</TableHead> */}
                <TableHead>Email</TableHead>
                <TableHead className="text-right">Receipts</TableHead>
                <TableHead className="text-right">Points Earned</TableHead>
                <TableHead>Status</TableHead>
                {/* <TableHead className="text-right">Actions</TableHead> */}
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered?.map((customer) => (
                <TableRow key={customer._id} onClick={() => setSelectedCustomer(customer)}>
                  {/* <TableCell className="font-medium">{customer.name}</TableCell> */}
                  <TableCell>{customer.user_email}</TableCell>
                  <TableCell className="text-right">{customer.receipts_count}</TableCell>
                  <TableCell className="text-right">{customer.points_earned.toLocaleString()}</TableCell>
                  <TableCell>
                    <Badge variant={customer.status === "active" ? "default" : "secondary"}>{customer.status}</Badge>
                  </TableCell>
                  {/* <TableCell className="text-right">
                    <Button size="sm" variant="ghost" onClick={() => setSelectedCustomer(customer)}>
                      <Eye className="w-4 h-4" />
                    </Button>
                  </TableCell> */}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {selectedCustomer &&
        <MerchantUserDetails
          partnerId={partnerId}
          selectedCustomer={selectedCustomer}
          setSelectedCustomer={setSelectedCustomer}
        />}

    </>
  )
}
