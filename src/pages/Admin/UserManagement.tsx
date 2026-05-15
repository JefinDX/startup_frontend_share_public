// V0 original below
// "use client"

// import { useState } from "react"
// import { useRouter } from "next/navigation"
// import { Clock, Download, Filter, MoreHorizontal, Search, Shield, UserX } from "lucide-react"

// import { Button } from "@/components/ui/button"
// import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
// import {
//   DropdownMenu,
//   DropdownMenuContent,
//   DropdownMenuItem,
//   DropdownMenuLabel,
//   DropdownMenuSeparator,
//   DropdownMenuTrigger,
// } from "@/components/ui/dropdown-menu"
// import { Input } from "@/components/ui/input"
// import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
// import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
// import {
//   Dialog,
//   DialogContent,
//   DialogDescription,
//   DialogFooter,
//   DialogHeader,
//   DialogTitle,
// } from "@/components/ui/dialog"
// import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
// import { Badge } from "@/components/ui/badge"
// import { Label } from "@/components/ui/label"
// import { Checkbox } from "@/components/ui/checkbox"
// import { ScrollArea } from "@/components/ui/scroll-area"
// import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

// // Mock data for demonstration
// const users = [
//   {
//     id: "u1",
//     name: "John Doe",
//     email: "john@example.com",
//     status: "active",
//     role: "User",
//     lastActive: "2 hours ago",
//     joinDate: "Jan 15, 2023",
//     avatar: "/placeholder.svg?height=40&width=40",
//   },
//   {
//     id: "u2",
//     name: "Jane Smith",
//     email: "jane@example.com",
//     status: "suspended",
//     role: "Premium",
//     lastActive: "5 days ago",
//     joinDate: "Mar 22, 2023",
//     avatar: "/placeholder.svg?height=40&width=40",
//   },
//   {
//     id: "u3",
//     name: "Robert Johnson",
//     email: "robert@example.com",
//     status: "blocked",
//     role: "User",
//     lastActive: "2 months ago",
//     joinDate: "Nov 5, 2022",
//     avatar: "/placeholder.svg?height=40&width=40",
//   },
//   {
//     id: "u4",
//     name: "Emily Davis",
//     email: "emily@example.com",
//     status: "active",
//     role: "Premium",
//     lastActive: "Just now",
//     joinDate: "Apr 10, 2023",
//     avatar: "/placeholder.svg?height=40&width=40",
//   },
//   {
//     id: "u5",
//     name: "Michael Wilson",
//     email: "michael@example.com",
//     status: "active",
//     role: "User",
//     lastActive: "1 day ago",
//     joinDate: "Feb 28, 2023",
//     avatar: "/placeholder.svg?height=40&width=40",
//   },
// ]

// const transactions = [
//   {
//     id: "t1",
//     date: "2023-05-15",
//     amount: "$49.99",
//     type: "Subscription",
//     status: "Completed",
//   },
//   {
//     id: "t2",
//     date: "2023-04-30",
//     amount: "$19.99",
//     type: "One-time purchase",
//     status: "Completed",
//   },
//   {
//     id: "t3",
//     date: "2023-04-15",
//     amount: "$49.99",
//     type: "Subscription",
//     status: "Completed",
//   },
//   {
//     id: "t4",
//     date: "2023-03-15",
//     amount: "$49.99",
//     type: "Subscription",
//     status: "Failed",
//   },
// ]

// const activities = [
//   {
//     id: "a1",
//     action: "Login",
//     date: "2023-05-20 14:30",
//     ip: "192.168.1.1",
//     device: "Chrome / Windows",
//   },
//   {
//     id: "a2",
//     action: "Profile Update",
//     date: "2023-05-18 10:15",
//     ip: "192.168.1.1",
//     device: "Chrome / Windows",
//   },
//   {
//     id: "a3",
//     action: "Password Change",
//     date: "2023-05-10 09:45",
//     ip: "192.168.1.1",
//     device: "Chrome / Windows",
//   },
//   {
//     id: "a4",
//     action: "Login",
//     date: "2023-05-05 18:20",
//     ip: "192.168.0.2",
//     device: "Safari / iOS",
//   },
// ]

// export default function AdminDashboard() {
//   const [searchTerm, setSearchTerm] = useState("")
//   const [selectedUser, setSelectedUser] = useState(null)
//   const [blockDialogOpen, setBlockDialogOpen] = useState(false)
//   const [suspendDialogOpen, setSuspendDialogOpen] = useState(false)
//   const [suspensionPeriod, setSuspensionPeriod] = useState("7")
//   const [filteredUsers, setFilteredUsers] = useState(users)
//   const [statusFilter, setStatusFilter] = useState("all")
//   const router = useRouter()

