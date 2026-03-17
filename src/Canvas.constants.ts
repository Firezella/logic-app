import type { Node, Edge } from "@xyflow/react";
import InputNode from "./components/nodes/InputNode";
import OutputNode from "./components/nodes/OutputNode";
import LogicNode from "./components/nodes/LogicNode";
import CustomEdge from "./components/CustomEdge";
import CommentNode from "./components/nodes/CommentNode";

export const initialNodes: Node[] = [
  {
    id: "1",
    position: { x: 0, y: 0 },
    data: { label: "Input Node" },
    type: "inputNode",
  },
  {
    id: "2",
    position: { x: 0, y: 140 },
    data: { label: "Input Node" },
    type: "inputNode",
  },
  {
    id: "3",
    position: { x: 300, y: 70 },
    data: { label: "Node 2" },
    type: "logicNode",
  },
  {
    id: "4",
    position: { x: 570, y: 70 },
    data: { label: "Output Node" },
    type: "outputNode",
  },
];

export const initialEdges: Edge[] = [
  {
    id: "e1-3",
    source: "1",
    target: "3",
    targetHandle: "a",
    type: "customEdge",
    animated: true,
  },
  {
    id: "e2-3",
    source: "2",
    target: "3",
    targetHandle: "b",
    type: "customEdge",
    animated: true,
  },
  {
    id: "e3-4",
    source: "3",
    sourceHandle: "out",
    target: "4",
    type: "customEdge",
    animated: true,
  },
];

export const nodeTypes = {
  inputNode: InputNode,
  outputNode: OutputNode,
  logicNode: LogicNode,
  commentNode: CommentNode,
};

export const edgeTypes = {
  customEdge: CustomEdge,
};
