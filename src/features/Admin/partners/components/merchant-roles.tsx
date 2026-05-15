"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Trash2 } from "lucide-react"
import { Employee, EmployeeRole, MerchantRolesProps } from "../types/partners"
// import { MOCK_EMPLOYEES } from "@/data/merchants"
import { addNewTeamMember, getTeamMemberDetails } from "../utils/BackendApiCalls"


const ROLE_PERMISSIONS: Record<EmployeeRole, string[]> = {
  manager: ["View Analytics", "Manage Users", "Approve Receipts", "Manage Roles", "View Reports"],
  cashier: ["Process Receipts", "View Customer Points", "Basic Reports"],
  inventory: ["Manage Stock", "View Inventory Reports"],
  support: ["View User Issues", "Respond to Support Tickets", "View Reports"],
}



// export function MerchantRoles({ merchantId }: MerchantRolesProps) {
export function MerchantRoles({ partnerId, teamMembers }: MerchantRolesProps) {
  const [employees, setEmployees] = useState<Employee[]>(teamMembers || [])
  const [addOpen, setAddOpen] = useState(false)
  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(null)
  const [newEmployee, setNewEmployee] = useState({ name: "", email: "", role: "cashier" as EmployeeRole })


  useEffect(() => {
    const getData = async () => {
      let response = await getTeamMemberDetails(partnerId);
      setEmployees(response);
    };
    getData();
  }, []);

  const handleAddEmployee = async () => {
    if (newEmployee.name && newEmployee.email) {
      setEmployees([
        ...employees,
        {
          _id: `e_${Date.now()}`,
          staff_name: newEmployee.name,
          staff_email: newEmployee.email,
          staff_role: newEmployee.role,
          created_at: new Date().toISOString().split("T")[0],
          status: "active",
        },
      ])

      const response = await addNewTeamMember(partnerId, newEmployee)
      if (response.status === "success") alert('success')
      setNewEmployee({ name: "", email: "", role: "cashier" })
      setAddOpen(false)
    }
  }

  const handleDeleteEmployee = (id: string) => {
    setEmployees(employees.filter((e) => e._id !== id))
  }

  const handleUpdateRole = (id: string, newRole: EmployeeRole) => {
    setEmployees(employees.map((e) => (e._id === id ? { ...e, member_role: newRole } : e)))
  }

  return (
    <>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Team Members & Roles</CardTitle>
            <CardDescription>Manage internal users and their permissions</CardDescription>
          </div>
          <Button onClick={() => setAddOpen(true)}>+ Add Employee</Button>
        </CardHeader>
        <CardContent>
          <Separator className="mb-4" />
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Role</TableHead>
                {/* <TableHead>Join Date</TableHead> */}
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {employees?.map((employee) => (
                <TableRow key={employee._id}>
                  <TableCell className="font-medium">{employee.staff_name}</TableCell>
                  <TableCell>{employee.staff_email}</TableCell>
                  <TableCell>
                    <Select
                      value={employee.staff_role}
                      onValueChange={(val) => handleUpdateRole(employee._id, val as EmployeeRole)}
                    >
                      <SelectTrigger className="w-32">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {/* <SelectItem value="manager">Manager</SelectItem> */}
                        <SelectItem value="admin">Admin</SelectItem>
                        <SelectItem value="cashier">Cashier</SelectItem>
                        {/* <SelectItem value="inventory">Inventory</SelectItem> */}
                        {/* <SelectItem value="support">Support</SelectItem> */}
                      </SelectContent>
                    </Select>
                  </TableCell>
                  {/* <TableCell>{employee.created_at}</TableCell> */}
                  <TableCell>
                    <Badge variant={employee.status === "active" ? "default" : "secondary"}>{employee.status}</Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button size="sm" variant="ghost" onClick={() => setSelectedEmployee(employee)}>
                      View Permissions
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      className="text-destructive"
                      onClick={() => handleDeleteEmployee(employee._id)}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Dialog open={addOpen} onOpenChange={setAddOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Add New Employee</DialogTitle>
            <DialogDescription>Assign a role to a new team member</DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            <div>
              <Label htmlFor="emp-name">Full Name</Label>
              <Input
                id="emp-name"
                value={newEmployee.name}
                onChange={(e) => setNewEmployee({ ...newEmployee, name: e.target.value })}
                placeholder="Employee name"
              />
            </div>

            <div>
              <Label htmlFor="emp-email">Email</Label>
              <Input
                id="emp-email"
                type="email"
                value={newEmployee.email}
                onChange={(e) => setNewEmployee({ ...newEmployee, email: e.target.value })}
                placeholder="Email address"
              />
            </div>

            <div>
              <Label htmlFor="emp-role">Role</Label>
              <Select
                value={newEmployee.role}
                onValueChange={(val) => setNewEmployee({ ...newEmployee, role: val as EmployeeRole })}
              >
                <SelectTrigger id="emp-role">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {/* <SelectItem value="manager">Manager</SelectItem> */}
                  <SelectItem value="admin">Admin</SelectItem>
                  <SelectItem value="cashier">Cashier</SelectItem>
                  {/* <SelectItem value="inventory">Inventory</SelectItem> */}
                  {/* <SelectItem value="support">Support</SelectItem> */}
                </SelectContent>
              </Select>
            </div>

            <Separator />

            <div className="flex gap-2 justify-end">
              <Button variant="outline" onClick={() => setAddOpen(false)}>
                Cancel
              </Button>
              <Button onClick={handleAddEmployee}>Add Employee</Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={!!selectedEmployee} onOpenChange={(open) => !open && setSelectedEmployee(null)}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>{selectedEmployee?.staff_name} - Permissions</DialogTitle>
          </DialogHeader>

          {selectedEmployee && (
            <div className="space-y-4">
              <div>
                <p className="text-sm font-medium text-muted-foreground mb-2">Role: {selectedEmployee.staff_role}</p>
                <div className="space-y-2">
                  {(ROLE_PERMISSIONS[selectedEmployee.staff_role] || []).map((perm, idx) => (
                    <div key={idx} className="flex items-center gap-2 p-2 bg-muted rounded">
                      <div className="w-2 h-2 rounded-full bg-foreground" />
                      <span className="text-sm">{perm}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  )
}
