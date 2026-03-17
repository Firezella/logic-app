import { useEffect, useCallback } from "react";
import {
  type Edge,
  type Node,
  useStoreApi,
  getConnectedEdges,
} from "@xyflow/react";
import { toast } from "sonner";

export function useCutCopyPaste(
  _nodes: Node[],
  edges: Edge[],
  setNodes: React.Dispatch<React.SetStateAction<Node[]>>,
  setEdges: React.Dispatch<React.SetStateAction<Edge[]>>,
) {
  const store = useStoreApi();

  const getSelectedNodes = useCallback(() => {
    return store.getState().nodes.filter((n) => n.selected);
  }, [store]);

  const copy = useCallback(async () => {
    const selectedNodes = getSelectedNodes();
    if (!selectedNodes.length) return;

    const selectedNodeIds = selectedNodes.map((n) => n.id);
    const connectedEdges = getConnectedEdges(selectedNodes, edges);
    const validEdges = connectedEdges.filter(
      (edge) =>
        selectedNodeIds.includes(edge.source) &&
        selectedNodeIds.includes(edge.target),
    );

    const graph = { nodes: selectedNodes, edges: validEdges };

    await navigator.clipboard.writeText(JSON.stringify(graph));
    toast.success("Copied to clipboard");
  }, [edges, getSelectedNodes]);

  const deleteSelected = useCallback(() => {
    const selectedNodes = getSelectedNodes();
    if (!selectedNodes.length) return;

    const ids = selectedNodes.map((n) => n.id);
    setNodes((nds) => nds.filter((n) => !ids.includes(n.id)));
    setEdges((eds) =>
      eds.filter((e) => !ids.includes(e.source) && !ids.includes(e.target)),
    );

    store.setState({ nodesSelectionActive: false });
  }, [getSelectedNodes, setEdges, setNodes, store]);

  const cut = useCallback(async () => {
    await copy();
    deleteSelected();
  }, [copy, deleteSelected]);

  const paste = useCallback(async () => {
    try {
      const text = await navigator.clipboard.readText();
      const parsed = JSON.parse(text);

      if (!parsed.nodes) return;

      const now = Date.now();

      setNodes((nds) => nds.map((n) => ({ ...n, selected: false })));
      setEdges((eds) => eds.map((e) => ({ ...e, selected: false })));

      const newNodes = parsed.nodes.map((node: Node) => ({
        ...node,
        id: `${node.id}_${now}`,
        selected: true,
        position: { x: node.position.x + 40, y: node.position.y + 40 },
      }));

      const newEdges = parsed.edges.map((edge: Edge) => ({
        ...edge,
        id: `${edge.id}_${now}`,
        source: `${edge.source}_${now}`,
        target: `${edge.target}_${now}`,
      }));

      setNodes((nds) => [...nds, ...newNodes]);
      setEdges((eds) => [...eds, ...newEdges]);
    } catch (err) {
      console.error("Failed to paste:", err);
    }
  }, [setEdges, setNodes]);

  // keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      if (target.tagName === "INPUT" || target.tagName === "TEXTAREA") return;

      if ((e.ctrlKey || e.metaKey) && e.key === "c") copy();
      if ((e.ctrlKey || e.metaKey) && e.key === "v") paste();
      if ((e.ctrlKey || e.metaKey) && e.key === "x") cut();
      if (e.key === "Delete" || e.key === "Backspace") deleteSelected();
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [copy, cut, deleteSelected, paste]);

  return { copy, cut, paste, deleteSelected };
}
