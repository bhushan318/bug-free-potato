import React from 'react';
import { Layout, Space, Button, Dropdown, Switch, Typography, Avatar } from 'antd';
import { 
  UserOutlined, 
  SettingOutlined, 
  SaveOutlined, 
  FolderOpenOutlined,
  BulbOutlined,
  BulbFilled
} from '@ant-design/icons';
import type { MenuProps } from 'antd';
import useSimulyticsStore from '../../store';

const { Header: AntHeader } = Layout;
const { Text } = Typography;

const AppHeader: React.FC = () => {
  const { theme, setTheme, currentModel, saveModel } = useSimulyticsStore();

  const userMenuItems: MenuProps['items'] = [
    {
      key: '1',
      label: 'Profile Settings',
      icon: <UserOutlined />,
    },
    {
      key: '2',
      label: 'Preferences',
      icon: <SettingOutlined />,
    },
    {
      type: 'divider',
    },
    {
      key: '3',
      label: 'Sign Out',
      icon: <UserOutlined />,
    },
  ];

  const handleThemeToggle = (checked: boolean) => {
    setTheme({ mode: checked ? 'dark' : 'light' });
  };

  const handleSave = () => {
    saveModel();
  };

  return (
    <AntHeader 
      style={{ 
        padding: '0 24px',
        background: theme.mode === 'dark' ? '#141414' : '#fff',
        borderBottom: `1px solid ${theme.mode === 'dark' ? '#303030' : '#f0f0f0'}`,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
      }}
    >
      <Space>
        <div style={{ fontSize: '20px', fontWeight: 'bold', color: theme.primaryColor }}>
          📊 Simulytics Canvas
        </div>
        {currentModel && (
          <Text style={{ marginLeft: 24, color: theme.mode === 'dark' ? '#fff' : '#666' }}>
            {currentModel.name}
          </Text>
        )}
      </Space>

      <Space>
        <Button 
          icon={<SaveOutlined />}
          onClick={handleSave}
          disabled={!currentModel}
        >
          Save
        </Button>
        
        <Button icon={<FolderOpenOutlined />}>
          Open
        </Button>

        <Switch
          checked={theme.mode === 'dark'}
          onChange={handleThemeToggle}
          checkedChildren={<BulbFilled />}
          unCheckedChildren={<BulbOutlined />}
        />

        <Dropdown menu={{ items: userMenuItems }} placement="bottomRight">
          <Button type="text" style={{ padding: 4 }}>
            <Avatar size="small" icon={<UserOutlined />} />
          </Button>
        </Dropdown>
      </Space>
    </AntHeader>
  );
};

export default AppHeader;