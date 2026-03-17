import {
  Handle,
  Position,
  useNodeConnections,
  useNodesData,
  useReactFlow,
  useUpdateNodeInternals, // 1. Added this import
} from "@xyflow/react";

import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/components/ui/combobox";
import { Share2 } from "lucide-react";
import { Toggle } from "../ui/toggle";
import { useEffect, useState } from "react";
import DeleteNodeButton from "../DeleteNodeButton";

type LogicNodeProps = {
  id: string;
  data: {
    value?: boolean;
    gate?: "AND" | "OR" | "XOR" | "NOT" | "NAND" | "NOR" | "XNOR";
  };
};

export default function LogicNode({ id, data }: LogicNodeProps) {
  const { updateNodeData } = useReactFlow();
  const updateNodeInternals = useUpdateNodeInternals(); // 2. Initialize the hook

  const [selectedGate, setSelectedGate] = useState<
    "AND" | "OR" | "XOR" | "NOT" | "NAND" | "NOR" | "XNOR"
  >(data?.gate || "AND");

  useEffect(() => {
    updateNodeInternals(id);
  }, [selectedGate, id, updateNodeInternals]);

  const connectionsA = useNodeConnections({
    handleType: "target",
    handleId: "a",
  });
  const connectionsB = useNodeConnections({
    handleType: "target",
    handleId: "b",
  });

  const inputAId = connectionsA?.[0]?.source;
  const inputBId = connectionsB?.[0]?.source;

  const nodeA = useNodesData(inputAId);
  const nodeB = useNodesData(inputBId);

  const valueA = (nodeA?.data?.value as boolean) ?? false;
  const valueB = (nodeB?.data?.value as boolean) ?? false;

  let result: boolean;

  switch (selectedGate) {
    case "AND":
      result = valueA && valueB;
      break;

    case "OR":
      result = valueA || valueB;
      break;

    case "XOR":
      result = valueA !== valueB;
      break;

    case "NOT":
      result = !valueA;
      break;

    case "NAND":
      result = !(valueA && valueB);
      break;

    case "NOR":
      result = !(valueA || valueB);
      break;

    case "XNOR":
      result = valueA === valueB;
      break;

    default:
      result = false;
  }
  useEffect(() => {
    updateNodeData(id, { value: result, gate: selectedGate });
  }, [result, selectedGate, id, updateNodeData]);

  const logicGates = [
    "AND",
    "OR",
    "XOR",
    "NOT",
    "NAND",
    "NOR",
    "XNOR",
  ] as const;

  return (
    <div className="flex flex-col gap-3 bg-card border border-border p-3 rounded-2xl justify-center min-w-40">
      <div className="flex justify-between items-center gap-3">
        <div className="flex items-center gap-2">
          <div className="flex p-1 rounded-lg bg-blue-600/10 text-blue-400">
            <Share2 />
          </div>
          <div className="max-w-24 nodrag">
            <Combobox
              items={logicGates}
              onValueChange={(val) => setSelectedGate(val as any)}
            >
              <ComboboxInput placeholder="Select gate" value={selectedGate} />
              <ComboboxContent>
                <ComboboxEmpty>No gates found.</ComboboxEmpty>
                <ComboboxList>
                  {logicGates.map((item) => (
                    <ComboboxItem key={item} value={item}>
                      {item}
                    </ComboboxItem>
                  ))}
                </ComboboxList>
              </ComboboxContent>
            </Combobox>
          </div>
        </div>

        <DeleteNodeButton id={id} />
      </div>

      <Handle
        type="target"
        position={Position.Left}
        isConnectable={connectionsA.length === 0}
        id="a"
        style={{
          width: "15px",
          height: "15px",
          top: selectedGate === "NOT" ? "50%" : "30%",
        }}
      />
      {selectedGate !== "NOT" && (
        <Handle
          type="target"
          isConnectable={connectionsB.length === 0}
          position={Position.Left}
          id="b"
          style={{ width: "15px", height: "15px", top: "70%" }}
        />
      )}
      <Handle
        style={{ width: "15px", height: "15px" }}
        type="source"
        position={Position.Right}
        id="out"
      />

      <div className="w-full relative">
        <Toggle
          className="w-full bg-muted-foreground/5 hover:bg-muted-foreground/5"
          variant="default"
          pressed={result}
        >
          {result ? "1" : "0"}
        </Toggle>
      </div>
    </div>
  );
}