//   const handleSearch = (e) => {
//     const term = e.target.value
//     setSearchTerm(term)

//     if (term === "") {
//       filterUsersByStatus(statusFilter)
//     } else {
//       const filtered = users.filter(
//         (user) =>
//           user.name.toLowerCase().includes(term.toLowerCase()) || user.email.toLowerCase().includes(term.toLowerCase()),
//       )
//       setFilteredUsers(filtered)
//     }
//   }

//   const filterUsersByStatus = (status) => {
//     setStatusFilter(status)
//     if (status === "all") {
//       setFilteredUsers(users)
//     } else {
//       const filtered = users.filter((user) => user.status === status)
//       setFilteredUsers(filtered)
//     }
//   }

//   const handleUserSelect = (user) => {
//     setSelectedUser(user)
//   }

//   const handleBlockUser = () => {
//     // In a real app, this would call an API to block the user
//     console.log(`Blocking user: ${selectedUser?.id}`)
//     setBlockDialogOpen(false)
//     // Update UI to reflect changes
//     const updatedUsers = filteredUsers.map((user) =>
//       user.id === selectedUser?.id ? { ...user, status: "blocked" } : user,
//     )
//     setFilteredUsers(updatedUsers)
//   }

//   const handleSuspendUser = () => {
//     // In a real app, this would call an API to suspend the user
//     console.log(`Suspending user: ${selectedUser?.id} for ${suspensionPeriod} days`)
//     setSuspendDialogOpen(false)
//     // Update UI to reflect changes
//     const updatedUsers = filteredUsers.map((user) =>
//       user.id === selectedUser?.id ? { ...user, status: "suspended" } : user,
//     )
//     setFilteredUsers(updatedUsers)
//   }

//   const getStatusBadge = (status) => {
//     switch (status) {
//       case "active":
//         return <Badge className="bg-green-500">Active</Badge>
//       case "suspended":
//         return <Badge className="bg-yellow-500">Suspended</Badge>
//       case "blocked":
//         return <Badge className="bg-red-500">Blocked</Badge>
//       default:
//         return <Badge>{status}</Badge>
//     }
//   }

