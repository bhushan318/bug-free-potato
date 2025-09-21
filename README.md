# Simulytics Canvas

A professional simulation modeling and data analytics platform inspired by AnyLogic and Alteryx, built with React, TypeScript, and modern web technologies.

## Features

### 🎯 Model Builder
- **Interactive Canvas**: Drag-and-drop modeling with React Flow
- **Component Library**: Pre-built simulation blocks (Process, Decision, Resource, etc.)
- **Properties Panel**: Configure node properties and parameters
- **Visual Tools**: Zoom, pan, minimap, grid snap, and alignment tools
- **Model Validation**: Real-time validation and error checking

### 🤖 AI Assistant
- **Natural Language Interface**: Chat-based interaction for modeling guidance
- **Code Generation**: Automatic generation of simulation components
- **Optimization Suggestions**: AI-powered performance recommendations
- **Template Library**: Pre-built model templates and examples

### 📊 Results Dashboard
- **Interactive Analytics**: Real-time charts and visualizations
- **Performance Metrics**: KPIs, throughput, utilization tracking
- **Data Export**: CSV, PDF, and image export capabilities
- **Time-series Analysis**: Historical data trends and patterns

### 🎨 Professional UI
- **Dark/Light Themes**: Toggle between modern theme modes
- **Responsive Design**: Works on desktop, tablet, and mobile
- **Loading States**: Smooth transitions and feedback
- **Toast Notifications**: User-friendly error and success messages

## Technology Stack

- **Frontend**: React 18 + TypeScript + Vite
- **UI Framework**: Ant Design (antd)
- **State Management**: Zustand
- **Routing**: React Router v6
- **Drag & Drop**: @dnd-kit
- **Canvas/Diagramming**: React Flow
- **Charts**: Recharts
- **Styling**: Tailwind CSS + Ant Design
- **Code Highlighting**: react-syntax-highlighter
- **Testing**: Vitest + Testing Library

## Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd simulytics-canvas
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Build for production**
   ```bash
   npm run build
   ```

5. **Run tests**
   ```bash
   npm test
   ```

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm test` - Run tests
- `npm run lint` - Run ESLint

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Layout/         # Layout components (Header, Sidebar, etc.)
│   └── DragDrop/       # Drag and drop components
├── features/           # Feature-specific components
│   ├── model-builder/  # Canvas, nodes, properties panel
│   ├── ai-assistant/   # Chat interface and AI responses
│   └── results/        # Dashboard and analytics
├── hooks/              # Custom React hooks
├── store/              # Zustand state management
├── types/              # TypeScript type definitions
├── utils/              # Helper functions and utilities
└── styles/             # Global styles and themes
```

## Key Components

### Model Builder
- **Canvas**: Main modeling workspace with React Flow
- **CustomNode**: Reusable node component for simulation blocks
- **PropertiesPanel**: Configure selected node properties
- **Sidebar**: Component library and toolbox

### AI Assistant
- **ChatInterface**: Interactive chat with AI assistant
- **Message Rendering**: Support for text, code, and suggestions
- **Mock Responses**: Intelligent responses based on user input

### Results Dashboard
- **Overview Tab**: KPI cards and time-series charts
- **Process Analysis**: Detailed process performance metrics
- **Data Export**: Multiple export formats (CSV, PDF, PNG)

## Configuration

### Theme Customization
The app supports light and dark themes with customizable colors:

```typescript
const theme = {
  mode: 'light' | 'dark',
  primaryColor: '#1890ff',
  secondaryColor: '#52c41a',
};
```

### Adding New Node Types
To add new simulation components:

1. Add the node type to `src/types/index.ts`
2. Update the `nodeTypes` array in `src/utils/mockData.ts`
3. Add rendering logic in `CustomNode.tsx`
4. Update properties panel in `PropertiesPanel.tsx`

## State Management

The app uses Zustand for state management with the following stores:

- **Models**: Current model, saved models, CRUD operations
- **UI State**: Active tab, theme, loading states
- **AI Chat**: Chat messages and conversation history
- **Dashboard**: Analytics data and metrics

## Data Persistence

- **Models**: Saved to localStorage with auto-save functionality
- **Theme**: Persisted across browser sessions
- **Chat History**: Maintained during session
- **Dashboard Settings**: Cached for performance

## Performance Optimizations

- **Code Splitting**: Lazy loading of feature components
- **Memoization**: React.memo for expensive components
- **Virtual Scrolling**: For large datasets in tables
- **Debounced Updates**: For real-time model changes
- **Optimistic Updates**: Immediate UI feedback

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## Development Guidelines

### Code Style
- Use TypeScript for type safety
- Follow Ant Design component patterns
- Implement responsive design principles
- Add proper error handling and loading states

### Testing
- Write unit tests for utility functions
- Test component rendering and interactions
- Mock external dependencies
- Maintain high test coverage

### Performance
- Optimize bundle size with tree shaking
- Use lazy loading for routes
- Implement proper caching strategies
- Monitor runtime performance

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For support and questions, please open an issue in the repository.

---

Built with ❤️ using React, TypeScript, and modern web technologies.