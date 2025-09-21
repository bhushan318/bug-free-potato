import React, { useState } from 'react';
import { Layout, Card, Form, Input, InputNumber, Select, Button, Space, Typography, Divider } from 'antd';
import { EditOutlined, DeleteOutlined } from '@ant-design/icons';
import useSimulyticsStore from '../../store';

const { Sider } = Layout;
const { Text, Title } = Typography;
const { Option } = Select;

interface PropertiesPanelProps {
  collapsed: boolean;
}

const PropertiesPanel: React.FC<PropertiesPanelProps> = ({ collapsed }) => {
  const { theme, currentModel, setCurrentModel } = useSimulyticsStore();
  const [selectedNode, setSelectedNode] = useState<any>(null);
  const [form] = Form.useForm();
  const isSettingFormFields = React.useRef(false);

  // Mock selected node for demonstration
  React.useEffect(() => {
    if (currentModel?.nodes.length) {
      isSettingFormFields.current = true;
      setSelectedNode(currentModel.nodes[0]);
      form.setFieldsValue({
        label: currentModel.nodes[0].data.label,
        ...currentModel.nodes[0].data.properties
      });
      isSettingFormFields.current = false;
    }
  }, [currentModel, form]);

  const handleFormChange = (changedValues: any, allValues: any) => {
    if (isSettingFormFields.current) {
      return;
    }
    
    if (selectedNode && currentModel) {
      const updatedNodes = currentModel.nodes.map(node =>
        node.id === selectedNode.id
          ? {
              ...node,
              data: {
                ...node.data,
                label: allValues.label,
                properties: { ...allValues, label: undefined }
              }
            }
          : node
      );

      setCurrentModel({
        ...currentModel,
        nodes: updatedNodes
      });
    }
  };

  const getPropertyFields = (nodeType: string) => {
    switch (nodeType) {
      case 'source':
        return (
          <>
            <Form.Item label="Arrival Rate" name="arrivalRate" initialValue={10}>
              <InputNumber min={0} step={0.1} addonAfter="entities/hr" />
            </Form.Item>
            <Form.Item label="Distribution" name="distribution" initialValue="exponential">
              <Select>
                <Option value="exponential">Exponential</Option>
                <Option value="normal">Normal</Option>
                <Option value="uniform">Uniform</Option>
                <Option value="constant">Constant</Option>
              </Select>
            </Form.Item>
          </>
        );
      case 'process':
        return (
          <>
            <Form.Item label="Processing Time" name="processingTime" initialValue={5.0}>
              <InputNumber min={0} step={0.1} addonAfter="min" />
            </Form.Item>
            <Form.Item label="Capacity" name="capacity" initialValue={1}>
              <InputNumber min={1} />
            </Form.Item>
            <Form.Item label="Resource Required" name="resourceRequired">
              <Select allowClear placeholder="Select resource">
                <Option value="worker">Worker</Option>
                <Option value="machine">Machine</Option>
                <Option value="equipment">Equipment</Option>
              </Select>
            </Form.Item>
          </>
        );
      case 'decision':
        return (
          <>
            <Form.Item label="Decision Type" name="decisionType" initialValue="probability">
              <Select>
                <Option value="probability">Probability</Option>
                <Option value="condition">Condition</Option>
                <Option value="attribute">Attribute</Option>
              </Select>
            </Form.Item>
            <Form.Item label="Pass Rate" name="passRate" initialValue={0.95}>
              <InputNumber min={0} max={1} step={0.01} />
            </Form.Item>
          </>
        );
      default:
        return null;
    }
  };

  if (collapsed || !selectedNode) {
    return null;
  }

  return (
    <Sider
      width={300}
      style={{
        background: theme.mode === 'dark' ? '#141414' : '#fafafa',
        borderLeft: `1px solid ${theme.mode === 'dark' ? '#303030' : '#f0f0f0'}`,
      }}
    >
      <div style={{ padding: '16px 12px' }}>
        <Card
          title={
            <Space>
              <EditOutlined />
              Properties
            </Space>
          }
          size="small"
          extra={
            <Button 
              icon={<DeleteOutlined />} 
              danger 
              size="small" 
              type="text"
              title="Delete Node"
            />
          }
          style={{
            background: theme.mode === 'dark' ? '#1f1f1f' : '#fff',
            border: `1px solid ${theme.mode === 'dark' ? '#303030' : '#d9d9d9'}`,
          }}
        >
          <Form
            form={form}
            layout="vertical"
            onValuesChange={handleFormChange}
            size="small"
          >
            <Form.Item label="Node ID">
              <Text code copyable>{selectedNode.id}</Text>
            </Form.Item>
            
            <Form.Item label="Type">
              <Text strong>{selectedNode.type}</Text>
            </Form.Item>

            <Form.Item label="Label" name="label">
              <Input />
            </Form.Item>

            <Divider />

            {getPropertyFields(selectedNode.type)}

            <Divider />

            <Form.Item label="Position">
              <Space>
                <InputNumber 
                  value={selectedNode.position.x} 
                  size="small" 
                  addonBefore="X"
                  disabled 
                />
                <InputNumber 
                  value={selectedNode.position.y} 
                  size="small" 
                  addonBefore="Y"
                  disabled 
                />
              </Space>
            </Form.Item>
          </Form>

          <Divider />

          <Space direction="vertical" style={{ width: '100%' }}>
            <Button type="primary" size="small" style={{ width: '100%' }}>
              Apply Changes
            </Button>
            <Button size="small" style={{ width: '100%' }}>
              Reset to Default
            </Button>
          </Space>
        </Card>
      </div>
    </Sider>
  );
};

export default PropertiesPanel;