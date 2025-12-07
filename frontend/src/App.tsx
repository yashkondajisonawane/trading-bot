import { useState, useCallback } from 'react';
import {BrowserRouter,Routes,Route} from 'react-router-dom';
import { ReactFlow, applyNodeChanges, applyEdgeChanges, addEdge } from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import {CreateWorkflow} from './components/CreateWorkflow.tsx';
import { TriggerSheet } from './components/TriggerSheet.tsx';
  
export default function App() {
  
 
  const handleSelectNode = useCallback((kind: any, metadata: any) => {
    // Handle node selection here
  }, []);

  return <div>
      <BrowserRouter>
        <Routes>
          <Route path="/create-wf" element={<CreateWorkflow />} /> 
          {/* <Route path="/create-wf" element={<TriggerSheet onSelect={handleSelectNode} />}/> */}
        </Routes>
      </BrowserRouter>
    </div>
     
}