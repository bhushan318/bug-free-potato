// import React from 'react';
// import { Tabs } from 'antd';
// import { 
//   BuildOutlined, 
//   RobotOutlined, 
//   BarChartOutlined 
// } from '@ant-design/icons';
// import useSimulyticsStore from '../../store';

// const TabNavigation: React.FC = () => {
//   const { activeTab, setActiveTab, theme } = useSimulyticsStore();

//   const tabItems = [
//     {
//       key: 'model-builder',
//       label: 'Model Builder',
//       icon: <BuildOutlined />,
//     },
//     {
//       key: 'ai-assistant',
//       label: 'AI Assistant',
//       icon: <RobotOutlined />,
//     },
//     {
//       key: 'results',
//       label: 'Results Dashboard',
//       icon: <BarChartOutlined />,
//     },
//   ];

//   return (
//     <Tabs
//       activeKey={activeTab}
//       onChange={(key) => setActiveTab(key as any)}
//       items={tabItems}
//       style={{
//         background: theme.mode === 'dark' ? '#141414' : '#fff',
//         margin: 0,
//         borderBottom: `1px solid ${theme.mode === 'dark' ? '#303030' : '#f0f0f0'}`,
//       }}
//       tabBarStyle={{
//         margin: 0,
//         padding: '0 24px',
//       }}
//     />
//   );
// };

// export default TabNavigation;

import React, { useMemo, useCallback } from 'react';
import { Tabs } from 'antd';
import type { TabsProps } from 'antd';
import { 
  BuildOutlined, 
  RobotOutlined, 
  BarChartOutlined 
} from '@ant-design/icons';
import useSimulyticsStore from '../../store';

type TabKey = 'model-builder' | 'ai-assistant' | 'results';

const TabNavigation: React.FC = () => {
  // FIXED: Use individual selectors to prevent unnecessary re-renders
  const activeTab = useSimulyticsStore((state) => state.activeTab);
  const themeMode = useSimulyticsStore((state) => state.theme.mode);
  const setActiveTab = useSimulyticsStore((state) => state.setActiveTab);

  // FIXED: Memoize tabItems with stable references
  const tabItems: TabsProps['items'] = useMemo(() => [
    {
      key: 'model-builder',
      label: 'Model Builder',
      icon: <BuildOutlined />,
    },
    {
      key: 'ai-assistant', 
      label: 'AI Assistant',
      icon: <RobotOutlined />,
    },
    {
      key: 'results',
      label: 'Results Dashboard',
      icon: <BarChartOutlined />,
    },
  ], []); // Empty dependency array since these never change

  // FIXED: Memoize styles based only on themeMode
  const tabStyle = useMemo(() => ({
    background: themeMode === 'dark' ? '#141414' : '#fff',
    margin: 0,
    borderBottom: `1px solid ${themeMode === 'dark' ? '#303030' : '#f0f0f0'}`,
  }), [themeMode]);

  // FIXED: Static tabBarStyle (never changes)
  const tabBarStyle = useMemo(() => ({
    margin: 0,
    padding: '0 24px',
  }), []);

  // FIXED: Memoized change handler with validation
  const handleTabChange = useCallback((key: string) => {
    // Validate the key before setting
    if (key !== activeTab && (key === 'model-builder' || key === 'ai-assistant' || key === 'results')) {
      console.log('TabNavigation: Changing tab from', activeTab, 'to', key);
      setActiveTab(key as TabKey);
    }
  }, [activeTab, setActiveTab]);

  // FIXED: Ensure activeTab is always valid
  const safeActiveTab = useMemo(() => {
    return activeTab && ['model-builder', 'ai-assistant', 'results'].includes(activeTab) 
      ? activeTab 
      : 'model-builder';
  }, [activeTab]);

  return (
    <Tabs
      activeKey={safeActiveTab}
      onChange={handleTabChange}
      items={tabItems}
      style={tabStyle}
      tabBarStyle={tabBarStyle}
      destroyInactiveTabPane={false}
      animated={false} // FIXED: Disable animations to prevent render issues
    />
  );
};

export default TabNavigation;