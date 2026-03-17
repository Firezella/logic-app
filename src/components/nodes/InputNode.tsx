import { Handle, Position, useReactFlow } from "@xyflow/react";
import { Binary } from "lucide-react";
import { useCallback } from "react";
import { Toggle } from "../ui/toggle";
import DeleteNodeButton from "../DeleteNodeButton";
import { Input } from "../ui/input";

type InputNodeData = {
  id: string;
  data: {
    value: boolean;
    label: string;
  };
};

function InputNode({ id, data }: InputNodeData) {
  const { updateNodeData } = useReactFlow();

  const onToggleChange = useCallback(
    (newValue: boolean) => {
      updateNodeData(id, { value: newValue });
    },
    [id, updateNodeData],
  );

  const onLabelChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      updateNodeData(id, { label: e.target.value });
    },
    [id, updateNodeData],
  );

  return (
    <div className="flex flex-col gap-3 bg-card border border-border p-3 rounded-2xl justify-center min-w-40">
      <div className="flex justify-between items-center gap-3">
        <div className="flex items-center gap-2">
          <div className="flex justify-center items-center p-1 rounded-lg bg-violet-600/10 text-violet-400">
            <Binary />
          </div>

          <Input
            className="max-w-30 border-0 transition-all"
            placeholder="Title"
            value={data.label ?? ""}
            onChange={onLabelChange}
          />
        </div>

        <DeleteNodeButton id={id} />
      </div>

      <Handle
        style={{ width: "15px", height: "15px" }}
        type="source"
        position={Position.Right}
      />
      <div className="w-full relative">
        <Toggle
          className="w-full bg-muted-foreground/5 cursor-pointer"
          variant="outline"
          onPressedChange={onToggleChange}
        >
          {data.value ? "1" : "0"}
        </Toggle>
      </div>
    </div>
  );
}

export default InputNode;