//   return (
//     <div className="flex min-h-screen w-full flex-col bg-muted/40">
//       <div className="flex flex-col">
//         <header className="sticky top-0 z-10 flex h-16 items-center gap-4 border-b bg-background px-4 md:px-6">
//           <h1 className="text-xl font-semibold">User Management</h1>
//           <div className="ml-auto flex items-center gap-2">
//             <Button variant="outline" size="sm" className="h-8 gap-1">
//               <Download className="h-3.5 w-3.5" />
//               <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">Export Users</span>
//             </Button>
//           </div>
//         </header>
//         <main className="grid flex-1 items-start gap-4 p-4 md:grid-cols-[1fr_250px] md:gap-8 lg:grid-cols-[1fr_300px] lg:p-8">
//           <div className="grid gap-4 md:gap-8 lg:gap-10">
//             <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
//               <div className="flex items-center gap-2">
//                 <div className="relative">
//                   <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
//                   <Input
//                     type="search"
//                     placeholder="Search users..."
//                     className="pl-8 sm:w-[300px] md:w-[200px] lg:w-[300px]"
//                     value={searchTerm}
//                     onChange={handleSearch}
//                   />
//                 </div>
//                 <DropdownMenu>
//                   <DropdownMenuTrigger asChild>
//                     <Button variant="outline" size="sm" className="h-8 gap-1">
//                       <Filter className="h-3.5 w-3.5" />
//                       <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">Filter</span>
//                     </Button>
//                   </DropdownMenuTrigger>
//                   <DropdownMenuContent align="end">
//                     <DropdownMenuLabel>Filter by Status</DropdownMenuLabel>
//                     <DropdownMenuSeparator />
//                     <DropdownMenuItem onClick={() => filterUsersByStatus("all")}>All</DropdownMenuItem>
//                     <DropdownMenuItem onClick={() => filterUsersByStatus("active")}>Active</DropdownMenuItem>
//                     <DropdownMenuItem onClick={() => filterUsersByStatus("suspended")}>Suspended</DropdownMenuItem>
//                     <DropdownMenuItem onClick={() => filterUsersByStatus("blocked")}>Blocked</DropdownMenuItem>
//                   </DropdownMenuContent>
//                 </DropdownMenu>
//               </div>
//               <div className="flex items-center gap-2">
//                 <p className="text-sm text-muted-foreground">
//                   Showing {filteredUsers.length} of {users.length} users
//                 </p>
//               </div>
//             </div>
//             <Card>
//               <CardHeader className="p-4">
//                 <CardTitle>Users</CardTitle>
//                 <CardDescription>Manage your users, view their details, and take actions.</CardDescription>
//               </CardHeader>
//               <CardContent className="p-0">
//                 <Table>
//                   <TableHeader>
//                     <TableRow>
//                       <TableHead>User</TableHead>
//                       <TableHead>Status</TableHead>
//                       <TableHead>Role</TableHead>
//                       <TableHead>Last Active</TableHead>
//                       <TableHead>Join Date</TableHead>
//                       <TableHead className="text-right">Actions</TableHead>
//                     </TableRow>
//                   </TableHeader>
//                   <TableBody>
//                     {filteredUsers.map((user) => (
//                       <TableRow key={user.id} onClick={() => handleUserSelect(user)}>
//                         <TableCell className="font-medium">
//                           <div className="flex items-center gap-2">
//                             <Avatar className="h-8 w-8">
//                               <AvatarImage src={user.avatar} alt={user.name} />
//                               <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
//                             </Avatar>
//                             <div>
//                               <div className="font-medium">{user.name}</div>
//                               <div className="text-sm text-muted-foreground">{user.email}</div>
//                             </div>
//                           </div>
//                         </TableCell>
//                         <TableCell>{getStatusBadge(user.status)}</TableCell>
//                         <TableCell>{user.role}</TableCell>
//                         <TableCell>{user.lastActive}</TableCell>
//                         <TableCell>{user.joinDate}</TableCell>
//                         <TableCell className="text-right">
//                           <DropdownMenu>
//                             <DropdownMenuTrigger asChild>
//                               <Button variant="ghost" size="icon">
//                                 <MoreHorizontal className="h-4 w-4" />
//                                 <span className="sr-only">Open menu</span>
//                               </Button>
//                             </DropdownMenuTrigger>
//                             <DropdownMenuContent align="end">
//                               <DropdownMenuLabel>Actions</DropdownMenuLabel>
//                               <DropdownMenuSeparator />
//                               <DropdownMenuItem
//                                 onClick={() => {
//                                   setSelectedUser(user)
//                                   setBlockDialogOpen(true)
//                                 }}
//                                 className="text-red-600"
//                               >
//                                 <UserX className="mr-2 h-4 w-4" />
//                                 Block User
//                               </DropdownMenuItem>
//                               <DropdownMenuItem
//                                 onClick={() => {
//                                   setSelectedUser(user)
//                                   setSuspendDialogOpen(true)
//                                 }}
//                                 className="text-yellow-600"
//                               >
//                                 <Clock className="mr-2 h-4 w-4" />
//                                 Suspend User
//                               </DropdownMenuItem>
//                               <DropdownMenuItem
//                                 onClick={() => {
//                                   // In a real app, this would navigate to a detailed user view
//                                   console.log(`View details for user: ${user.id}`)
//                                 }}
//                               >
//                                 <Shield className="mr-2 h-4 w-4" />
//                                 View Details
//                               </DropdownMenuItem>
//                             </DropdownMenuContent>
//                           </DropdownMenu>
//                         </TableCell>
//                       </TableRow>
//                     ))}
//                   </TableBody>
//                 </Table>
//               </CardContent>
//             </Card>
//           </div>
//           {selectedUser && (
//             <div className="grid gap-4">
//               <Card>
//                 <CardHeader className="p-4">
//                   <CardTitle className="flex items-center gap-2">
//                     <Avatar className="h-8 w-8">
//                       <AvatarImage src={selectedUser?.avatar} alt={selectedUser?.name} />
//                       <AvatarFallback>{selectedUser?.name.charAt(0)}</AvatarFallback>
//                     </Avatar>
//                     {selectedUser?.name}
//                   </CardTitle>
//                   <CardDescription>{selectedUser?.email}</CardDescription>
//                 </CardHeader>
//                 <CardContent className="p-4">
//                   <Tabs defaultValue="transactions">
//                     <TabsList className="grid w-full grid-cols-2">
//                       <TabsTrigger value="transactions">Transactions</TabsTrigger>
//                       <TabsTrigger value="activities">Activities</TabsTrigger>
//                     </TabsList>
//                     <TabsContent value="transactions" className="mt-4">
//                       <ScrollArea className="h-[300px]">
//                         <div className="space-y-4">
//                           {transactions.map((transaction) => (
//                             <div
//                               key={transaction.id}
//                               className="flex items-center justify-between rounded-lg border p-3"
//                             >
//                               <div>
//                                 <div className="font-medium">{transaction.type}</div>
//                                 <div className="text-sm text-muted-foreground">{transaction.date}</div>
//                               </div>
//                               <div className="flex flex-col items-end">
//                                 <div className="font-medium">{transaction.amount}</div>
//                                 <Badge className={transaction.status === "Completed" ? "bg-green-500" : "bg-red-500"}>
//                                   {transaction.status}
//                                 </Badge>
//                               </div>
//                             </div>
//                           ))}
//                         </div>
//                       </ScrollArea>
//                     </TabsContent>
//                     <TabsContent value="activities" className="mt-4">
//                       <ScrollArea className="h-[300px]">
//                         <div className="space-y-4">
//                           {activities.map((activity) => (
//                             <div key={activity.id} className="rounded-lg border p-3">
//                               <div className="flex items-center justify-between">
//                                 <div className="font-medium">{activity.action}</div>
//                                 <div className="text-sm text-muted-foreground">{activity.date}</div>
//                               </div>
//                               <div className="mt-1 text-sm text-muted-foreground">
//                                 {activity.ip} • {activity.device}
//                               </div>
//                             </div>
//                           ))}
//                         </div>
//                       </ScrollArea>
//                     </TabsContent>
//                   </Tabs>
//                 </CardContent>
//               </Card>
//               <Card>
//                 <CardHeader className="p-4">
//                   <CardTitle>User Actions</CardTitle>
//                 </CardHeader>
//                 <CardContent className="p-4 space-y-2">
//                   <Button variant="destructive" className="w-full" onClick={() => setBlockDialogOpen(true)}>
//                     <UserX className="mr-2 h-4 w-4" />
//                     Block User
//                   </Button>
//                   <Button
//                     variant="outline"
//                     className="w-full text-yellow-600"
//                     onClick={() => setSuspendDialogOpen(true)}
//                   >
//                     <Clock className="mr-2 h-4 w-4" />
//                     Suspend User
//                   </Button>
//                 </CardContent>
//               </Card>
//             </div>
//           )}
//         </main>
//       </div>

