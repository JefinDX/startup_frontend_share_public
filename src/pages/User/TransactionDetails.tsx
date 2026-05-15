"use client";

import {
  ArrowDownIcon,
  ArrowRightIcon,
  ArrowUpIcon,
  BellIcon,
  CreditCardIcon,
  DollarSignIcon,
  HomeIcon,
  SearchIcon,
  UserIcon,
  WalletIcon,
} from "lucide-react";
// import Link from "next/link"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function UserTransactionDetails() {
  return (
    <div className="grid min-h-screen w-full lg:grid-cols-[280px_1fr]">
      <div className="hidden border-r bg-muted/40 lg:block">
        <div className="flex h-full max-h-screen flex-col gap-2">
          <div className="flex h-[60px] items-center border-b px-6">
            {/* <Link className="flex items-center gap-2 font-semibold" href="#"> */}
            <WalletIcon className="h-6 w-6" />
            <span>Banking App</span>
            {/* </Link> */}
          </div>
          <div className="flex-1 overflow-auto py-2">
            <nav className="grid items-start px-4 text-sm font-medium">
              {/* <Link
                className="flex items-center gap-3 rounded-lg bg-secondary px-3 py-2 text-secondary-foreground transition-all hover:text-secondary-foreground"
                href="#"
              > */}
              <HomeIcon className="h-4 w-4" />
              Dashboard
              {/* </Link> */}
              {/* <Link
                className="flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary"
                href="#"
              > */}
              <CreditCardIcon className="h-4 w-4" />
              Cards
              {/* </Link> */}
              {/* <Link
                className="flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary"
                href="#"
              > */}
              <ArrowRightIcon className="h-4 w-4" />
              Transfers
              {/* </Link>
              <Link
                className="flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary"
                href="#"
              > */}
              <UserIcon className="h-4 w-4" />
              Profile
              {/* </Link> */}
            </nav>
          </div>
        </div>
      </div>
      <div className="flex flex-col">
        <header className="flex h-14 lg:h-[60px] items-center gap-4 border-b bg-muted/40 px-6">
          {/* <Link className="lg:hidden" href="#"> */}
          <WalletIcon className="h-6 w-6" />
          <span className="sr-only">Home</span>
          {/* </Link> */}
          <div className="w-full flex-1">
            <form>
              <div className="relative">
                <SearchIcon className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  className="w-full bg-white shadow-none appearance-none pl-8 md:w-2/3 lg:w-1/3"
                  placeholder="Search transactions..."
                  type="search"
                />
              </div>
            </form>
          </div>
          <Button className="rounded-full" size="icon" variant="ghost">
            <BellIcon className="h-4 w-4" />
            <span className="sr-only">Toggle notifications</span>
          </Button>
          <Avatar>
            <AvatarImage alt="User avatar" src="/placeholder-user.jpg" />
            <AvatarFallback>JP</AvatarFallback>
          </Avatar>
        </header>
        <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-6">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  Total Balance
                </CardTitle>
                <DollarSignIcon className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">$45,231.89</div>
                <p className="text-xs text-muted-foreground">
                  +20.1% from last month
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  Pending Transactions
                </CardTitle>
                <CreditCardIcon className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">3</div>
                <p className="text-xs text-muted-foreground">
                  -2 since last login
                </p>
              </CardContent>
            </Card>
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
            <Card className="lg:col-span-4">
              <CardHeader>
                <CardTitle>Recent Transactions</CardTitle>
                <CardDescription>
                  You have made 15 transactions this month.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Description</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead className="text-right">Amount</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    <TableRow>
                      <TableCell>Amazon Purchase</TableCell>
                      <TableCell>
                        <Badge variant="destructive">
                          <ArrowUpIcon className="mr-1 h-3 w-3" />
                          Debit
                        </Badge>
                      </TableCell>
                      <TableCell>Mar 12</TableCell>
                      <TableCell className="text-right">-$123.45</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell>Salary Deposit</TableCell>
                      <TableCell>
                        <Badge variant="secondary">
                          <ArrowDownIcon className="mr-1 h-3 w-3" />
                          Credit
                        </Badge>
                      </TableCell>
                      <TableCell>Mar 10</TableCell>
                      <TableCell className="text-right">+$4,500.00</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell>Grocery Store</TableCell>
                      <TableCell>
                        <Badge variant="destructive">
                          <ArrowUpIcon className="mr-1 h-3 w-3" />
                          Debit
                        </Badge>
                      </TableCell>
                      <TableCell>Mar 9</TableCell>
                      <TableCell className="text-right">-$89.32</TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
            <Card className="lg:col-span-3">
              <CardHeader>
                <CardTitle>Account Details</CardTitle>
                <CardDescription>
                  Manage your account information and settings.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Tabs defaultValue="details" className="w-full">
                  <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="details">Details</TabsTrigger>
                    <TabsTrigger value="settings">Settings</TabsTrigger>
                  </TabsList>
                  <TabsContent value="details">
                    <div className="grid gap-4">
                      <div className="grid gap-2">
                        <Label>Account Number</Label>
                        <Input disabled value="**** **** **** 1234" />
                      </div>
                      <div className="grid gap-2">
                        <Label>Account Type</Label>
                        <Input disabled value="Checking Account" />
                      </div>
                      <div className="grid gap-2">
                        <Label>Branch</Label>
                        <Input disabled value="Main Street Branch" />
                      </div>
                    </div>
                  </TabsContent>
                  <TabsContent value="settings">
                    <div className="grid gap-4">
                      <div className="grid gap-2">
                        <Label>Email Notifications</Label>
                        <Select defaultValue="all">
                          <SelectTrigger>
                            <SelectValue placeholder="Select notification preference" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="all">
                              All Transactions
                            </SelectItem>
                            <SelectItem value="important">
                              Important Only
                            </SelectItem>
                            <SelectItem value="none">None</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </TabsContent>
                </Tabs>
              </CardContent>
              <CardFooter>
                <Dialog>
                  <DialogTrigger asChild>
                    <Button className="w-full">Make a Withdrawal</Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Make a Withdrawal</DialogTitle>
                      <DialogDescription>
                        Enter the amount you would like to withdraw from your
                        account.
                      </DialogDescription>
                    </DialogHeader>
                    <div className="grid gap-4 py-4">
                      <div className="grid gap-2">
                        <Label htmlFor="amount">Amount</Label>
                        <Input
                          id="amount"
                          placeholder="Enter amount"
                          type="number"
                        />
                      </div>
                      <div className="grid gap-2">
                        <Label htmlFor="description">
                          Description (Optional)
                        </Label>
                        <Input id="description" placeholder="Add a note" />
                      </div>
                    </div>
                    <DialogFooter>
                      <Button type="submit">Confirm Withdrawal</Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              </CardFooter>
            </Card>
          </div>
        </main>
      </div>
    </div>
  );
}

