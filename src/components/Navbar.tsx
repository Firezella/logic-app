import { Flame, Menu, X } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import AddNodeButton from "./AddNodeButton";
import { ModeToggle } from "./ModeToggle";
import SaveLoadButtons from "./SaveLoadButtons";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="fixed top-0 left-0 w-full z-50 h-16 drop-shadow-lg border-b bg-sidebar/80 backdrop-blur-md">
      <nav className="flex items-center justify-between px-4 md:px-6 py-3">
        <div className="flex items-center gap-2">
          <Flame className="text-orange-600" />
          <h1 className="text-xl font-bold text-foreground tracking-tight">
            Fire Logic
          </h1>
        </div>

        <div className="hidden md:flex items-center gap-3">
          <SaveLoadButtons />
          <AddNodeButton />
          <ModeToggle />
        </div>

        <div className="flex md:hidden items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X /> : <Menu />}
          </Button>
        </div>
      </nav>

      {isMenuOpen && (
        <div className="md:hidden p-4 border-t bg-sidebar flex flex-col gap-4 anim slide-out-to-bottom-5 animate-in slide-in-from-top-5">
          <div className="flex flex-col gap-2">
            <p className="text-xs font-semibold uppercase opacity-50 px-1">
              Actions
            </p>

            <div className="flex gap-4">
              <AddNodeButton />
              <SaveLoadButtons />
              <ModeToggle />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