//       {/* Block User Dialog */}
//       <Dialog open={blockDialogOpen} onOpenChange={setBlockDialogOpen}>
//         <DialogContent>
//           <DialogHeader>
//             <DialogTitle>Block User</DialogTitle>
//             <DialogDescription>
//               Are you sure you want to block {selectedUser?.name}? This will prevent them from accessing the platform.
//             </DialogDescription>
//           </DialogHeader>
//           <div className="space-y-4 py-2">
//             <div className="space-y-2">
//               <Label htmlFor="reason">Reason for blocking</Label>
//               <Input id="reason" placeholder="Enter reason for blocking" />
//             </div>
//             <div className="flex items-center space-x-2">
//               <Checkbox id="notify" />
//               <Label htmlFor="notify">Notify user via email</Label>
//             </div>
//           </div>
//           <DialogFooter>
//             <Button variant="outline" onClick={() => setBlockDialogOpen(false)}>
//               Cancel
//             </Button>
//             <Button variant="destructive" onClick={handleBlockUser}>
//               Block User
//             </Button>
//           </DialogFooter>
//         </DialogContent>
//       </Dialog>

//       {/* Suspend User Dialog */}
//       <Dialog open={suspendDialogOpen} onOpenChange={setSuspendDialogOpen}>
//         <DialogContent>
//           <DialogHeader>
//             <DialogTitle>Suspend User</DialogTitle>
//             <DialogDescription>Temporarily suspend {selectedUser?.name} from accessing the platform.</DialogDescription>
//           </DialogHeader>
//           <div className="space-y-4 py-2">
//             <div className="space-y-2">
//               <Label htmlFor="suspension-period">Suspension Period</Label>
//               <Select value={suspensionPeriod} onValueChange={setSuspensionPeriod}>
//                 <SelectTrigger>
//                   <SelectValue placeholder="Select period" />
//                 </SelectTrigger>
//                 <SelectContent>
//                   <SelectItem value="1">1 day</SelectItem>
//                   <SelectItem value="3">3 days</SelectItem>
//                   <SelectItem value="7">7 days</SelectItem>
//                   <SelectItem value="14">14 days</SelectItem>
//                   <SelectItem value="30">30 days</SelectItem>
//                 </SelectContent>
//               </Select>
//             </div>
//             <div className="space-y-2">
//               <Label htmlFor="suspension-reason">Reason for suspension</Label>
//               <Input id="suspension-reason" placeholder="Enter reason for suspension" />
//             </div>
//             <div className="flex items-center space-x-2">
//               <Checkbox id="notify-suspension" />
//               <Label htmlFor="notify-suspension">Notify user via email</Label>
//             </div>
//           </div>
//           <DialogFooter>
//             <Button variant="outline" onClick={() => setSuspendDialogOpen(false)}>
//               Cancel
//             </Button>
//             <Button variant="default" onClick={handleSuspendUser}>
//               Suspend User
//             </Button>
//           </DialogFooter>
//         </DialogContent>
//       </Dialog>
//     </div>
//   )
// }
