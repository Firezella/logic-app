import { useCallback, useEffect, useState } from "react";
import type { Node, Edge } from "@xyflow/react";

type HistoryItem = {
  nodes: Node[];
  edges: Edge[];
};

const HISTORY_LIMIT = 100;

export const useUndoRedo = (
  nodes: Node[],
  edges: Edge[],
  setNodes: (nodes: Node[]) => void,
  setEdges: (edges: Edge[]) => void,
) => {
  const [past, setPast] = useState<HistoryItem[]>([]);
  const [future, setFuture] = useState<HistoryItem[]>([]);

  const cloneState = (): HistoryItem => ({
    nodes: structuredClone(nodes),
    edges: structuredClone(edges),
  });

  const takeSnapshot = useCallback(() => {
    setPast((prev) => {
      const newHistory = [...prev, cloneState()];

      if (newHistory.length > HISTORY_LIMIT) {
        newHistory.shift();
      }

      return newHistory;
    });

    setFuture([]);
  }, [nodes, edges]);

  const undo = useCallback(() => {
    setPast((prevPast) => {
      if (prevPast.length === 0) return prevPast;

      const previous = prevPast[prevPast.length - 1];
      const newPast = prevPast.slice(0, -1);

      setFuture((prevFuture) => [cloneState(), ...prevFuture]);

      setNodes(previous.nodes);
      setEdges(previous.edges);

      return newPast;
    });
  }, [nodes, edges, setNodes, setEdges]);

  const redo = useCallback(() => {
    setFuture((prevFuture) => {
      if (prevFuture.length === 0) return prevFuture;

      const next = prevFuture[0];
      const newFuture = prevFuture.slice(1);

      setPast((prevPast) => [...prevPast, cloneState()]);

      setNodes(next.nodes);
      setEdges(next.edges);

      return newFuture;
    });
  }, [nodes, edges, setNodes, setEdges]);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const isMac = navigator.platform.toUpperCase().includes("MAC");
      const cmdOrCtrl = isMac ? event.metaKey : event.ctrlKey;

      if (!cmdOrCtrl) return;

      if (event.key.toLowerCase() === "z" && !event.shiftKey) {
        event.preventDefault();
        undo();
      }

      if (
        event.key.toLowerCase() === "y" ||
        (event.shiftKey && event.key.toLowerCase() === "z")
      ) {
        event.preventDefault();
        redo();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [undo, redo]);

  return {
    undo,
    redo,
    takeSnapshot,
    canUndo: past.length > 0,
    canRedo: future.length > 0,
  };
};
