import React, { useCallback, useRef } from 'react';
import ReactFlow, {
  ReactFlowProvider,
  addEdge,
  useNodesState,
  useEdgesState,
  Controls,
  MiniMap,
  Background,
  Connection,
  Edge,
  Node,
  ReactFlowInstance,
} from 'reactflow';
import { useDroppable } from '@dnd-kit/core';
import { Card, Space, Button, Tooltip } from 'antd';
import { 
  ZoomInOutlined, 
  ZoomOutOutlined, 
  AimOutlined,
  AppstoreOutlined 
} from '@ant-design/icons';
import CustomNode from './CustomNode';
import useSimulyticsStore from '../../store';
import { SimulationNode, SimulationEdge } from '../../types';
import { generateNodeId, generateEdgeId } from '../../utils/helpers';

import 'reactflow/dist/style.css';

const nodeTypes = {
  source: CustomNode,
  process: CustomNode,
  decision: CustomNode,
  resource: CustomNode,
  delay: CustomNode,
  sink: CustomNode,
};

const Canvas: React.FC = () => {
  const { currentModel, setCurrentModel, theme } = useSimulyticsStore();
  const reactFlowWrapper = useRef<HTMLDivElement>(null);
  const [reactFlowInstance, setReactFlowInstance] = React.useState<ReactFlowInstance | null>(null);

  const initialNodes: Node[] = currentModel?.nodes.map(node => ({
    id: node.id,
    type: node.type,
    position: node.position,
    data: node.data,
  })) || [];

  const initialEdges: Edge[] = currentModel?.edges.map(edge => ({
    id: edge.id,
    source: edge.source,
    target: edge.target,
    type: edge.type,
  })) || [];

  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);

  const { setNodeRef } = useDroppable({
    id: 'canvas-droppable',
  });

  const onConnect = useCallback(
    (params: Connection) => {
      const edge: Edge = {
        ...params,
        id: generateEdgeId(params.source!, params.target!),
      };
      setEdges((eds) => addEdge(edge, eds));
    },
    [setEdges]
  );

  const onDragOver = useCallback((event: React.DragEvent) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  }, []);

  const onDrop = useCallback(
    (event: React.DragEvent) => {
      event.preventDefault();

      if (!reactFlowInstance) return;

      const reactFlowBounds = reactFlowWrapper.current?.getBoundingClientRect();
      const type = event.dataTransfer.getData('application/reactflow');

      if (typeof type === 'undefined' || !type || !reactFlowBounds) {
        return;
      }

      const position = reactFlowInstance.project({
        x: event.clientX - reactFlowBounds.left,
        y: event.clientY - reactFlowBounds.top,
      });

      const newNode: Node = {
        id: generateNodeId(),
        type,
        position,
        data: { 
          label: `${type.charAt(0).toUpperCase() + type.slice(1)}`,
          properties: {}
        },
      };

      setNodes((nds) => nds.concat(newNode));
    },
    [reactFlowInstance, setNodes]
  );

  // Update store when nodes or edges change
  React.useEffect(() => {
    if (currentModel) {
      const updatedNodes: SimulationNode[] = nodes.map(node => ({
        id: node.id,
        type: node.type as any,
        position: node.position,
        data: node.data,
      }));

      const updatedEdges: SimulationEdge[] = edges.map(edge => ({
        id: edge.id,
        source: edge.source,
        target: edge.target,
        type: edge.type,
      }));

      setCurrentModel({
        ...currentModel,
        nodes: updatedNodes,
        edges: updatedEdges,
      });
    }
  }, [nodes, edges, currentModel, setCurrentModel]);

  return (
    <div style={{ height: '100%', position: 'relative' }}>
      <ReactFlowProvider>
        <div 
          className="reactflow-wrapper" 
          ref={reactFlowWrapper} 
          style={{ height: '100%' }}
        >
          <ReactFlow
            ref={setNodeRef}
            nodes={nodes}
            edges={edges}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            onConnect={onConnect}
            onInit={setReactFlowInstance}
            onDrop={onDrop}
            onDragOver={onDragOver}
            nodeTypes={nodeTypes}
            fitView
            style={{
              backgroundColor: theme.mode === 'dark' ? '#141414' : '#fafafa',
            }}
          >
            <Controls 
              style={{
                background: theme.mode === 'dark' ? '#1f1f1f' : '#fff',
                border: `1px solid ${theme.mode === 'dark' ? '#303030' : '#d9d9d9'}`,
              }}
            />
            <MiniMap 
              style={{
                backgroundColor: theme.mode === 'dark' ? '#1f1f1f' : '#fff',
                border: `1px solid ${theme.mode === 'dark' ? '#303030' : '#d9d9d9'}`,
              }}
              nodeColor={theme.primaryColor}
            />
            <Background 
              color={theme.mode === 'dark' ? '#303030' : '#aaa'} 
              gap={16} 
            />
          </ReactFlow>
        </div>

        {/* Canvas Tools */}
        <Card
          size="small"
          style={{
            position: 'absolute',
            top: 16,
            left: 16,
            zIndex: 10,
            minWidth: 200,
            background: theme.mode === 'dark' ? '#1f1f1f' : '#fff',
            border: `1px solid ${theme.mode === 'dark' ? '#303030' : '#d9d9d9'}`,
          }}
        >
          <Space wrap>
            <Tooltip title="Zoom In">
              <Button 
                icon={<ZoomInOutlined />} 
                size="small"
                onClick={() => reactFlowInstance?.zoomIn()}
              />
            </Tooltip>
            <Tooltip title="Zoom Out">
              <Button 
                icon={<ZoomOutOutlined />} 
                size="small"
                onClick={() => reactFlowInstance?.zoomOut()}
              />
            </Tooltip>
            <Tooltip title="Fit View">
              <Button 
                icon={<AimOutlined />} 
                size="small"
                onClick={() => reactFlowInstance?.fitView()}
              />
            </Tooltip>
            <Tooltip title="Toggle Grid">
              <Button 
                icon={<AppstoreOutlined />} 
                size="small"
                type="text"
              />
            </Tooltip>
          </Space>
        </Card>

        {nodes.length === 0 && (
          <div 
            style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              textAlign: 'center',
              color: theme.mode === 'dark' ? '#666' : '#999',
              zIndex: 5,
            }}
          >
            <h3>Drag components from the sidebar to start building your model</h3>
            <p>Connect components by dragging from one node to another</p>
          </div>
        )}
      </ReactFlowProvider>
    </div>
  );
};

export default Canvas;