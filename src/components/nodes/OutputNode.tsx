import {
  Handle,
  Position,
  useNodeConnections,
  useNodesData,
  useReactFlow,
} from "@xyflow/react";
import { Binary } from "lucide-react";
import { Toggle } from "../ui/toggle";
import DeleteNodeButton from "../DeleteNodeButton";
import { Input } from "../ui/input";
import { useCallback } from "react";

type OutputNodeProps = {
  id: string;
  data: {
    label: string;
    value: boolean;
  };
};

function OutputNode({ id, data }: OutputNodeProps) {
  const { updateNodeData } = useReactFlow();
  const connections = useNodeConnections({
    handleType: "target",
  });

  const sourceNodeId = connections?.[0]?.source;

  const nodeData = useNodesData(sourceNodeId);

  const value = (nodeData?.data?.value as boolean) ?? false;

  const onLabelChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      updateNodeData(id, { label: e.target.value });
    },
    [id, updateNodeData],
  );

  return (
    <div className="flex flex-col gap-3 bg-card border border-border p-3 rounded-2xl justify-center min-w-40">
      <div className="flex justify-between items-center  gap-3">
        <div className="flex justify-center items-center gap-2">
          <div className="flex justify-center items-center p-1 rounded-lg bg-green-600/10 text-green-400">
            <Binary />
          </div>
          <div>
            <Input
              className="max-w-30 border-0 transition-all"
              placeholder="Title"
              value={data.label ?? ""}
              onChange={onLabelChange}
            />
          </div>
        </div>
        <DeleteNodeButton id={id} />
      </div>

      <div className="w-full">
        <Handle
          style={{ width: "15px", height: "15px" }}
          type="target"
          position={Position.Left}
        />

        <Toggle
          className="w-full bg-muted-foreground/5 hover:bg-muted-foreground/5"
          variant="default"
          pressed={value}
        >
          {value ? "1" : "0"}
        </Toggle>
      </div>
    </div>
  );
}

export default OutputNode;
