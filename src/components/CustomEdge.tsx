import {
  BezierEdge,
  EdgeLabelRenderer,
  type EdgeProps,
  getBezierPath,
  useReactFlow,
} from "@xyflow/react";
import { Button } from "./ui/button";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

export default function CustomEdge(props: EdgeProps) {
  const {
    id,
    sourceX,
    sourceY,
    targetX,
    targetY,
    sourcePosition,
    targetPosition,
    selected,
  } = props;

  const { setEdges } = useReactFlow();

  const [, labelX, labelY] = getBezierPath({
    sourceX,
    sourceY,
    targetX,
    targetY,
    sourcePosition,
    targetPosition,
  });

  return (
    <>
      <BezierEdge {...props} />

      <EdgeLabelRenderer>
        <div
          style={{
            position: "absolute",
            transform: `translate(-50%, -50%) translate(${labelX}px, ${labelY}px)`,
            pointerEvents: "all",
          }}
        >
          <Button
            size="icon"
            className={cn(
              "transition-all border border-border duration-150 ease-in-out",
              selected ? " scale-100" : " scale-0",
            )}
            variant="secondary"
            onClick={() =>
              setEdges((edges) => edges.filter((edge) => edge.id !== id))
            }
          >
            <X />
          </Button>
        </div>
      </EdgeLabelRenderer>
    </>
  );
}
