import { useReactFlow } from "@xyflow/react";
import { Button } from "./ui/button";
import { Plus } from "lucide-react";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";

type NodeType = "inputNode" | "outputNode" | "logicNode" | "commentNode";

function AddNodeDropdown() {
  const { setNodes } = useReactFlow();

  const addNode = (type: NodeType) => {
    const id = `${type}-${Date.now()}`;
    const x = Math.random() * 300;
    const y = Math.random() * 300;

    setNodes((prevNodes) => [
      ...prevNodes,
      {
        id: id,
        type,
        data: { label: `${type} ${prevNodes.length + 1}` },
        position: { x, y },
      },
    ]);
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="sm">
          <Plus />
          Add Node
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent align="start">
        <DropdownMenuItem onClick={() => addNode("inputNode")}>
          Input Node
        </DropdownMenuItem>

        <DropdownMenuItem onClick={() => addNode("logicNode")}>
          Logic Node
        </DropdownMenuItem>

        <DropdownMenuItem onClick={() => addNode("outputNode")}>
          Output Node
        </DropdownMenuItem>

        <DropdownMenuItem onClick={() => addNode("commentNode")}>
          Comment Node
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export default AddNodeDropdown;
