import { useCallback, useRef } from "react";
import { useReactFlow } from "@xyflow/react";
import { Button } from "./ui/button";
import { Download, Upload } from "lucide-react";

export default function SaveLoadButtons() {
  const { toObject, setNodes, setEdges, setViewport } = useReactFlow();

  const fileInputRef = useRef<HTMLInputElement>(null);

  const onSave = useCallback(() => {
    const flow = toObject();

    const dataStr = JSON.stringify(flow, null, 2);
    const blob = new Blob([dataStr], { type: "application/json" });

    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "logic-flow.json";
    a.click();

    URL.revokeObjectURL(url);
  }, [toObject]);

  const onLoad = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      const file = event.target.files?.[0];
      if (!file) return;

      const reader = new FileReader();

      reader.onload = (e) => {
        const result = e.target?.result;
        if (typeof result !== "string") return;

        const flow = JSON.parse(result);

        const { x = 0, y = 0, zoom = 1 } = flow.viewport || {};

        setNodes(flow.nodes || []);
        setEdges(flow.edges || []);
        setViewport({ x, y, zoom });
      };

      reader.readAsText(file);
    },
    [setNodes, setEdges, setViewport],
  );

  const openFilePicker = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="flex items-center gap-3">
      <Button variant="outline" onClick={onSave}>
        <Download />
        Save
      </Button>

      <Button variant="outline" onClick={openFilePicker}>
        <Upload />
        Load
      </Button>

      <input
        type="file"
        accept=".json"
        ref={fileInputRef}
        onChange={onLoad}
        style={{ display: "none" }}
      />
    </div>
  );
}
