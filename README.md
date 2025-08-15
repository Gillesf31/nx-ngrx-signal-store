# Todo Management with Nx, Angular & NgRx Signal Store

A simple todo application demonstrating modern Angular development patterns using Nx monorepo architecture and NgRx Signal Store for state management.

## Tech Stack

### **Nx Monorepo**
- **Workspace Architecture** - Organized libraries with clear separation of concerns
- **Domain-Driven Structure** - Features split into data-access, store, feature, ui, and util libraries
- **Build Optimization** - Incremental builds and dependency graph management
- **Dependency Boundaries** - ESLint rules enforce clean architecture patterns

### **Angular 20**
- **Standalone Components** - Modern architecture without NgModules
- **Signal-Based Reactivity** - Latest reactive primitives for state management
- **Lazy Loading** - Route-based code splitting for better performance

### **NgRx Signal Store**
- **Modern State Management** - Signal-based store with computed selectors
- **Reactive Updates** - Automatic UI synchronization with state changes
- **Structured State** - Clean separation of actions, state, and computed values

## Project Structure & Dependencies

```
libs/todo-management/todo/
├── data-access/    # HTTP services and external data
├── store/          # NgRx Signal Store implementation
├── feature/        # Smart components with business logic
├── ui/             # Presentational components
└── util/           # Shared models and types
```

### Library Types & Dependency Rules

The project enforces strict dependency boundaries through ESLint configuration:

#### **🎯 App** (`type:app`)
- **Purpose**: Main application entry point
- **Can depend on**: `feature` libraries only
- **Example**: `apps/todo-management`

#### **🏗️ Feature** (`type:feature`)
- **Purpose**: Smart components that orchestrate business logic
- **Can depend on**: `ui`, `data-access`, `store`, `util`
- **Cannot depend on**: Other features or apps
- **Example**: `libs/todo-management/todo/feature`

#### **🏪 Store** (`type:store`)
- **Purpose**: NgRx Signal Store state management
- **Can depend on**: `data-access` for external data, other stores
- **Cannot depend on**: UI or feature components
- **Example**: `libs/todo-management/todo/store`

#### **🌐 Data Access** (`type:data-access`)
- **Purpose**: HTTP services and external API communication
- **Can depend on**: `util` for models, other data-access services
- **Cannot depend on**: UI, features, or stores
- **Example**: `libs/todo-management/todo/data-access`

#### **🎨 UI** (`type:ui`)
- **Purpose**: Presentational components with no business logic
- **Can depend on**: `util` for types/models only
- **Cannot depend on**: Features, stores, or data-access
- **Example**: `libs/todo-management/todo/ui`

#### **🔧 Util** (`type:util`)
- **Purpose**: Shared utilities, models, types, and constants
- **Can depend on**: Other util libraries only
- **Cannot depend on**: Any other library types
- **Example**: `libs/todo-management/todo/util`

This architecture ensures:
- **Clean separation of concerns**
- **Unidirectional data flow** 
- **Reusable components**
- **Testable business logic**
- **Prevents circular dependencies**

## Getting Started

### Development Server
```bash
npx nx run todo-management:serve
```

### Graph
```bash
npx nx graph
```
