import React from 'react';
import { Handle, Position, NodeProps } from 'reactflow';
import { Card, Typography, Space } from 'antd';
import useSimulyticsStore from '../../store';

const { Text } = Typography;

const getNodeIcon = (type: string) => {
  const icons = {
    source: '📥',
    process: '⚙️',
    decision: '🔀',
    resource: '👥',
    delay: '⏱️',
    sink: '📤',
  };
  return icons[type as keyof typeof icons] || '⚙️';
};

const getNodeColor = (type: string, theme: any) => {
  const colors = {
    source: theme.secondaryColor,
    process: theme.primaryColor,
    decision: '#faad14',
    resource: '#722ed1',
    delay: '#eb2f96',
    sink: '#f5222d',
  };
  return colors[type as keyof typeof colors] || theme.primaryColor;
};

const CustomNode: React.FC<NodeProps> = ({ data, type, selected }) => {
  const { theme } = useSimulyticsStore();
  const nodeColor = getNodeColor(type!, theme);

  return (
    <Card
      size="small"
      style={{
        minWidth: 120,
        border: selected 
          ? `2px solid ${nodeColor}` 
          : `1px solid ${theme.mode === 'dark' ? '#303030' : '#d9d9d9'}`,
        background: theme.mode === 'dark' ? '#1f1f1f' : '#fff',
        borderRadius: 8,
        boxShadow: selected 
          ? `0 4px 12px ${nodeColor}33` 
          : theme.mode === 'dark' 
            ? '0 2px 8px rgba(0,0,0,0.5)' 
            : '0 2px 8px rgba(0,0,0,0.1)',
      }}
      bodyStyle={{ padding: '8px 12px' }}
    >
      <Handle
        type="target"
        position={Position.Left}
        style={{ 
          background: nodeColor,
          border: 'none',
          width: 8,
          height: 8,
        }}
      />
      
      <Space direction="vertical" size="small" style={{ textAlign: 'center' }}>
        <div style={{ fontSize: '16px' }}>{getNodeIcon(type!)}</div>
        <Text strong style={{ fontSize: '12px', display: 'block' }}>
          {data.label}
        </Text>
        {data.properties && Object.keys(data.properties).length > 0 && (
          <Text type="secondary" style={{ fontSize: '10px' }}>
            {Object.entries(data.properties).slice(0, 1).map(([key, value]) => (
              `${key}: ${value}`
            ))}
          </Text>
        )}
      </Space>

      <Handle
        type="source"
        position={Position.Right}
        style={{ 
          background: nodeColor,
          border: 'none',
          width: 8,
          height: 8,
        }}
      />
    </Card>
  );
};

export default CustomNode;