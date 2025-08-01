# Standard Rate Manager - Frontend

A modern React + TypeScript application built with Vite for managing transportation rates across different modes (Air, Ocean, Road, etc.).

## Overview

This project is built using **Vite + React + TypeScript** template, providing a fast development experience with hot module replacement (HMR) and modern tooling. The application serves as the user interface for the Standard Rate Manager system, featuring an intuitive dashboard for rate management, XLSX uploads, and approval workflows.

### Vite Features
- ⚡️ Lightning fast cold server start
- 🔥 Instant hot module replacement (HMR)
- 📦 Optimized build with Rollup
- 🔧 Rich features out-of-the-box
- 🎯 TypeScript support with esbuild

### Application Features
- 📊 **Dashboard** - View active and pending rates with statistics
- 📤 **File Upload** - Upload XLSX files with validation and error feedback
- ✏️ **Rate Management** - Create, edit, and manage rate sets
- 🔄 **Approval Workflow** - Review and approve/reject amendments
- 📱 **Responsive Design** - Works on desktop, tablet, and mobile


## Tech Stack

### Core Technologies
- **Vite** - Next generation frontend build tool
- **React 18** - Frontend framework with concurrent features
- **TypeScript** - Type safety and enhanced developer experience
- **Material-UI (MUI)** - React component library for faster development

### Development Tools
- **ESLint** - Code linting and quality enforcement
- **Prettier** - Code formatting
- **React Query** - Server state management and caching
- **React Router** - Client-side routing
- **Axios** - HTTP client for API communication

### Build & Development
```json
// Vite configuration highlights
{
  "build": "Rollup-based optimized bundling",
  "dev": "esbuild-powered fast refresh",
  "hmr": "Hot Module Replacement",
  "typescript": "Native TypeScript support"
}
```

## Prerequisites

- **Node.js** 18+ (LTS recommended)
- **npm** 8+ or **yarn** 1.22+ or **pnpm** 7+
- Modern browser with ES2020+ support

## Quick Start

### Using Vite Template (For New Projects)
```bash
# Create new Vite + React + TypeScript project
npm create vite@latest my-react-app -- --template react-ts
cd my-react-app
npm install
npm run dev
```

### This Project Setup
```bash
# Clone this specific project
git clone <repository-url>
cd standard-rate-manager-frontend
npm install
```

2. **Set up environment**
   ```bash
   cp .env.example .env
   # Edit .env with your API URL
   ```

3. **Start development server**
   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   ```

4. **Open browser**
   Go to `http://localhost:5173` (Vite's default port)

## Available Scripts

### Development
```bash
npm run dev          # Start Vite dev server with HMR
npm run build        # Build for production using Rollup
npm run preview      # Preview production build locally
```

### Code Quality
```bash
npm run lint         # Run ESLint
npm run lint:fix     # Fix ESLint issues automatically
npm run type-check   # Run TypeScript compiler check
```

### Testing
```bash
npm run test         # Run unit tests (if configured)
npm run test:ui      # Run tests with UI
npm run coverage     # Generate test coverage report
```

## Vite Configuration

### Key Configuration Files
```
├── vite.config.ts       # Vite configuration
├── tsconfig.json        # TypeScript configuration
├── tsconfig.node.json   # TypeScript config for Vite
├── .eslintrc.cjs        # ESLint configuration
└── index.html           # Entry HTML file
```

### Custom Vite Config Features
```typescript
// vite.config.ts highlights
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    open: true
  },
  build: {
    target: 'esnext',
    sourcemap: true
  }
})
```

## Project Structure

### Vite + React + TypeScript Structure
```
├── public/                 # Static assets
├── src/
│   ├── main.tsx           # Application entry point
│   ├── App.tsx            # Root component
│   ├── index.css          # Global styles
│   └── vite-env.d.ts      # Vite type definitions
├── index.html             # HTML template
├── vite.config.ts         # Vite configuration
├── tsconfig.json          # TypeScript configuration
└── package.json           # Dependencies and scripts
```

### Application Structure
```
src/
├── components/            # Reusable UI components
│   ├── DataTable/        # Advanced table component
│   ├── @extended/        # Enhanced MUI components
│   └── cards/            # Card components
├── pages/                # Route page components
│   ├── dashboard/        # Dashboard pages
│   └── rates/            # Rate management pages
├── api/                  # API service functions  
├── hooks/                # Custom React hooks
├── themes/               # Material-UI theme configuration
├── routes/               # App routing setup
├── types/                # TypeScript type definitions
├── providers/            # React context providers
└── utils/                # Utility functions
```

