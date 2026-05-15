import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetFooter,
  SheetTrigger,
} from "@/components/ui/sheet";
import { AlignJustify, X } from "lucide-react";
// import UserSettingsPage from "@/pages/User/Settings";
import { useState } from "react";

export function BurgerMenu() {
  //temporary solution for refresh -- to be corrected
  const [counter, setCounter] = useState(0);

  return (
    <Sheet>
      <SheetTrigger asChild>
        {/* <Button variant="outline">Open</Button> */}

        <Button variant="outline">
          <AlignJustify
            className="h-6 w-6"
            //   aria-expanded={open}
            //   aria-hidden="true"
          />
        </Button>
      </SheetTrigger>
      <SheetContent className="[&>button]:hidden xl:w-[1000px] xl:max-w-none sm:w-[640px] sm:max-w-[720px] p-2">
        {/* <SheetHeader>
          <SheetTitle>Edit profile</SheetTitle>
          <SheetDescription>
            Make changes to your profile here. Click save when you're done.
          </SheetDescription>
        </SheetHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Rewardcoins />
          </div>
        </div> */}
        <SheetFooter className="items-end">
          <SheetClose asChild>
            <Button variant="outline" type="submit" className="w-8 h-8">
              <X className="h-4 w-4" />
            </Button>
          </SheetClose>
        </SheetFooter>
        {/* <UserSettingsPage /> */}
      </SheetContent>
    </Sheet>
  );
}
