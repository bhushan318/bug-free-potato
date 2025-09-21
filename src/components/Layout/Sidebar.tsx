import React from 'react';
import { Layout, Collapse, Space, Typography, Card } from 'antd';
import { DragEndEvent } from '@dnd-kit/core';
import DraggableItem from '../DragDrop/DraggableItem';
import { nodeTypes } from '../../utils/mockData';
import useSimulyticsStore from '../../store';

const { Sider } = Layout;
const { Panel } = Collapse;
const { Text } = Typography;

interface SidebarProps {
  collapsed: boolean;
  onCollapse: (collapsed: boolean) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ collapsed, onCollapse }) => {
  const { theme, activeTab } = useSimulyticsStore();

  const groupedComponents = nodeTypes.reduce((acc, component) => {
    if (!acc[component.category]) {
      acc[component.category] = [];
    }
    acc[component.category].push(component);
    return acc;
  }, {} as Record<string, typeof nodeTypes>);

  if (activeTab !== 'model-builder') {
    return null;
  }

  return (
    <Sider
      collapsible
      collapsed={collapsed}
      onCollapse={onCollapse}
      width={300}
      style={{
        background: theme.mode === 'dark' ? '#141414' : '#fafafa',
        borderRight: `1px solid ${theme.mode === 'dark' ? '#303030' : '#f0f0f0'}`,
      }}
    >
      <div style={{ padding: '16px 12px' }}>
        <Typography.Title level={5} style={{ margin: 0, marginBottom: 16 }}>
          Component Library
        </Typography.Title>
        
        <Collapse
          ghost
          defaultActiveKey={['flow', 'process', 'logic']}
          style={{ border: 'none' }}
        >
          {Object.entries(groupedComponents).map(([category, components]) => (
            <Panel 
              header={category.charAt(0).toUpperCase() + category.slice(1)} 
              key={category}
            >
              <Space direction="vertical" style={{ width: '100%' }} size="small">
                {components.map((component) => (
                  <DraggableItem
                    key={component.type}
                    id={component.type}
                    type={component.type}
                    data={component}
                  >
                    <Card
                      size="small"
                      style={{ 
                        cursor: 'grab',
                        border: `1px solid ${theme.mode === 'dark' ? '#303030' : '#e8e8e8'}`,
                        background: theme.mode === 'dark' ? '#1f1f1f' : '#fff',
                      }}
                      bodyStyle={{ padding: '8px 12px' }}
                    >
                      <Space>
                        <span style={{ fontSize: '16px' }}>{component.icon}</span>
                        <div>
                          <Text strong>{component.label}</Text>
                          <div>
                            <Text type="secondary" style={{ fontSize: '12px' }}>
                              {component.description}
                            </Text>
                          </div>
                        </div>
                      </Space>
                    </Card>
                  </DraggableItem>
                ))}
              </Space>
            </Panel>
          ))}
        </Collapse>
      </div>
    </Sider>
  );
};

export default Sidebar;