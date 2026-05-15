// import { useEffect, useState } from "react";
import { useUserContext } from "@/context/UserContext";
import { Button } from "../ui/button";
// import {
//   Dialog,
//   DialogContent,
//   DialogDescription,
//   DialogFooter,
//   DialogHeader,
// } from "./ui/dialog";
// import { Label } from "./ui/label";
// import { Input } from "./ui/input";
import { useNavigate } from "react-router-dom";

export default function RewardsPointsBalance() {
  // const [userDetails, setUserDetails] = useState<any>({});
  // const [open, setOpen] = useState(false);

  const navigate = useNavigate();

  const { rewardPoints } = useUserContext();

  /**
   * below code blocks are not required as user details are now handled using react context
   */
  // useEffect(() => {
  //   const fetchUserDetails = async () => {
  //     const res = await fetch(
  //       `${import.meta.env.VITE_BACKEND_URL}/users/current-user/details`,
  //       {
  //         credentials: "include",
  //       }
  //     );
  //     const data = await res.json();
  //     console.log(data);
  //     setUserDetails(data);
  //   };
  //   fetchUserDetails();
  // }, [open]);

  // const submitRedemptionRequest = async () => {
  //   const response = await fetch(
  //     `${import.meta.env.VITE_BACKEND_URL}/rewards/redeem`,
  //     {
  //       method: "POST",
  //       credentials: "include",
  //       headers: {
  //         Accept: "application/json",
  //         "Content-Type": "application/json",
  //       },
  //       body: JSON.stringify({
  //         redeem_points: userDetails.reward_points,
  //         redemption_type: "UPI",
  //       }),
  //     }
  //   );
  //   const content = await response.json();
  //   console.log(content);
  //   setOpen(false);
  // };

  return (
    <>
      <Button
        type="submit"
        variant="outline"
        className="h-8"
        // onClick={() => setOpen(true)}
        onClick={() => navigate("/pointsredeem")}
      >
        {/* {userDetails.reward_points} points */}
        {rewardPoints} points
      </Button>

      {/**
       * not using dialog window for points redemption now.
       * using a separate redemption page.
       */}
      {/* <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogDescription>
              Enter your UPI Id below and submit
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="name" className="text-right">
                UPI ID
              </Label>
              <Input
                id="name"
                defaultValue="upi-id@ybl"
                className="col-span-3"
              />
            </div>
          </div>
          <DialogFooter>
            <Button
              type="submit"
              onClick={submitRedemptionRequest}
            >
              SUBMIT
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog> */}
    </>
  );
}
