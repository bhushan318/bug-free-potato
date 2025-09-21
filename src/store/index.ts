// import { create } from 'zustand';
// import { devtools, persist } from 'zustand/middleware';
// import { AppState, SimulationModel, ChatMessage, DashboardData, AppTheme } from '../types';
// import { generateMockDashboardData } from '../utils/mockData';

// interface SimulyticsStore extends AppState {
//   // Model actions
//   setCurrentModel: (model: SimulationModel | null) => void;
//   addModel: (model: SimulationModel) => void;
//   updateModel: (id: string, updates: Partial<SimulationModel>) => void;
//   deleteModel: (id: string) => void;
//   saveModel: () => void;
//   loadModel: (id: string) => void;
  
//   // UI actions
//   setActiveTab: (tab: AppState['activeTab']) => void;
//   setTheme: (theme: Partial<AppTheme>) => void;
//   setLoading: (loading: boolean) => void;
  
//   // AI Assistant
//   chatMessages: ChatMessage[];
//   addChatMessage: (message: ChatMessage) => void;
//   clearChat: () => void;
  
//   // Dashboard
//   dashboardData: DashboardData;
//   updateDashboardData: (data: DashboardData) => void;
// }

// const useSimulyticsStore = create<SimulyticsStore>()(
//   devtools(
//     persist(
//       (set, get) => ({
//         // Initial state
//         currentModel: null,
//         models: [],
//         theme: {
//           mode: 'light',
//           primaryColor: '#1890ff',
//           secondaryColor: '#52c41a',
//         },
//         activeTab: 'model-builder',
//         isLoading: false,
//         chatMessages: [],
//         dashboardData: generateMockDashboardData(),

//         // Model actions
//         setCurrentModel: (model) => set({ currentModel: model }),
        
//         addModel: (model) => set((state) => ({ 
//           models: [...state.models, model],
//           currentModel: model 
//         })),
        
//         updateModel: (id, updates) => set((state) => {
//           const updatedModels = state.models.map(model => 
//             model.id === id ? { ...model, ...updates, updatedAt: new Date().toISOString() } : model
//           );
//           const updatedCurrentModel = state.currentModel?.id === id 
//             ? { ...state.currentModel, ...updates, updatedAt: new Date().toISOString() }
//             : state.currentModel;
          
//           return { 
//             models: updatedModels,
//             currentModel: updatedCurrentModel 
//           };
//         }),
        
//         deleteModel: (id) => set((state) => ({
//           models: state.models.filter(model => model.id !== id),
//           currentModel: state.currentModel?.id === id ? null : state.currentModel
//         })),
        
//         saveModel: () => {
//           const { currentModel } = get();
//           if (currentModel) {
//             const existingIndex = get().models.findIndex(m => m.id === currentModel.id);
//             if (existingIndex >= 0) {
//               get().updateModel(currentModel.id, currentModel);
//             } else {
//               get().addModel(currentModel);
//             }
//           }
//         },
        
//         loadModel: (id) => {
//           const model = get().models.find(m => m.id === id);
//           if (model) {
//             set({ currentModel: model });
//           }
//         },
        
//         // UI actions
//         setActiveTab: (tab) => set({ activeTab: tab }),
        
//         setTheme: (theme) => set((state) => ({ 
//           theme: { ...state.theme, ...theme } 
//         })),
        
//         setLoading: (loading) => set({ isLoading: loading }),
        
//         // AI Assistant actions
//         addChatMessage: (message) => set((state) => ({
//           chatMessages: [...state.chatMessages, message]
//         })),
        
//         clearChat: () => set({ chatMessages: [] }),
        
//         // Dashboard actions
//         updateDashboardData: (data) => set({ dashboardData: data }),
//       }),
//       {
//         name: 'simulytics-store',
//         partialize: (state) => ({
//           models: state.models,
//           theme: state.theme,
//           currentModel: state.currentModel,
//         }),
//       }
//     )
//   )
// );

// export default useSimulyticsStore;

import { create } from 'zustand';
import { devtools, persist } from 'zustand/middleware';
import { AppState, SimulationModel, ChatMessage, DashboardData, AppTheme } from '../types';
import { generateMockDashboardData } from '../utils/mockData';

interface SimulyticsStore extends AppState {
  // Model actions
  setCurrentModel: (model: SimulationModel | null) => void;
  addModel: (model: SimulationModel) => void;
  updateModel: (id: string, updates: Partial<SimulationModel>) => void;
  deleteModel: (id: string) => void;
  saveModel: () => void;
  loadModel: (id: string) => void;
  
