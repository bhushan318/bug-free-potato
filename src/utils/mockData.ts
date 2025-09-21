import { DashboardData, ChatMessage, SimulationModel } from '../types';
import { v4 as uuidv4 } from 'uuid';

export const generateMockDashboardData = (): DashboardData => ({
  metrics: {
    totalEntities: 1250,
    avgProcessingTime: 4.2,
    throughput: 285,
    utilization: 0.78,
  },
  timeSeriesData: Array.from({ length: 24 }, (_, i) => ({
    time: i,
    entities: Math.floor(Math.random() * 100) + 200,
    throughput: Math.floor(Math.random() * 50) + 250,
    utilization: Math.random() * 0.4 + 0.6,
  })),
  processData: [
    { name: 'Check-in', avgTime: 2.1, count: 342, utilization: 0.65 },
    { name: 'Processing', avgTime: 5.8, count: 298, utilization: 0.82 },
    { name: 'Quality Check', avgTime: 1.9, count: 287, utilization: 0.73 },
    { name: 'Packaging', avgTime: 3.2, count: 281, utilization: 0.68 },
    { name: 'Shipping', avgTime: 2.5, count: 275, utilization: 0.71 },
  ],
});

export const getMockAiResponse = (userMessage: string): ChatMessage => {
  const responses = {
    default: "I can help you build simulation models, optimize processes, and analyze results. Try asking about creating a specific type of simulation block or analyzing your model performance.",
    
    process: `Here's how to create an effective process block:

\`\`\`javascript
const processBlock = {
  type: 'process',
  properties: {
    name: 'Manufacturing Process',
    processingTime: 5.2, // minutes
    capacity: 3, // concurrent entities
    resourceRequired: 'Worker'
  }
};
\`\`\`

This process will handle entities with a 5.2-minute processing time and can handle up to 3 entities simultaneously.`,
    
    optimization: `Here are optimization suggestions for your current model:

1. **Bottleneck Analysis**: Your Quality Check process has 82% utilization - consider adding parallel resources
2. **Buffer Optimization**: Add buffers before high-utilization processes to smooth flow
3. **Resource Allocation**: Redistribute workers from Check-in (65% util) to Processing (82% util)

Would you like me to generate specific code for these improvements?`,
    
    analysis: `Based on your simulation results:

📊 **Performance Metrics:**
- Throughput: 285 entities/hour (Good)
- Average Processing Time: 4.2 minutes
- Overall Utilization: 78%

🎯 **Recommendations:**
1. Focus on the Processing stage (highest utilization at 82%)
2. Consider parallel processing for Quality Check
3. Implement dynamic resource allocation

Would you like me to create a detailed improvement plan?`
  };

  let responseContent = responses.default;
  const lowerMessage = userMessage.toLowerCase();
  
  if (lowerMessage.includes('process') || lowerMessage.includes('block')) {
    responseContent = responses.process;
  } else if (lowerMessage.includes('optim') || lowerMessage.includes('improve')) {
    responseContent = responses.optimization;
  } else if (lowerMessage.includes('analy') || lowerMessage.includes('result')) {
    responseContent = responses.analysis;
  }

  return {
    id: uuidv4(),
    role: 'assistant',
    content: responseContent,
    timestamp: new Date().toISOString(),
    type: responseContent.includes('```') ? 'code' : 'text',
  };
};

export const createSampleModel = (): SimulationModel => ({
  id: uuidv4(),
  name: 'Sample Manufacturing Process',
  nodes: [
    {
      id: '1',
      type: 'source',
      position: { x: 100, y: 200 },
      data: { label: 'Customer Orders', properties: { arrivalRate: 10 } }
    },
    {
      id: '2',
      type: 'process',
      position: { x: 300, y: 200 },
      data: { label: 'Check-in', properties: { processingTime: 2.1, capacity: 2 } }
    },
    {
      id: '3',
      type: 'decision',
      position: { x: 500, y: 200 },
      data: { label: 'Quality Gate', properties: { passRate: 0.95 } }
    },
    {
      id: '4',
      type: 'process',
      position: { x: 700, y: 150 },
      data: { label: 'Processing', properties: { processingTime: 5.8, capacity: 1 } }
    },
    {
      id: '5',
      type: 'process',
      position: { x: 700, y: 250 },
      data: { label: 'Rework', properties: { processingTime: 8.2, capacity: 1 } }
    },
    {
      id: '6',
      type: 'sink',
      position: { x: 900, y: 200 },
      data: { label: 'Completed Orders', properties: {} }
    }
  ],
  edges: [
    { id: 'e1-2', source: '1', target: '2' },
    { id: 'e2-3', source: '2', target: '3' },
    { id: 'e3-4', source: '3', target: '4' },
    { id: 'e3-5', source: '3', target: '5' },
    { id: 'e4-6', source: '4', target: '6' },
    { id: 'e5-3', source: '5', target: '3' },
  ],
  properties: {
    simulationLength: 8, // hours
    warmupPeriod: 1, // hours
    replications: 10
  },
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
});

export const nodeTypes = [
  {
    type: 'source',
    label: 'Source',
    description: 'Generates entities entering the system',
    icon: '📥',
    category: 'flow',
  },
  {
    type: 'process',
    label: 'Process',
    description: 'Processes entities with specified time and resources',
    icon: '⚙️',
    category: 'process',
  },
  {
    type: 'decision',
    label: 'Decision',
    description: 'Routes entities based on conditions or probabilities',
    icon: '🔀',
    category: 'logic',
  },
  {
    type: 'resource',
    label: 'Resource Pool',
    description: 'Manages shared resources like workers or machines',
    icon: '👥',
    category: 'resource',
  },
  {
    type: 'delay',
    label: 'Delay',
    description: 'Introduces time delays in the process',
    icon: '⏱️',
    category: 'process',
  },
  {
    type: 'sink',
    label: 'Sink',
    description: 'Entities exit the system here',
    icon: '📤',
    category: 'flow',
  },
];