## Environment Variables

### Vite Environment Variables
Vite uses `VITE_` prefix for environment variables exposed to the client:

```env
# API Configuration
VITE_API_BASE_URL=http://localhost:3001/api
VITE_API_TIMEOUT=30000

# Application Settings
VITE_APP_NAME=Standard Rate Manager
VITE_APP_VERSION=1.0.0
VITE_ENVIRONMENT=development

# Feature Flags
VITE_ENABLE_MOCK_DATA=false
VITE_ENABLE_DEBUG_MODE=true
```

### Usage in Code
```typescript
// Access environment variables in TypeScript
const apiUrl = import.meta.env.VITE_API_BASE_URL;
const isDev = import.meta.env.DEV;
const isProd = import.meta.env.PROD;
```

## TypeScript Configuration

### Key TypeScript Features
- **Strict Mode**: Enabled for better type safety
- **Path Mapping**: Absolute imports from `src/`
- **React Types**: Full typing for React 18 features
- **Vite Types**: Built-in Vite environment types

```json
// tsconfig.json highlights
{
  "compilerOptions": {
    "target": "ES2020",
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "skipLibCheck": true,
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "resolveJsonModule": true,
    "isolatedModules": true,
    "noEmit": true,
    "jsx": "react-jsx",
    "strict": true
  }
}
```

## Development Guidelines

### Vite + React + TypeScript Best Practices

#### Component Development
```typescript
// Use functional components with TypeScript
interface Props {
  title: string;
  count?: number;
}

const MyComponent: React.FC<Props> = ({ title, count = 0 }) => {
  return <div>{title}: {count}</div>;
};

export default MyComponent;
```

#### Vite-Specific Patterns
```typescript
// Dynamic imports for code splitting
const LazyComponent = React.lazy(() => import('./LazyComponent'));

// Asset imports
import logoUrl from '/logo.svg';
import worker from './worker?worker';
```

#### TypeScript Integration
```typescript
// Type-safe environment variables
interface ImportMetaEnv {
  readonly VITE_API_BASE_URL: string;
  readonly VITE_APP_NAME: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
```

## Performance Optimizations

### Vite Optimizations
- **esbuild**: Lightning-fast TypeScript transpilation
- **Rollup**: Optimized production builds
- **Tree Shaking**: Automatic dead code elimination
- **Code Splitting**: Route-based and dynamic imports
- **Asset Optimization**: Automatic image and font optimization

### React Optimizations
- **React.memo**: Prevent unnecessary re-renders
- **useMemo/useCallback**: Expensive calculation caching
- **Lazy Loading**: Component-level code splitting
- **Virtual Scrolling**: Large dataset handling

## Contributing

### Development Workflow
1. Fork the repository
2. Create a feature branch: `git checkout -b feature/new-feature`
3. Make your changes following TypeScript and React best practices
4. Run quality checks:
   ```bash
   npm run type-check  # TypeScript compilation
   npm run lint        # ESLint checks
   npm run test        # Unit tests
   npm run build       # Production build test
   ```
5. Commit: `git commit -m "feat: add new feature"`
6. Push and create a Pull Request

### Code Style
- Follow TypeScript strict mode guidelines
- Use functional components with hooks
- Leverage Vite's fast refresh for development
- Implement proper error boundaries
- Use Material-UI design system consistently

## Troubleshooting

### Common Vite Issues
```bash
# Clear Vite cache
rm -rf node_modules/.vite

# Reset dependencies
rm -rf node_modules package-lock.json
npm install

# Build issues
npm run build --verbose
```

### TypeScript Issues
```bash
# Type checking
npm run type-check

# Regenerate types
npm run build
```

## Resources

### Vite + React + TypeScript
- [Vite Documentation](https://vitejs.dev/)
- [React TypeScript Cheatsheet](https://react-typescript-cheatsheet.netlify.app/)
- [Material-UI Documentation](https://mui.com/)

### Project Specific
- [API Documentation](./docs/api.md)
- [Component Library](./docs/components.md)
- [Deployment Guide](./docs/deployment.md)


## License

MIT License - see [LICENSE](LICENSE) file for details.

## Support

- Create an issue for bugs or feature requests
- Contact the development team for questions
- Check [Vite troubleshooting guide](https://vitejs.dev/guide/troubleshooting.html) for build issues

---

**Built with ⚡ Vite + React + TypeScript by the Trax Development Team**
