import { ReactFlowProvider } from "@xyflow/react";
import LogicCanvas from "./components/LogicCanvas";
import Navbar from "./components/Navbar";
import { Toaster } from "@/components/ui/sonner";
import WelcomeDialog from "./components/WelcomeDialog";

function App() {
  return (
    <div>
      <ReactFlowProvider>
        <Navbar />
        <LogicCanvas />
        <Toaster />
        <WelcomeDialog />
      </ReactFlowProvider>
    </div>
  );
}

export default App;
