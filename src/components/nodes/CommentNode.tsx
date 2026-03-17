import { useCallback, useEffect, useRef } from "react";
import { useReactFlow } from "@xyflow/react";
import { MessageSquare } from "lucide-react";

import { Textarea } from "../ui/textarea";
import DeleteNodeButton from "../DeleteNodeButton";

type CommentNodeData = {
  id: string;
  data: {
    text: string;
    width?: number;
    height?: number;
  };
};

function CommentNode({ id, data }: CommentNodeData) {
  const { updateNodeData } = useReactFlow();
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (textareaRef.current && data.width && data.height) {
      textareaRef.current.style.width = `${data.width}px`;
      textareaRef.current.style.height = `${data.height}px`;
    }
  }, [data.width, data.height]);

  const onTextChange = useCallback(
    (e: React.ChangeEvent<HTMLTextAreaElement>) => {
      updateNodeData(id, { text: e.target.value });
    },
    [id, updateNodeData],
  );

  const onResize = useCallback(() => {
    if (!textareaRef.current) return;

    const { offsetWidth, offsetHeight } = textareaRef.current;

    updateNodeData(id, {
      width: offsetWidth,
      height: offsetHeight,
    });
  }, [id, updateNodeData]);

  return (
    <div className="flex items-start gap-2 bg-card border border-border p-3 rounded-xl">
      <div className="flex items-center gap-2">
        <div className="flex justify-center items-center h-full p-1 rounded-lg bg-amber-600/10 text-amber-400">
          <MessageSquare className="m-1" />
        </div>

        <Textarea
          className="resize-x nodrag min-w-30 min-h-10 inline-block align-middle text-sm leading-tight"
          ref={textareaRef}
          value={data.text ?? ""}
          onChange={onTextChange}
          onMouseUp={onResize}
          onKeyUp={onResize}
          placeholder="Comment..."
        />
        <DeleteNodeButton id={id} />
      </div>
    </div>
  );
}

export default CommentNode;
