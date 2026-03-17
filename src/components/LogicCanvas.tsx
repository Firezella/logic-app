import { useState, useCallback } from "react";
import {
  ReactFlow,
  addEdge,
  applyNodeChanges,
  applyEdgeChanges,
  Controls,
  MiniMap,
  Background,
  type OnNodesChange,
  type OnEdgesChange,
  type Node,
  type Edge,
  type Connection,
  SelectionMode,
} from "@xyflow/react";

import {
  ContextMenu,
  ContextMenuTrigger,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuShortcut,
} from "@/components/ui/context-menu";

import { useTheme } from "./ThemeProvider";
import {
  edgeTypes,
  initialEdges,
  initialNodes,
  nodeTypes,
} from "@/Canvas.constants";

import { useCutCopyPaste } from "../hooks/useCutCopyPaste";
import { useUndoRedo } from "@/hooks/useUndoRedo";

import {
  ClipboardPaste,
  Copy,
  Redo,
  Scissors,
  Trash2,
  Undo,
} from "lucide-react";

export default function LogicCanvas() {
  const [nodes, setNodes] = useState<Node[]>(initialNodes);
  const [edges, setEdges] = useState<Edge[]>(initialEdges);

  const { theme } = useTheme();

  const { undo, redo, takeSnapshot, canUndo, canRedo } = useUndoRedo(
    nodes,
    edges,
    setNodes,
    setEdges,
  );

  const { copy, cut, paste, deleteSelected } = useCutCopyPaste(
    nodes,
    edges,
    setNodes,
    setEdges,
  );

  const onNodesChange: OnNodesChange = useCallback(
    (changes) => setNodes((nds) => applyNodeChanges(changes, nds)),
    [],
  );

  const onEdgesChange: OnEdgesChange = useCallback(
    (changes) => setEdges((eds) => applyEdgeChanges(changes, eds)),
    [],
  );

  const onConnect = useCallback(
    (connection: Connection) => {
      takeSnapshot();

      const edge: Edge = {
        ...connection,
        animated: true,
        id: `${Date.now()}`,
        type: "customEdge",
      };

      setEdges((prev) => addEdge(edge, prev));
    },
    [takeSnapshot],
  );

  return (
    <div className="w-full h-screen pt-16">
      <ContextMenu>
        <ContextMenuTrigger className="w-full h-full">
          <ReactFlow
            nodes={nodes}
            edges={edges}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            onConnect={onConnect}
            onNodeDragStart={takeSnapshot}
            onSelectionDragStart={takeSnapshot}
            colorMode={theme}
            nodeTypes={nodeTypes}
            edgeTypes={edgeTypes}
            fitView
            fitViewOptions={{ padding: 4 }}
            snapGrid={[10, 10]}
            snapToGrid
            minZoom={0.4}
            selectionMode={SelectionMode.Partial}
            maxZoom={4}
          >
            <Controls />
            <MiniMap />
            <Background gap={12} size={1} />
          </ReactFlow>
        </ContextMenuTrigger>

        <ContextMenuContent className="w-56">
          <ContextMenuItem onClick={undo} disabled={!canUndo}>
            <Undo /> Undo <ContextMenuShortcut>Ctrl+Z</ContextMenuShortcut>
          </ContextMenuItem>

          <ContextMenuItem onClick={redo} disabled={!canRedo}>
            <Redo /> Redo <ContextMenuShortcut>Ctrl+Y</ContextMenuShortcut>
          </ContextMenuItem>

          <ContextMenuSeparator />

          <ContextMenuItem
            onClick={() => {
              takeSnapshot();
              copy();
            }}
          >
            <Copy /> Copy <ContextMenuShortcut>Ctrl+C</ContextMenuShortcut>
          </ContextMenuItem>

          <ContextMenuItem
            onClick={() => {
              takeSnapshot();
              cut();
            }}
          >
            <Scissors /> Cut <ContextMenuShortcut>Ctrl+X</ContextMenuShortcut>
          </ContextMenuItem>

          <ContextMenuItem
            onClick={() => {
              takeSnapshot();
              paste();
            }}
          >
            <ClipboardPaste /> Paste
            <ContextMenuShortcut>Ctrl+V</ContextMenuShortcut>
          </ContextMenuItem>

          <ContextMenuItem
            onClick={() => {
              takeSnapshot();
              deleteSelected();
            }}
            className="text-destructive"
          >
            <Trash2 /> Delete
            <ContextMenuShortcut>Del</ContextMenuShortcut>
          </ContextMenuItem>
        </ContextMenuContent>
      </ContextMenu>
    </div>
  );
}
