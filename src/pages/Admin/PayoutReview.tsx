"use client";

import { useState } from "react";
import {
  ArrowUpDown,
  Check,
  Clock,
  Download,
  Filter,
  MoreHorizontal,
  Search,
  X,
} from "lucide-react";
import { format } from "date-fns";

import { Badge } from "@/components/ui/badge02";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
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
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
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

// Types for our data
type PayoutStatus = "pending" | "approved" | "rejected" | "under_review";
type RedemptionType = "bank_transfer" | "paypal" | "crypto" | "gift_card";

interface PayoutRequest {
  id: string;
  requestorName: string;
  email: string;
  amount: number;
  balance: number;
  requestedAt: Date;
  redemptionType: RedemptionType;
  status: PayoutStatus;
  accountDetails: string;
}

// Sample data
const payoutRequests: PayoutRequest[] = [
  {
    id: "PR-7829",
    requestorName: "Alex Johnson",
    email: "alex.johnson@example.com",
    amount: 1250.0,
    balance: 3750.0,
    requestedAt: new Date("2025-03-01T10:30:00"),
    redemptionType: "bank_transfer",
    status: "pending",
    accountDetails: "Bank of America - ****4567",
  },
  {
    id: "PR-7830",
    requestorName: "Sarah Williams",
    email: "sarah.w@example.com",
    amount: 850.0,
    balance: 150.0,
    requestedAt: new Date("2025-03-02T14:45:00"),
    redemptionType: "paypal",
    status: "approved",
    accountDetails: "sarah.w@example.com",
  },
  {
    id: "PR-7831",
    requestorName: "Michael Chen",
    email: "m.chen@example.com",
    amount: 3000.0,
    balance: 500.0,
    requestedAt: new Date("2025-03-03T09:15:00"),
    redemptionType: "crypto",
    status: "rejected",
    accountDetails: "0x1a2b3c4d5e6f7g8h9i0j",
  },
  {
    id: "PR-7832",
    requestorName: "Emily Davis",
    email: "emily.davis@example.com",
    amount: 500.0,
    balance: 1200.0,
    requestedAt: new Date("2025-03-03T16:20:00"),
    redemptionType: "gift_card",
    status: "under_review",
    accountDetails: "Amazon Gift Card",
  },
  {
    id: "PR-7833",
    requestorName: "James Wilson",
    email: "j.wilson@example.com",
    amount: 1800.0,
    balance: 200.0,
    requestedAt: new Date("2025-03-04T11:10:00"),
    redemptionType: "bank_transfer",
    status: "pending",
    accountDetails: "Chase Bank - ****7890",
  },
];

