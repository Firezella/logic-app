import { useEffect, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

import welcomeImage from "../assets/logic_welcome.png";
import { Check } from "lucide-react";

const instractions = [
  "Click to select nodes",
  "Drag to pan",
  "Drag handles to connect",
  "Ctrl/Cmd + Z to undo",
  "Right-click for actions",
];

export default function WelcomeDialog() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(true);
  }, []);

  const handleClose = () => {
    localStorage.setItem("fire-logic-welcome", "true");
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="p-0 max-w-4xl w-[95vw] border border-border overflow-hidden">
        <div className="relative min-h-125 flex items-center justify-center">
          <img
            src={welcomeImage}
            alt="Fire Logic Background"
            className="absolute inset-0 w-full h-full object-cover"
          />

          <div className="absolute inset-0 bg-card/80" />

          <div className="relative z-10 p-10 text-left space-y-6 text-foreground max-w-lg">
            <DialogHeader>
              <DialogTitle className="text-3xl font-semibold">
                Welcome to Fire Logic
              </DialogTitle>
              <DialogDescription className="text-foreground/80">
                A visual node-based logic editor.
              </DialogDescription>
            </DialogHeader>

            <ul className="text-sm space-y-2 text-foreground/80">
              {instractions.map((instruction, index) => (
                <li key={index} className="flex gap-1.5">
                  {" "}
                  <Check /> {instruction}
                </li>
              ))}
            </ul>

            <Button onClick={handleClose} className="w-full">
              Get Started
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
