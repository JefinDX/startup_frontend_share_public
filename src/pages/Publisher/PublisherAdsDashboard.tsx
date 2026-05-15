"use client";

import { Line, LineChart, ResponsiveContainer } from "recharts";
import {
  ArrowUp,
  BarChart3,
  Bell,
  CreditCard,
  DollarSign,
  HelpCircle,
  LayoutDashboard,
  Menu,
  Plus,
  Search,
  Settings,
  Users,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  TableHead,
  TableRow,
  TableHeader,
  TableCell,
  TableBody,
  Table,
} from "@/components/ui/table";

const data = [
  {
    name: "Jan",
    total: 2400,
  },
  {
    name: "Feb",
    total: 1398,
  },
  {
    name: "Mar",
    total: 9800,
  },
  {
    name: "Apr",
    total: 3908,
  },
  {
    name: "May",
    total: 4800,
  },
  {
    name: "Jun",
    total: 3800,
  },
  {
    name: "Jul",
    total: 4300,
  },
];

export default function PublisherDashboardPage() {
  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <div className="hidden w-64 flex-col border-r bg-gray-50/40 p-6 lg:flex">
        <div className="flex items-center gap-2 font-semibold">
          <BarChart3 className="h-6 w-6" />
          <span>Ads Dashboard</span>
        </div>
        <nav className="mt-8 flex flex-1 flex-col gap-2">
          <Button variant="ghost" className="w-full justify-start gap-2">
            <LayoutDashboard className="h-4 w-4" />
            Dashboard
          </Button>
          <Button variant="ghost" className="w-full justify-start gap-2">
            <BarChart3 className="h-4 w-4" />
            Campaigns
          </Button>
          <Button variant="ghost" className="w-full justify-start gap-2">
            <Users className="h-4 w-4" />
            Audience
          </Button>
          <Button variant="ghost" className="w-full justify-start gap-2">
            <CreditCard className="h-4 w-4" />
            Billing
          </Button>
          <Button variant="ghost" className="w-full justify-start gap-2">
            <Settings className="h-4 w-4" />
            Settings
          </Button>
        </nav>
      </div>

      {/* Main Content */}
      <div className="flex-1">
        <header className="border-b">
          <div className="flex h-16 items-center gap-4 px-6">
            <Button variant="ghost" size="icon" className="lg:hidden">
              <Menu className="h-6 w-6" />
            </Button>
            <div className="flex-1">
              <form className="hidden lg:block">
                <div className="relative">
                  <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input
                    type="search"
                    placeholder="Search campaigns..."
                    className="w-96 pl-8 bg-white"
                  />
                </div>
              </form>
            </div>
            <Button variant="ghost" size="icon">
              <HelpCircle className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon">
              <Bell className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon">
              <img
                alt="Avatar"
                className="rounded-full"
                height="32"
                src="/placeholder.svg?height=32&width=32"
                style={{
                  aspectRatio: "32/32",
                  objectFit: "cover",
                }}
                width="32"
              />
            </Button>
          </div>
        </header>

        <main className="flex-1 space-y-4 p-8 pt-6">
          <div className="flex items-center justify-between space-y-2">
            <h2 className="text-3xl font-bold tracking-tight">Dashboard</h2>
            <div className="flex items-center space-x-2">
              <Button>
                <Plus className="mr-2 h-4 w-4" />
                New Campaign
              </Button>
            </div>
          </div>

          <Tabs defaultValue="overview" className="space-y-4">
            <TabsList>
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="analytics">Analytics</TabsTrigger>
              <TabsTrigger value="reports">Reports</TabsTrigger>
            </TabsList>
            <TabsContent value="overview" className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">
                      Total Spend
                    </CardTitle>
                    <DollarSign className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">$1,429.32</div>
                    <p className="text-xs text-muted-foreground">
                      +20.1% from last month
                    </p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">
                      Impressions
                    </CardTitle>
                    <Users className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">54.2K</div>
                    <p className="text-xs text-muted-foreground">
                      +10.5% from last month
                    </p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">
                      Clicks
                    </CardTitle>
                    <BarChart3 className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">12.5K</div>
                    <p className="text-xs text-muted-foreground">
                      +8.2% from last month
                    </p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">CTR</CardTitle>
                    <ArrowUp className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">2.34%</div>
                    <p className="text-xs text-muted-foreground">
                      +2.1% from last month
                    </p>
                  </CardContent>
                </Card>
              </div>

              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
                <Card className="col-span-4">
                  <CardHeader>
                    <CardTitle>Campaign Performance</CardTitle>
                  </CardHeader>
                  <CardContent className="pl-2">
                    <ResponsiveContainer width="100%" height={350}>
                      <LineChart data={data}>
                        <Line
                          type="monotone"
                          dataKey="total"
                          stroke="#8884d8"
                          strokeWidth={2}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>
                <Card className="col-span-3">
                  <CardHeader>
                    <CardTitle>Recent Campaigns</CardTitle>
                    <CardDescription>
                      You have 8 active campaigns
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Campaign</TableHead>
                          <TableHead>Status</TableHead>
                          <TableHead>Budget</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        <TableRow>
                          <TableCell>Summer Sale</TableCell>
                          <TableCell>Active</TableCell>
                          <TableCell>$2,000</TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell>New Product</TableCell>
                          <TableCell>Active</TableCell>
                          <TableCell>$1,500</TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell>Brand Awareness</TableCell>
                          <TableCell>Paused</TableCell>
                          <TableCell>$3,000</TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell>Holiday Special</TableCell>
                          <TableCell>Draft</TableCell>
                          <TableCell>$2,500</TableCell>
                        </TableRow>
                      </TableBody>
                    </Table>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </main>
      </div>
    </div>
  );
}

