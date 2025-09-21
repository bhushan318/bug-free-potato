import React, { useState } from 'react';
import { Layout, Tabs, Typography, List, Tag, Button, Space } from 'antd';
import { 
  BugOutlined, 
  InfoCircleOutlined, 
  ExclamationCircleOutlined,
  ClearOutlined
} from '@ant-design/icons';
import useSimulyticsStore from '../../store';

const { Text } = Typography;

interface LogEntry {
  id: string;
  level: 'info' | 'warning' | 'error';
  message: string;
  timestamp: string;
  source?: string;
}

const BottomPanel: React.FC = () => {
  const { theme } = useSimulyticsStore();
  const [logs] = useState<LogEntry[]>([
    {
      id: '1',
      level: 'info',
      message: 'Simulation model loaded successfully',
      timestamp: new Date().toISOString(),
      source: 'ModelBuilder'
    },
    {
      id: '2',
      level: 'warning',
      message: 'Process "Quality Check" has high utilization (82%)',
      timestamp: new Date().toISOString(),
      source: 'Analytics'
    },
    {
      id: '3',
      level: 'info',
      message: 'Connected 6 nodes with 6 edges',
      timestamp: new Date().toISOString(),
      source: 'ModelBuilder'
    },
  ]);

  const [status] = useState({
    modelStatus: 'Ready',
    simulationStatus: 'Not Running',
    lastSave: new Date().toLocaleTimeString(),
  });

  const getLogIcon = (level: string) => {
    switch (level) {
      case 'error': return <BugOutlined style={{ color: '#ff4d4f' }} />;
      case 'warning': return <ExclamationCircleOutlined style={{ color: '#faad14' }} />;
      default: return <InfoCircleOutlined style={{ color: '#1890ff' }} />;
    }
  };

  const getLogColor = (level: string) => {
    switch (level) {
      case 'error': return 'error';
      case 'warning': return 'warning';
      default: return 'processing';
    }
  };

  const tabItems = [
    {
      key: 'console',
      label: 'Console',
      children: (
        <div style={{ padding: '12px' }}>
          <Space style={{ marginBottom: 12 }}>
            <Button icon={<ClearOutlined />} size="small">
              Clear Console
            </Button>
            <Text type="secondary">
              {logs.length} messages
            </Text>
          </Space>
          <List
            size="small"
            dataSource={logs}
            renderItem={(log) => (
              <List.Item style={{ padding: '4px 0', border: 'none' }}>
                <Space>
                  {getLogIcon(log.level)}
                  <Tag color={getLogColor(log.level)}>{log.level}</Tag>
                  <Text>{log.message}</Text>
                  {log.source && (
                    <Text type="secondary" style={{ fontSize: '12px' }}>
                      [{log.source}]
                    </Text>
                  )}
                  <Text type="secondary" style={{ fontSize: '12px' }}>
                    {new Date(log.timestamp).toLocaleTimeString()}
                  </Text>
                </Space>
              </List.Item>
            )}
          />
        </div>
      ),
    },
    {
      key: 'status',
      label: 'Status',
      children: (
        <div style={{ padding: '12px' }}>
          <Space direction="vertical">
            <Space>
              <Text strong>Model:</Text>
              <Tag color="green">{status.modelStatus}</Tag>
            </Space>
            <Space>
              <Text strong>Simulation:</Text>
              <Tag color="default">{status.simulationStatus}</Tag>
            </Space>
            <Space>
              <Text strong>Last Saved:</Text>
              <Text type="secondary">{status.lastSave}</Text>
            </Space>
          </Space>
        </div>
      ),
    },
  ];

  return (
    <Layout.Footer
      style={{
        background: theme.mode === 'dark' ? '#141414' : '#fafafa',
        borderTop: `1px solid ${theme.mode === 'dark' ? '#303030' : '#f0f0f0'}`,
        padding: 0,
        height: '200px',
      }}
    >
      <Tabs
        defaultActiveKey="console"
        size="small"
        items={tabItems}
        tabBarStyle={{ margin: 0, paddingLeft: 12 }}
        style={{ height: '100%' }}
      />
    </Layout.Footer>
  );
};

export default BottomPanel;