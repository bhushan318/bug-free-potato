import { SimulationNode, SimulationEdge } from '../types';

export const formatTime = (minutes: number): string => {
  if (minutes < 60) {
    return `${minutes.toFixed(1)}m`;
  }
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  return `${hours}h ${mins.toFixed(0)}m`;
};

export const formatNumber = (num: number): string => {
  if (num >= 1000000) {
    return `${(num / 1000000).toFixed(1)}M`;
  } else if (num >= 1000) {
    return `${(num / 1000).toFixed(1)}K`;
  }
  return num.toFixed(0);
};

export const formatPercentage = (decimal: number): string => {
  return `${(decimal * 100).toFixed(1)}%`;
};

export const generateNodeId = (): string => {
  return `node_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
};

export const generateEdgeId = (source: string, target: string): string => {
  return `edge_${source}_${target}`;
};

export const validateModel = (nodes: SimulationNode[], edges: SimulationEdge[]): string[] => {
  const errors: string[] = [];
  
  // Check for disconnected nodes
  const connectedNodes = new Set();
  edges.forEach(edge => {
    connectedNodes.add(edge.source);
    connectedNodes.add(edge.target);
  });
  
  const disconnectedNodes = nodes.filter(node => 
    node.type !== 'source' && node.type !== 'sink' && !connectedNodes.has(node.id)
  );
  
  if (disconnectedNodes.length > 0) {
    errors.push(`Disconnected nodes found: ${disconnectedNodes.map(n => n.data.label).join(', ')}`);
  }
  
  // Check for missing source
  const sourceNodes = nodes.filter(node => node.type === 'source');
  if (sourceNodes.length === 0) {
    errors.push('Model must have at least one Source node');
  }
  
  // Check for missing sink
  const sinkNodes = nodes.filter(node => node.type === 'sink');
  if (sinkNodes.length === 0) {
    errors.push('Model must have at least one Sink node');
  }
  
  return errors;
};

export const exportModelToJson = (model: any): string => {
  return JSON.stringify(model, null, 2);
};

export const calculateModelStats = (nodes: SimulationNode[], edges: SimulationEdge[]) => {
  return {
    nodeCount: nodes.length,
    edgeCount: edges.length,
    complexity: nodes.length + edges.length * 0.5,
    nodeTypes: nodes.reduce((acc, node) => {
      acc[node.type] = (acc[node.type] || 0) + 1;
      return acc;
    }, {} as Record<string, number>)
  };
};