// "use client";

// import { Line, LineChart, ResponsiveContainer } from "recharts";
// import {
//   ArrowUp,
//   BarChart3,
//   Bell,
//   CreditCard,
//   DollarSign,
//   HelpCircle,
//   LayoutDashboard,
//   Menu,
//   Plus,
//   Search,
//   Settings,
//   Users,
// } from "lucide-react";

// import { Button } from "@/components/ui/button";
// import {
//   Card,
//   CardContent,
//   CardDescription,
//   CardHeader,
//   CardTitle,
// } from "@/components/ui/card";
// import { Input } from "@/components/ui/input";
// import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
// import {
//   TableHead,
//   TableRow,
//   TableHeader,
//   TableCell,
//   TableBody,
//   Table,
// } from "@/components/ui/table";

// const data = [
//   {
//     name: "Jan",
//     total: 2400,
//   },
//   {
//     name: "Feb",
//     total: 1398,
//   },
//   {
//     name: "Mar",
//     total: 9800,
//   },
//   {
//     name: "Apr",
//     total: 3908,
//   },
//   {
//     name: "May",
//     total: 4800,
//   },
//   {
//     name: "Jun",
//     total: 3800,
//   },
//   {
//     name: "Jul",
//     total: 4300,
//   },
// ];

// export default function DashboardPage() {
//   return (
//     <div className="flex min-h-screen">
//       {/* Sidebar */}
//       <div className="hidden w-64 flex-col border-r bg-gray-50/40 p-6 lg:flex">
//         <div className="flex items-center gap-2 font-semibold">
//           <BarChart3 className="h-6 w-6" />
//           <span>Ads Dashboard</span>
//         </div>
//         <nav className="mt-8 flex flex-1 flex-col gap-2">
//           <Button variant="ghost" className="w-full justify-start gap-2">
//             <LayoutDashboard className="h-4 w-4" />
//             Dashboard
//           </Button>
//           <Button variant="ghost" className="w-full justify-start gap-2">
//             <BarChart3 className="h-4 w-4" />
//             Campaigns
//           </Button>
//           <Button variant="ghost" className="w-full justify-start gap-2">
//             <Users className="h-4 w-4" />
//             Audience
//           </Button>
//           <Button variant="ghost" className="w-full justify-start gap-2">
//             <CreditCard className="h-4 w-4" />
//             Billing
//           </Button>
//           <Button variant="ghost" className="w-full justify-start gap-2">
//             <Settings className="h-4 w-4" />
//             Settings
//           </Button>
//         </nav>
//       </div>

//       {/* Main Content */}
//       <div className="flex-1">
//         <header className="border-b">
//           <div className="flex h-16 items-center gap-4 px-6">
//             <Button variant="ghost" size="icon" className="lg:hidden">
//               <Menu className="h-6 w-6" />
//             </Button>
//             <div className="flex-1">
//               <form className="hidden lg:block">
//                 <div className="relative">
//                   <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
//                   <Input
//                     type="search"
//                     placeholder="Search campaigns..."
//                     className="w-96 pl-8 bg-white"
//                   />
//                 </div>
//               </form>
//             </div>
//             <Button variant="ghost" size="icon">
//               <HelpCircle className="h-5 w-5" />
//             </Button>
//             <Button variant="ghost" size="icon">
//               <Bell className="h-5 w-5" />
//             </Button>
//             <Button variant="ghost" size="icon">
//               <img
//                 alt="Avatar"
//                 className="rounded-full"
//                 height="32"
//                 src="/placeholder.svg?height=32&width=32"
//                 style={{
//                   aspectRatio: "32/32",
//                   objectFit: "cover",
//                 }}
//                 width="32"
//               />
//             </Button>
//           </div>
//         </header>

