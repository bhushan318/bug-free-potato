// import React, { useState } from 'react';
// import { ConfigProvider, Layout, theme as antdTheme } from 'antd';
// import { DndContext, DragEndEvent } from '@dnd-kit/core';
// import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

// import useSimulyticsStore from './store';
// import { createSampleModel } from './utils/mockData';

// // Layout Components
// import AppHeader from './components/Layout/Header';
// import Sidebar from './components/Layout/Sidebar';
// import TabNavigation from './components/Layout/TabNavigation';
// import BottomPanel from './components/Layout/BottomPanel';

// // Feature Components
// import Canvas from './features/model-builder/Canvas';
// import PropertiesPanel from './features/model-builder/PropertiesPanel';
// import ChatInterface from './features/ai-assistant/ChatInterface';
// import Dashboard from './features/results/Dashboard';

// const { Content } = Layout;

// function App() {
//   const { theme: appTheme, activeTab, currentModel, setCurrentModel } = useSimulyticsStore();
//   const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
//   const [propertiesCollapsed, setPropertiesCollapsed] = useState(false);

//   // Initialize with sample model if none exists
//   React.useEffect(() => {
//     if (!currentModel) {
//       setCurrentModel(createSampleModel());
//     }
//   }, [currentModel, setCurrentModel]);

//   const handleDragEnd = (event: DragEndEvent) => {
//     const { active, over } = event;
    
//     if (over && over.id === 'canvas-droppable') {
//       console.log('Dropped component:', active.id, 'on canvas');
//     }
//   };

//   const renderMainContent = () => {
//     switch (activeTab) {
//       case 'model-builder':
//         return (
//           <Layout style={{ height: '100%' }}>
//             <Sidebar 
//               collapsed={sidebarCollapsed} 
//               onCollapse={setSidebarCollapsed} 
//             />
//             <Content style={{ position: 'relative' }}>
//               <DndContext onDragEnd={handleDragEnd}>
//                 <Canvas />
//               </DndContext>
//             </Content>
//             <PropertiesPanel collapsed={propertiesCollapsed} />
//           </Layout>
//         );
//       case 'ai-assistant':
//         return <ChatInterface />;
//       case 'results':
//         return <Dashboard />;
//       default:
//         return <div>Select a tab to begin</div>;
//     }
//   };

//   return (
//     <ConfigProvider
//       theme={{
//         algorithm: appTheme.mode === 'dark' ? antdTheme.darkAlgorithm : antdTheme.defaultAlgorithm,
//         token: {
//           colorPrimary: appTheme.primaryColor,
//           colorSuccess: appTheme.secondaryColor,
//         },
//       }}
//     >
//       <Router>
//         <Layout style={{ height: '100vh', overflow: 'hidden' }}>
//           <AppHeader />
//           <TabNavigation />
//           <Layout style={{ height: 'calc(100vh - 112px)' }}>
//             <Content style={{ display: 'flex', flexDirection: 'column' }}>
//               <div style={{ flex: 1, overflow: 'hidden' }}>
//                 <Routes>
//                   <Route path="/" element={renderMainContent()} />
//                   <Route path="*" element={<Navigate to="/" replace />} />
//                 </Routes>
//               </div>
//               <BottomPanel />
//             </Content>
//           </Layout>
//         </Layout>
//       </Router>
//     </ConfigProvider>
//   );
// }

// export default App;


import React, { useState, useMemo, useCallback } from 'react';
import { ConfigProvider, Layout, theme as antdTheme } from 'antd';
import { DndContext, DragEndEvent } from '@dnd-kit/core';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

import useSimulyticsStore from './store';
import { createSampleModel } from './utils/mockData';

// Layout Components
import AppHeader from './components/Layout/Header';
import Sidebar from './components/Layout/Sidebar';
import TabNavigation from './components/Layout/TabNavigation';
import BottomPanel from './components/Layout/BottomPanel';

// Feature Components
import Canvas from './features/model-builder/Canvas';
import PropertiesPanel from './features/model-builder/PropertiesPanel';
import ChatInterface from './features/ai-assistant/ChatInterface';
import Dashboard from './features/results/Dashboard';

const { Content } = Layout;

function App() {
  // Use individual selectors to prevent unnecessary re-renders
  const appTheme = useSimulyticsStore((state) => state.theme);
  const activeTab = useSimulyticsStore((state) => state.activeTab);
  const currentModel = useSimulyticsStore((state) => state.currentModel);
  const setCurrentModel = useSimulyticsStore((state) => state.setCurrentModel);
  
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [propertiesCollapsed, setPropertiesCollapsed] = useState(false);

  // Initialize with sample model if none exists
  React.useEffect(() => {
    if (!currentModel) {
      setCurrentModel(createSampleModel());
    }
  }, [currentModel, setCurrentModel]);

  // Memoize the drag handler to prevent recreation
  const handleDragEnd = useCallback((event: DragEndEvent) => {
    const { active, over } = event;
    
    if (over && over.id === 'canvas-droppable') {
      console.log('Dropped component:', active.id, 'on canvas');
    }
  }, []);

  // Memoize the ConfigProvider theme to prevent recreation
  const configTheme = useMemo(() => ({
    algorithm: appTheme.mode === 'dark' ? antdTheme.darkAlgorithm : antdTheme.defaultAlgorithm,
    token: {
      colorPrimary: appTheme.primaryColor,
      colorSuccess: appTheme.secondaryColor,
    },
  }), [appTheme.mode, appTheme.primaryColor, appTheme.secondaryColor]);

  // Memoize layout styles to prevent recreation
  const layoutStyles = useMemo(() => ({
    main: { height: '100vh', overflow: 'hidden' as const },
    content: { height: 'calc(100vh - 112px)' },
    innerContent: { display: 'flex' as const, flexDirection: 'column' as const },
    flexContainer: { flex: 1, overflow: 'hidden' as const },
    modelBuilder: { height: '100%' },
    canvasContainer: { position: 'relative' as const },
  }), []);

  // Memoize the main content renderer
  const renderMainContent = useCallback(() => {
    switch (activeTab) {
      case 'model-builder':
        return (
          <Layout style={layoutStyles.modelBuilder}>
            <Sidebar 
              collapsed={sidebarCollapsed} 
              onCollapse={setSidebarCollapsed} 
            />
            <Content style={layoutStyles.canvasContainer}>
              <DndContext onDragEnd={handleDragEnd}>
                <Canvas />
              </DndContext>
            </Content>
            <PropertiesPanel collapsed={propertiesCollapsed} />
          </Layout>
        );
      case 'ai-assistant':
        return <ChatInterface />;
      case 'results':
        return <Dashboard />;
      default:
        return <div>Select a tab to begin</div>;
    }
  }, [
    activeTab, 
    sidebarCollapsed, 
    propertiesCollapsed, 
    handleDragEnd, 
    layoutStyles.modelBuilder, 
    layoutStyles.canvasContainer
  ]);

  return (
    <ConfigProvider theme={configTheme}>
      <Router>
        <Layout style={layoutStyles.main}>
          <AppHeader />
          <TabNavigation />
          <Layout style={layoutStyles.content}>
            <Content style={layoutStyles.innerContent}>
              <div style={layoutStyles.flexContainer}>
                <Routes>
                  <Route path="/" element={renderMainContent()} />
                  <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
              </div>
              <BottomPanel />
            </Content>
          </Layout>
        </Layout>
      </Router>
    </ConfigProvider>
  );
}

export default App;