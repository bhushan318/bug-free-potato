export interface SimulationNode {
  id: string;
  type: 'process' | 'decision' | 'resource' | 'delay' | 'source' | 'sink';
  position: { x: number; y: number };
  data: {
    label: string;
    properties: Record<string, any>;
  };
}

export interface SimulationEdge {
  id: string;
  source: string;
  target: string;
  type?: string;
}

export interface SimulationModel {
  id: string;
  name: string;
  nodes: SimulationNode[];
  edges: SimulationEdge[];
  properties: Record<string, any>;
  createdAt: string;
  updatedAt: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  type?: 'text' | 'code' | 'suggestion';
}

export interface DashboardData {
  metrics: {
    totalEntities: number;
    avgProcessingTime: number;
    throughput: number;
    utilization: number;
  };
  timeSeriesData: Array<{
    time: number;
    entities: number;
    throughput: number;
    utilization: number;
  }>;
  processData: Array<{
    name: string;
    avgTime: number;
    count: number;
    utilization: number;
  }>;
}

export interface AppTheme {
  mode: 'light' | 'dark';
  primaryColor: string;
  secondaryColor: string;
}

export interface AppState {
  currentModel: SimulationModel | null;
  models: SimulationModel[];
  theme: AppTheme;
  activeTab: 'model-builder' | 'ai-assistant' | 'results';
  isLoading: boolean;
}