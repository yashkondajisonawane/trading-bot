import { useState, useCallback } from 'react';
import { ReactFlow, applyNodeChanges, applyEdgeChanges, addEdge } from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import {BrowserRouter,Routes,Route} from 'react-router-dom';
import { TriggerSheet } from './TriggerSheet';
import { PriceTrigger, type PriceTriggerMetadata } from '@/nodes/triggers/PriceTrigger';
import { Timer, type TimerNodeMetadata } from '@/nodes/triggers/Timer';
import { Lighter, type TradingMetadata } from '@/nodes/actions/Lighter';
import { ActionSheet } from './ActionSheet';
import { Hyperliquid } from '@/nodes/actions/Hyperliquid';
import { Backpack } from '@/nodes/actions/Backpack';
 
// const initialNodes = [
//   { id: 'n1', position: { x: 0, y: 0 }, data: { label: 'Node 1' } },
//   { id: 'n2', position: { x: 0, y: 100 }, data: { label: 'Node 2' } },
// ];
// const initialEdges = [{ id: 'n1-n2', source: 'n1', target: 'n2' }];

// interface NodeType{
//     data:{
//         type:"action" | "trigger",
//         kind:"price-trigger" | "timer-trigger" | "hyperliquid" | "backpack" | "lighter"
//     },
//     id: string,
//     position:{x:number,y:number}
// }

const nodeTypes={

  "price-trigger":PriceTrigger,
  "timer":Timer ,
  "lighter":Lighter,
  "hyperliquid":Hyperliquid,
  "backpack":Backpack
};
export type NodeKind="price-trigger" | "timer" | "hyperliquid" | "backpack" | "lighter";

interface NodeType{
  
  type:NodeKind,
  data:{
    
    kind:"action" | "trigger",
    metadata:NodeMetadata,
        // label:string 
  },
  id:string,
  position:{x:number,y:number},
}

export type NodeMetadata=TradingMetadata|PriceTriggerMetadata|TimerNodeMetadata;

interface Edge{
 id: string,
 source: string,
 target: string 
}
 
export  function CreateWorkflow() {
  const [nodes, setNodes] = useState<NodeType[]>([]);
  const [edges, setEdges] = useState<Edge[]>([]);
  const [selectedAction,setSelectedAction]=useState<{
    position:{
      x:number,
      y:number, 
    },
    startingNodeId:string,
    } | null>(null);
 
  const onNodesChange = useCallback(
    (changes:any) => setNodes((nodesSnapshot) => applyNodeChanges(changes, nodesSnapshot)),
    [],
  );
  const onEdgesChange = useCallback(
    (changes:any) => setEdges((edgesSnapshot) => applyEdgeChanges(changes, edgesSnapshot)),
    [],
  );
  const onConnect = useCallback(
    (params:any) => setEdges((edgesSnapshot) => addEdge(params, edgesSnapshot)),
    [],
  );
const POSITION_OFFSET=2;
  const onConnectEnd=useCallback(
    (params,connectionInfo)=>{
      if(!connectionInfo.isValid){
        setSelectedAction({
          startingNodeId: connectionInfo.fromNode.id,
          // position:connectionInfo.to 
          position:{
            x: connectionInfo.from.x + POSITION_OFFSET,
            y: connectionInfo.from.y + POSITION_OFFSET
          }
        })
        console.log(connectionInfo.fromNode.id);
        console.log(connectionInfo.fromNode.to);
      }
    },
    []

  )
  console.log(nodes);
  console.log(edges);
 
  return (
    <div style={{ width: '100vw', height: '100vh' }}>
      {!nodes.length && <TriggerSheet onSelect={(type,metadata)=>{
        // alert("hi inside createWF");
        setNodes([...nodes,{
          id:Math.random().toString(),
          type,
          data:{
            
            kind:"trigger",
            metadata,
            // label:kind 
          },
          position:{x:0,y:0}
        }])
      }}/>}
{/* {JSON.stringify(selectedAction)} */}
      {selectedAction && <ActionSheet onSelect={(type,metadata)=>{
        // alert("hi inside createWF");
        const nodeId=Math.random().toString();
        setNodes([...nodes,{
          id:nodeId,
          type,
          data:{
            kind:"action",
            metadata,
            // label:kind 
          },
          position:selectedAction.position
        }]);

        setEdges([...edges,{
          id:`${selectedAction.startingNodeId}-${nodeId}`,
          source:selectedAction.startingNodeId,
          target:nodeId
        }])
        setSelectedAction(null) 

      }}/>}

      <ReactFlow
      nodeTypes={nodeTypes} 
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onConnectEnd={onConnectEnd}
        fitView
      />
    </div>
  );
}