  // UI actions
  setActiveTab: (tab: AppState['activeTab']) => void;
  setTheme: (theme: Partial<AppTheme>) => void;
  setLoading: (loading: boolean) => void;
  
  // AI Assistant
  chatMessages: ChatMessage[];
  addChatMessage: (message: ChatMessage) => void;
  clearChat: () => void;
  
  // Dashboard
  dashboardData: DashboardData;
  updateDashboardData: (data: DashboardData) => void;
}

// FIXED: Frozen default objects to prevent recreation
const DEFAULT_THEME: Readonly<AppTheme> = Object.freeze({
  mode: 'light',
  primaryColor: '#1890ff',
  secondaryColor: '#52c41a',
});

const DEFAULT_DASHBOARD_DATA = generateMockDashboardData();

const useSimulyticsStore = create<SimulyticsStore>()(
  devtools(
    persist(
      (set, get) => ({
        // Initial state with frozen objects
        currentModel: null,
        models: [],
        theme: DEFAULT_THEME,
        activeTab: 'model-builder',
        isLoading: false,
        chatMessages: [],
        dashboardData: DEFAULT_DASHBOARD_DATA,

        // Model actions
        setCurrentModel: (model) => {
          const current = get().currentModel;
          if (current !== model) {
            console.log('Setting current model:', model?.id || 'null');
            set({ currentModel: model });
          }
        },
        
        addModel: (model) => set((state) => ({ 
          models: [...state.models, model],
          currentModel: model 
        })),
        
        updateModel: (id, updates) => set((state) => {
          const updatedModels = state.models.map(model => 
            model.id === id ? { ...model, ...updates, updatedAt: new Date().toISOString() } : model
          );
          const updatedCurrentModel = state.currentModel?.id === id 
            ? { ...state.currentModel, ...updates, updatedAt: new Date().toISOString() }
            : state.currentModel;
          
          return { 
            models: updatedModels,
            currentModel: updatedCurrentModel 
          };
        }),
        
        deleteModel: (id) => set((state) => ({
          models: state.models.filter(model => model.id !== id),
          currentModel: state.currentModel?.id === id ? null : state.currentModel
        })),
        
        saveModel: () => {
          const { currentModel } = get();
          if (currentModel) {
            const existingIndex = get().models.findIndex(m => m.id === currentModel.id);
            if (existingIndex >= 0) {
              get().updateModel(currentModel.id, currentModel);
            } else {
              get().addModel(currentModel);
            }
          }
        },
        
        loadModel: (id) => {
          const model = get().models.find(m => m.id === id);
          if (model) {
            set({ currentModel: model });
          }
        },
        
        // FIXED: UI actions with strict equality checks
        setActiveTab: (tab) => {
          const currentTab = get().activeTab;
          if (currentTab !== tab) {
            console.log('Tab changing:', { from: currentTab, to: tab });
            set({ activeTab: tab });
          }
        },
        
        setTheme: (themeUpdates) => set((state) => {
          // Create new theme object only if there are actual changes
          const currentTheme = state.theme;
          const hasChanges = Object.entries(themeUpdates).some(
            ([key, value]) => currentTheme[key as keyof AppTheme] !== value
          );
          
          if (!hasChanges) {
            return state; // No changes, return current state
          }
          
          const newTheme = Object.freeze({ ...currentTheme, ...themeUpdates });
          console.log('Theme changing:', { from: currentTheme, to: newTheme });
          return { theme: newTheme };
        }),
        
        setLoading: (loading) => {
          const currentLoading = get().isLoading;
          if (currentLoading !== loading) {
            set({ isLoading: loading });
          }
        },
        
        // AI Assistant actions
        addChatMessage: (message) => set((state) => ({
          chatMessages: [...state.chatMessages, message]
        })),
        
        clearChat: () => set({ chatMessages: [] }),
        
        // Dashboard actions
        updateDashboardData: (data) => set({ dashboardData: data }),
      }),
      {
        name: 'simulytics-store',
        version: 2, // Increment version to force migration
        partialize: (state) => ({
          models: state.models,
          theme: state.theme,
          currentModel: state.currentModel,
          activeTab: state.activeTab,
        }),
        migrate: (persistedState: any, version: number) => {
          console.log('Migrating store from version:', version);
          
          // Force clean state for versions < 2
          if (version < 2) {
            return {
              models: [],
              theme: DEFAULT_THEME,
              currentModel: null,
              activeTab: 'model-builder',
            };
          }
          
          return persistedState;
        },
      }
    ),
    {
      name: 'simulytics-store',
    }
  )
);

export default useSimulyticsStore;