// V0 original code below
// "use client"

// import { ArrowDownIcon, ArrowRightIcon, ArrowUpIcon, BellIcon, CreditCardIcon, DollarSignIcon, HomeIcon, SearchIcon, UserIcon, WalletIcon } from 'lucide-react'
// import Link from "next/link"

// import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
// import { Badge } from "@/components/ui/badge"
// import { Button } from "@/components/ui/button"
// import {
//   Card,
//   CardContent,
//   CardDescription,
//   CardFooter,
//   CardHeader,
//   CardTitle,
// } from "@/components/ui/card"
// import {
//   Dialog,
//   DialogContent,
//   DialogDescription,
//   DialogFooter,
//   DialogHeader,
//   DialogTitle,
//   DialogTrigger,
// } from "@/components/ui/dialog"
// import { Input } from "@/components/ui/input"
// import { Label } from "@/components/ui/label"
// import {
//   Select,
//   SelectContent,
//   SelectItem,
//   SelectTrigger,
//   SelectValue,
// } from "@/components/ui/select"
// import {
//   Table,
//   TableBody,
//   TableCell,
//   TableHead,
//   TableHeader,
//   TableRow,
// } from "@/components/ui/table"
// import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

// export default function BankingDashboard() {
//   return (
//     <div className="grid min-h-screen w-full lg:grid-cols-[280px_1fr]">
//       <div className="hidden border-r bg-muted/40 lg:block">
//         <div className="flex h-full max-h-screen flex-col gap-2">
//           <div className="flex h-[60px] items-center border-b px-6">
//             <Link className="flex items-center gap-2 font-semibold" href="#">
//               <WalletIcon className="h-6 w-6" />
//               <span>Banking App</span>
//             </Link>
//           </div>
//           <div className="flex-1 overflow-auto py-2">
//             <nav className="grid items-start px-4 text-sm font-medium">
//               <Link
//                 className="flex items-center gap-3 rounded-lg bg-secondary px-3 py-2 text-secondary-foreground transition-all hover:text-secondary-foreground"
//                 href="#"
//               >
//                 <HomeIcon className="h-4 w-4" />
//                 Dashboard
//               </Link>
//               <Link
//                 className="flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary"
//                 href="#"
//               >
//                 <CreditCardIcon className="h-4 w-4" />
//                 Cards
//               </Link>
//               <Link
//                 className="flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary"
//                 href="#"
//               >
//                 <ArrowRightIcon className="h-4 w-4" />
//                 Transfers
//               </Link>
//               <Link
//                 className="flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary"
//                 href="#"
//               >
//                 <UserIcon className="h-4 w-4" />
//                 Profile
//               </Link>
//             </nav>
//           </div>
//         </div>
//       </div>
//       <div className="flex flex-col">
//         <header className="flex h-14 lg:h-[60px] items-center gap-4 border-b bg-muted/40 px-6">
//           <Link className="lg:hidden" href="#">
//             <WalletIcon className="h-6 w-6" />
//             <span className="sr-only">Home</span>
//           </Link>
//           <div className="w-full flex-1">
//             <form>
//               <div className="relative">
//                 <SearchIcon className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
//                 <Input
//                   className="w-full bg-white shadow-none appearance-none pl-8 md:w-2/3 lg:w-1/3"
//                   placeholder="Search transactions..."
//                   type="search"
//                 />
//               </div>
//             </form>
//           </div>
//           <Button
//             className="rounded-full"
//             size="icon"
//             variant="ghost"
//           >
//             <BellIcon className="h-4 w-4" />
//             <span className="sr-only">Toggle notifications</span>
//           </Button>
//           <Avatar>
//             <AvatarImage alt="User avatar" src="/placeholder-user.jpg" />
//             <AvatarFallback>JP</AvatarFallback>
//           </Avatar>
//         </header>
//         <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-6">
//           <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
//             <Card>
//               <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
//                 <CardTitle className="text-sm font-medium">Total Balance</CardTitle>
//                 <DollarSignIcon className="h-4 w-4 text-muted-foreground" />
//               </CardHeader>
//               <CardContent>
//                 <div className="text-2xl font-bold">$45,231.89</div>
//                 <p className="text-xs text-muted-foreground">
//                   +20.1% from last month
//                 </p>
//               </CardContent>
//             </Card>
//             <Card>
//               <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
//                 <CardTitle className="text-sm font-medium">
//                   Pending Transactions
//                 </CardTitle>
//                 <CreditCardIcon className="h-4 w-4 text-muted-foreground" />
//               </CardHeader>
//               <CardContent>
//                 <div className="text-2xl font-bold">3</div>
//                 <p className="text-xs text-muted-foreground">
//                   -2 since last login
//                 </p>
//               </CardContent>
//             </Card>
//           </div>
//           <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
//             <Card className="lg:col-span-4">
//               <CardHeader>
//                 <CardTitle>Recent Transactions</CardTitle>
//                 <CardDescription>
//                   You have made 15 transactions this month.
//                 </CardDescription>
//               </CardHeader>
//               <CardContent>
//                 <Table>
//                   <TableHeader>
//                     <TableRow>
//                       <TableHead>Description</TableHead>
//                       <TableHead>Type</TableHead>
//                       <TableHead>Date</TableHead>
//                       <TableHead className="text-right">Amount</TableHead>
//                     </TableRow>
//                   </TableHeader>
//                   <TableBody>
//                     <TableRow>
//                       <TableCell>Amazon Purchase</TableCell>
//                       <TableCell>
//                         <Badge variant="destructive">
//                           <ArrowUpIcon className="mr-1 h-3 w-3" />
//                           Debit
//                         </Badge>
//                       </TableCell>
//                       <TableCell>Mar 12</TableCell>
//                       <TableCell className="text-right">-$123.45</TableCell>
//                     </TableRow>
//                     <TableRow>
//                       <TableCell>Salary Deposit</TableCell>
//                       <TableCell>
//                         <Badge variant="secondary">
//                           <ArrowDownIcon className="mr-1 h-3 w-3" />
//                           Credit
//                         </Badge>
//                       </TableCell>
//                       <TableCell>Mar 10</TableCell>
//                       <TableCell className="text-right">+$4,500.00</TableCell>
//                     </TableRow>
//                     <TableRow>
//                       <TableCell>Grocery Store</TableCell>
//                       <TableCell>
//                         <Badge variant="destructive">
//                           <ArrowUpIcon className="mr-1 h-3 w-3" />
//                           Debit
//                         </Badge>
//                       </TableCell>
//                       <TableCell>Mar 9</TableCell>
//                       <TableCell className="text-right">-$89.32</TableCell>
//                     </TableRow>
//                   </TableBody>
//                 </Table>
//               </CardContent>
//             </Card>
//             <Card className="lg:col-span-3">
//               <CardHeader>
//                 <CardTitle>Account Details</CardTitle>
//                 <CardDescription>
//                   Manage your account information and settings.
//                 </CardDescription>
//               </CardHeader>
//               <CardContent>
//                 <Tabs defaultValue="details" className="w-full">
//                   <TabsList className="grid w-full grid-cols-2">
//                     <TabsTrigger value="details">Details</TabsTrigger>
//                     <TabsTrigger value="settings">Settings</TabsTrigger>
//                   </TabsList>
//                   <TabsContent value="details">
//                     <div className="grid gap-4">
//                       <div className="grid gap-2">
//                         <Label>Account Number</Label>
//                         <Input disabled value="**** **** **** 1234" />
//                       </div>
//                       <div className="grid gap-2">
//                         <Label>Account Type</Label>
//                         <Input disabled value="Checking Account" />
//                       </div>
//                       <div className="grid gap-2">
//                         <Label>Branch</Label>
//                         <Input disabled value="Main Street Branch" />
//                       </div>
//                     </div>
//                   </TabsContent>
//                   <TabsContent value="settings">
//                     <div className="grid gap-4">
//                       <div className="grid gap-2">
//                         <Label>Email Notifications</Label>
//                         <Select defaultValue="all">
//                           <SelectTrigger>
//                             <SelectValue placeholder="Select notification preference" />
//                           </SelectTrigger>
//                           <SelectContent>
//                             <SelectItem value="all">All Transactions</SelectItem>
//                             <SelectItem value="important">
//                               Important Only
//                             </SelectItem>
//                             <SelectItem value="none">None</SelectItem>
//                           </SelectContent>
//                         </Select>
//                       </div>
//                     </div>
//                   </TabsContent>
//                 </Tabs>
//               </CardContent>
//               <CardFooter>
//                 <Dialog>
//                   <DialogTrigger asChild>
//                     <Button className="w-full">Make a Withdrawal</Button>
//                   </DialogTrigger>
//                   <DialogContent>
//                     <DialogHeader>
//                       <DialogTitle>Make a Withdrawal</DialogTitle>
//                       <DialogDescription>
//                         Enter the amount you would like to withdraw from your
//                         account.
//                       </DialogDescription>
//                     </DialogHeader>
//                     <div className="grid gap-4 py-4">
//                       <div className="grid gap-2">
//                         <Label htmlFor="amount">Amount</Label>
//                         <Input
//                           id="amount"
//                           placeholder="Enter amount"
//                           type="number"
//                         />
//                       </div>
//                       <div className="grid gap-2">
//                         <Label htmlFor="description">Description (Optional)</Label>
//                         <Input id="description" placeholder="Add a note" />
//                       </div>
//                     </div>
//                     <DialogFooter>
//                       <Button type="submit">Confirm Withdrawal</Button>
//                     </DialogFooter>
//                   </DialogContent>
//                 </Dialog>
//               </CardFooter>
//             </Card>
//           </div>
//         </main>
//       </div>
//     </div>
//   )
// }
