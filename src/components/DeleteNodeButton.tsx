import { useCallback } from "react";
import { Button } from "./ui/button";
import { useReactFlow } from "@xyflow/react";
import { Trash2 } from "lucide-react";

function DeleteNodeButton({ id }: { id: string }) {
  const { deleteElements } = useReactFlow();

  const handleDelete = useCallback(() => {
    deleteElements({ nodes: [{ id }] });
  }, [id, deleteElements]);
  return (
    <Button
      size="icon"
      variant="secondary"
      className="h-6 w-6 p-4 hover:bg-destructive/5 hover:text-destructive"
      onClick={handleDelete}
    >
      <Trash2 size={14} />
    </Button>
  );
}

export default DeleteNodeButton;