export default function AdminPayoutRequests() {
  const [requests, setRequests] = useState<PayoutRequest[]>(payoutRequests);
  const [selectedRequest, setSelectedRequest] = useState<PayoutRequest | null>(
    null
  );
  const [actionDialogOpen, setActionDialogOpen] = useState(false);
  const [actionType, setActionType] = useState<
    "approve" | "reject" | "review" | null
  >(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<PayoutStatus | "all">("all");

  // Filter requests based on search query and status filter
  const filteredRequests = requests.filter((request) => {
    const matchesSearch =
      request.requestorName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      request.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      request.id.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus =
      statusFilter === "all" || request.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  // Handle opening the action dialog
  const handleActionClick = (
    request: PayoutRequest,
    action: "approve" | "reject" | "review"
  ) => {
    setSelectedRequest(request);
    setActionType(action);
    setActionDialogOpen(true);
  };

  // Handle confirming the action
  const handleConfirmAction = () => {
    if (!selectedRequest || !actionType) return;

    const updatedRequests = requests.map((req) => {
      if (req.id === selectedRequest.id) {
        const newStatus: PayoutStatus =
          actionType === "approve"
            ? "approved"
            : actionType === "reject"
              ? "rejected"
              : "under_review";

        return { ...req, status: newStatus };
      }
      return req;
    });

    setRequests(updatedRequests);
    setActionDialogOpen(false);
    setSelectedRequest(null);
    setActionType(null);
  };

  // Format redemption type for display
  const formatRedemptionType = (type: RedemptionType) => {
    return type
      .split("_")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
  };

  return (
    <div className="container mx-auto py-6">
      <Card>
        <CardHeader className="flex flex-col sm:flex-row items-start sm:items-center justify-between space-y-2 sm:space-y-0 pb-4">
          <div>
            <CardTitle className="text-2xl font-bold">
              Payout Requests
            </CardTitle>
            <CardDescription>
              Manage and review all payout requests from users
            </CardDescription>
          </div>
          <div className="flex items-center space-x-2">
            <Button variant="outline" size="sm">
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col sm:flex-row justify-between items-center mb-4 space-y-2 sm:space-y-0">
            <div className="relative w-full sm:w-64">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search requests..."
                className="pl-8 w-full"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <div className="flex items-center space-x-2 w-full sm:w-auto">
              <Select
                value={statusFilter}
                onValueChange={(value) =>
                  setStatusFilter(value as PayoutStatus | "all")
                }
              >
                <SelectTrigger className="w-full sm:w-[180px]">
                  <div className="flex items-center">
                    <Filter className="h-4 w-4 mr-2" />
                    <SelectValue placeholder="Filter by status" />
                  </div>
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Statuses</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="approved">Approved</SelectItem>
                  <SelectItem value="rejected">Rejected</SelectItem>
                  <SelectItem value="under_review">Under Review</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="rounded-md border overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[100px]">ID</TableHead>
                  <TableHead>Requestor</TableHead>
                  <TableHead className="hidden md:table-cell">Email</TableHead>
                  <TableHead>
                    <div className="flex items-center">
                      Amount
                      <ArrowUpDown className="ml-2 h-4 w-4" />
                    </div>
                  </TableHead>
                  <TableHead className="hidden md:table-cell">
                    Balance
                  </TableHead>
                  <TableHead className="hidden lg:table-cell">
                    Requested
                  </TableHead>
                  <TableHead className="hidden lg:table-cell">Type</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredRequests.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={9} className="h-24 text-center">
                      No payout requests found.
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredRequests.map((request) => (
                    <TableRow key={request.id}>
                      <TableCell className="font-medium">
                        {request.id}
                      </TableCell>
                      <TableCell>{request.requestorName}</TableCell>
                      <TableCell className="hidden md:table-cell">
                        {request.email}
                      </TableCell>
                      <TableCell>${request.amount.toFixed(2)}</TableCell>
                      <TableCell className="hidden md:table-cell">
                        ${request.balance.toFixed(2)}
                      </TableCell>
                      <TableCell className="hidden lg:table-cell">
                        {format(request.requestedAt, "MMM d, yyyy")}
                      </TableCell>
                      <TableCell className="hidden lg:table-cell">
                        {formatRedemptionType(request.redemptionType)}
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant={
                            request.status === "approved"
                              ? "success"
                              : request.status === "rejected"
                                ? "destructive"
                                : request.status === "under_review"
                                  ? "warning"
                                  : "outline"
                          }
                          className="capitalize"
                        >
                          {request.status === "approved" && (
                            <Check className="h-3 w-3 mr-1" />
                          )}
                          {request.status === "rejected" && (
                            <X className="h-3 w-3 mr-1" />
                          )}
                          {request.status === "under_review" && (
                            <Clock className="h-3 w-3 mr-1" />
                          )}
                          {request.status.replace("_", " ")}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="sm">
                              <MoreHorizontal className="h-4 w-4" />
                              <span className="sr-only">Open menu</span>
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem
                              onClick={() =>
                                handleActionClick(request, "approve")
                              }
                              disabled={request.status === "approved"}
                            >
                              <Check className="h-4 w-4 mr-2 text-green-500" />
                              Approve
                            </DropdownMenuItem>
                            <DropdownMenuItem
                              onClick={() =>
                                handleActionClick(request, "reject")
                              }
                              disabled={request.status === "rejected"}
                            >
                              <X className="h-4 w-4 mr-2 text-red-500" />
                              Reject
                            </DropdownMenuItem>
                            <DropdownMenuItem
                              onClick={() =>
                                handleActionClick(request, "review")
                              }
                              disabled={request.status === "under_review"}
                            >
                              <Clock className="h-4 w-4 mr-2 text-yellow-500" />
                              Mark as Under Review
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>

          <div className="flex items-center justify-end space-x-2 py-4">
            <div className="text-sm text-muted-foreground">
              Showing{" "}
              <span className="font-medium">{filteredRequests.length}</span> of{" "}
              <span className="font-medium">{requests.length}</span> requests
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Action Confirmation Dialog */}
      <Dialog open={actionDialogOpen} onOpenChange={setActionDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {actionType === "approve"
                ? "Approve Payout Request"
                : actionType === "reject"
                  ? "Reject Payout Request"
                  : "Mark Payout Request as Under Review"}
            </DialogTitle>
            <DialogDescription>
              {actionType === "approve"
                ? "Are you sure you want to approve this payout request? This will initiate the payment process."
                : actionType === "reject"
                  ? "Are you sure you want to reject this payout request? The user will be notified."
                  : "Are you sure you want to mark this request as under review? The user will be notified."}
            </DialogDescription>
          </DialogHeader>

          {selectedRequest && (
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-2 gap-2">
                <div className="text-sm font-medium">ID:</div>
                <div className="text-sm">{selectedRequest.id}</div>

                <div className="text-sm font-medium">Requestor:</div>
                <div className="text-sm">{selectedRequest.requestorName}</div>

                <div className="text-sm font-medium">Amount:</div>
                <div className="text-sm">
                  ${selectedRequest.amount.toFixed(2)}
                </div>

                <div className="text-sm font-medium">Redemption Type:</div>
                <div className="text-sm">
                  {formatRedemptionType(selectedRequest.redemptionType)}
                </div>

                <div className="text-sm font-medium">Account Details:</div>
                <div className="text-sm">{selectedRequest.accountDetails}</div>
              </div>
            </div>
          )}

          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setActionDialogOpen(false)}
            >
              Cancel
            </Button>
            <Button
              variant={actionType === "reject" ? "destructive" : "default"}
              onClick={handleConfirmAction}
            >
              Confirm
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