//         <main className="flex-1 space-y-4 p-8 pt-6">
//           <div className="flex items-center justify-between space-y-2">
//             <h2 className="text-3xl font-bold tracking-tight">Dashboard</h2>
//             <div className="flex items-center space-x-2">
//               <Button>
//                 <Plus className="mr-2 h-4 w-4" />
//                 New Campaign
//               </Button>
//             </div>
//           </div>

//           <Tabs defaultValue="overview" className="space-y-4">
//             <TabsList>
//               <TabsTrigger value="overview">Overview</TabsTrigger>
//               <TabsTrigger value="analytics">Analytics</TabsTrigger>
//               <TabsTrigger value="reports">Reports</TabsTrigger>
//             </TabsList>
//             <TabsContent value="overview" className="space-y-4">
//               <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
//                 <Card>
//                   <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
//                     <CardTitle className="text-sm font-medium">
//                       Total Spend
//                     </CardTitle>
//                     <DollarSign className="h-4 w-4 text-muted-foreground" />
//                   </CardHeader>
//                   <CardContent>
//                     <div className="text-2xl font-bold">$1,429.32</div>
//                     <p className="text-xs text-muted-foreground">
//                       +20.1% from last month
//                     </p>
//                   </CardContent>
//                 </Card>
//                 <Card>
//                   <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
//                     <CardTitle className="text-sm font-medium">
//                       Impressions
//                     </CardTitle>
//                     <Users className="h-4 w-4 text-muted-foreground" />
//                   </CardHeader>
//                   <CardContent>
//                     <div className="text-2xl font-bold">54.2K</div>
//                     <p className="text-xs text-muted-foreground">
//                       +10.5% from last month
//                     </p>
//                   </CardContent>
//                 </Card>
//                 <Card>
//                   <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
//                     <CardTitle className="text-sm font-medium">
//                       Clicks
//                     </CardTitle>
//                     <BarChart3 className="h-4 w-4 text-muted-foreground" />
//                   </CardHeader>
//                   <CardContent>
//                     <div className="text-2xl font-bold">12.5K</div>
//                     <p className="text-xs text-muted-foreground">
//                       +8.2% from last month
//                     </p>
//                   </CardContent>
//                 </Card>
//                 <Card>
//                   <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
//                     <CardTitle className="text-sm font-medium">CTR</CardTitle>
//                     <ArrowUp className="h-4 w-4 text-muted-foreground" />
//                   </CardHeader>
//                   <CardContent>
//                     <div className="text-2xl font-bold">2.34%</div>
//                     <p className="text-xs text-muted-foreground">
//                       +2.1% from last month
//                     </p>
//                   </CardContent>
//                 </Card>
//               </div>

//               <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
//                 <Card className="col-span-4">
//                   <CardHeader>
//                     <CardTitle>Campaign Performance</CardTitle>
//                   </CardHeader>
//                   <CardContent className="pl-2">
//                     <ResponsiveContainer width="100%" height={350}>
//                       <LineChart data={data}>
//                         <Line
//                           type="monotone"
//                           dataKey="total"
//                           stroke="#8884d8"
//                           strokeWidth={2}
//                         />
//                       </LineChart>
//                     </ResponsiveContainer>
//                   </CardContent>
//                 </Card>
//                 <Card className="col-span-3">
//                   <CardHeader>
//                     <CardTitle>Recent Campaigns</CardTitle>
//                     <CardDescription>
//                       You have 8 active campaigns
//                     </CardDescription>
//                   </CardHeader>
//                   <CardContent>
//                     <Table>
//                       <TableHeader>
//                         <TableRow>
//                           <TableHead>Campaign</TableHead>
//                           <TableHead>Status</TableHead>
//                           <TableHead>Budget</TableHead>
//                         </TableRow>
//                       </TableHeader>
//                       <TableBody>
//                         <TableRow>
//                           <TableCell>Summer Sale</TableCell>
//                           <TableCell>Active</TableCell>
//                           <TableCell>$2,000</TableCell>
//                         </TableRow>
//                         <TableRow>
//                           <TableCell>New Product</TableCell>
//                           <TableCell>Active</TableCell>
//                           <TableCell>$1,500</TableCell>
//                         </TableRow>
//                         <TableRow>
//                           <TableCell>Brand Awareness</TableCell>
//                           <TableCell>Paused</TableCell>
//                           <TableCell>$3,000</TableCell>
//                         </TableRow>
//                         <TableRow>
//                           <TableCell>Holiday Special</TableCell>
//                           <TableCell>Draft</TableCell>
//                           <TableCell>$2,500</TableCell>
//                         </TableRow>
//                       </TableBody>
//                     </Table>
//                   </CardContent>
//                 </Card>
//               </div>
//             </TabsContent>
//           </Tabs>
//         </main>
//       </div>
//     </div>
//   );
// }
