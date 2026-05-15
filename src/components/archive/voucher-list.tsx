import { useState } from "react";
import { Img } from "react-image";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { AlertCircle, CheckCircle2 } from "lucide-react";

// Mock data for vouchers
const vouchers = [
  {
    id: 1,
    title: "Amazon Gift Card",
    description: "Redeem for purchases on Amazon",
    image: "/placeholder.svg?height=200&width=300",
    worth: 25,
    points: 2500,
  },
  {
    id: 2,
    title: "Starbucks Coffee",
    description: "Free coffee or beverage of your choice",
    image: "/placeholder.svg?height=200&width=300",
    worth: 10,
    points: 1000,
  },
  {
    id: 3,
    title: "Netflix Subscription",
    description: "One month of Netflix Premium",
    image: "/placeholder.svg?height=200&width=300",
    worth: 20,
    points: 2000,
  },
  {
    id: 4,
    title: "Uber Ride Credit",
    description: "Credit towards your next Uber ride",
    image: "/placeholder.svg?height=200&width=300",
    worth: 15,
    points: 1500,
  },
  {
    id: 5,
    title: "Spotify Premium",
    description: "One month of ad-free music",
    image: "/placeholder.svg?height=200&width=300",
    worth: 12,
    points: 1200,
  },
  {
    id: 6,
    title: "Movie Tickets",
    description: "Two tickets to any movie",
    image: "/placeholder.svg?height=200&width=300",
    worth: 30,
    points: 3000,
  },
];

export default function VoucherList() {
  const [selectedVoucher, setSelectedVoucher] = useState<
    (typeof vouchers)[0] | null
  >(null);
  const [confirmDialogOpen, setConfirmDialogOpen] = useState(false);
  const [successDialogOpen, setSuccessDialogOpen] = useState(false);
  const userPoints = 5000; // In a real app, this would come from an API or database

  const handleRedeem = (voucher: (typeof vouchers)[0]) => {
    setSelectedVoucher(voucher);
    setConfirmDialogOpen(true);
  };

  const confirmRedemption = () => {
    setConfirmDialogOpen(false);
    // In a real app, you would make an API call to redeem the voucher
    // and update the user's point balance
    setSuccessDialogOpen(true);
  };

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {vouchers.map((voucher) => (
          <Card
            key={voucher.id}
            className="overflow-hidden flex flex-col h-full"
          >
            <div className="relative h-48 w-full">
              <Img
                src={voucher.image || "/placeholder.svg"}
                alt={voucher.title}
                // fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
            </div>
            <CardHeader className="pb-2">
              <div className="flex justify-between items-start">
                <h3 className="text-xl font-semibold">{voucher.title}</h3>
                <Badge variant="outline" className="bg-primary/10 text-primary">
                  ${voucher.worth}
                </Badge>
              </div>
              <p className="text-sm text-muted-foreground">
                {voucher.description}
              </p>
            </CardHeader>
            <CardContent className="flex-grow">
              <div className="flex items-center justify-between">
                <div className="flex items-baseline">
                  <span className="text-2xl font-bold">
                    {voucher.points.toLocaleString()}
                  </span>
                  <span className="ml-1 text-sm text-muted-foreground">
                    points
                  </span>
                </div>
              </div>
            </CardContent>
            <CardFooter>
              <Button
                onClick={() => handleRedeem(voucher)}
                className="w-full"
                variant={userPoints >= voucher.points ? "default" : "outline"}
                disabled={userPoints < voucher.points}
              >
                {userPoints >= voucher.points
                  ? "Redeem Now"
                  : "Not Enough Points"}
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>

      {/* Confirmation Dialog */}
      <Dialog open={confirmDialogOpen} onOpenChange={setConfirmDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Confirm Redemption</DialogTitle>
            <DialogDescription>
              Are you sure you want to redeem this voucher? This action cannot
              be undone.
            </DialogDescription>
          </DialogHeader>
          {selectedVoucher && (
            <div className="flex items-start gap-4 py-4">
              <div className="relative h-20 w-20 flex-shrink-0 overflow-hidden rounded-md">
                <img
                  src={selectedVoucher.image || "/placeholder.svg"}
                  alt={selectedVoucher.title}
                  // fill
                  className="object-cover"
                />
              </div>
              <div>
                <h4 className="font-semibold">{selectedVoucher.title}</h4>
                <p className="text-sm text-muted-foreground">
                  {selectedVoucher.description}
                </p>
                <div className="mt-2 flex items-center gap-2">
                  <AlertCircle className="h-4 w-4 text-amber-500" />
                  <span className="text-sm">
                    This will deduct {selectedVoucher.points.toLocaleString()}{" "}
                    points from your balance
                  </span>
                </div>
              </div>
            </div>
          )}
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setConfirmDialogOpen(false)}
            >
              Cancel
            </Button>
            <Button onClick={confirmRedemption}>Confirm Redemption</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Success Dialog */}
      <Dialog open={successDialogOpen} onOpenChange={setSuccessDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-green-500" />
              Voucher Redeemed Successfully
            </DialogTitle>
          </DialogHeader>
          {selectedVoucher && (
            <div className="py-4">
              <p>
                You have successfully redeemed the{" "}
                <strong>{selectedVoucher.title}</strong> voucher.
              </p>
              <p className="mt-2 text-sm text-muted-foreground">
                Your voucher code will be sent to your email address. Please
                allow up to 24 hours for delivery.
              </p>
            </div>
          )}
          <DialogFooter>
            <Button onClick={() => setSuccessDialogOpen(false)}>Close</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
