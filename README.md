# Focus Flow - Data Store

A TypeScript-based state management solution for a time management and focus flow application using Zustand and LocalStorage persistence.

## Architecture

### Components

#### 1. Types (`src/types.ts`)
- **Entity**: Core data model with id, type, status, scheduledDate, timeLogs, and metadata
- **EntityType**: Enum for task, habit, project
- **EntityStatus**: Enum for pending, in_progress, completed, archived
- **TimeLog**: Model for tracking work sessions (date, durationSeconds)
- **GroupedEntities**: Grouped view of entities (today, upcoming, habits, all)
- **Enums & Constants**: Helper enums and status transition rules

#### 2. Storage Adapter (`src/storage/adapter.ts`)
Provides abstraction layer for persistence:
- **StorageAdapter**: Interface for pluggable storage backends
- **LocalStorageAdapter**: Browser localStorage implementation
- **MemoryStorageAdapter**: In-memory implementation for testing
- Graceful error handling and fallbacks

#### 3. Store (`src/store/index.ts`)
Zustand-based state management with:
- **CRUD Operations**: addEntity, updateEntity, deleteEntity, getEntity
- **Status Operations**: setStatus, toggleStatus with transition validation
- **Time Logging**: addTimeLog, removeTimeLog, getTotalTimeLogged with aggregation
- **Data Grouping**: Selectors for today, upcoming, habits, all entities
- **Persistence**: hydrate, persist with storage adapters
- **Initialization**: initializeStore with auto-persistence

#### 4. Hooks (`src/hooks.ts`)
React integration hooks:
- `useEntities()`: Get all entities
- `useEntity(id)`: Get specific entity
- `useGroupedEntities()`: Get grouped entities
- `useTodayEntities()`: Get today's entities
- `useUpcomingEntities()`: Get upcoming entities
- `useHabitEntities()`: Get habit entities
- `useCRUDOperations()`: CRUD operations
- `useStatusOperations()`: Status operations
- `useTimeLogging()`: Time logging operations
- `useStoreHydration()`: Check if store is hydrated
- `useFocusFlowOperations()`: All operations combined

## Usage

### Basic Setup

```typescript
import { useFocusFlowStore, initializeStore } from 'focus-flow';

// Initialize store with localStorage on app startup
await initializeStore();
```

### Adding an Entity

```typescript
import { useFocusFlowStore, EntityType, EntityStatus } from 'focus-flow';

const store = useFocusFlowStore.getState();
store.addEntity({
  id: 'task-1',
  type: EntityType.TASK,
  status: EntityStatus.PENDING,
  scheduledDate: Date.now(),
  timeLogs: [],
  title: 'My Task',
  description: 'Task description',
});
```

### Working with Time Logs

```typescript
const store = useFocusFlowStore.getState();

// Add a work session
store.addTimeLog('task-1', {
  date: Date.now(),
  durationSeconds: 1800, // 30 minutes
});

// Get total time logged
const total = store.getTotalTimeLogged('task-1'); // 1800 seconds
```

### Status Transitions

```typescript
const store = useFocusFlowStore.getState();

// Valid: PENDING -> IN_PROGRESS
store.setStatus('task-1', EntityStatus.IN_PROGRESS);

// Valid: IN_PROGRESS -> COMPLETED
store.setStatus('task-1', EntityStatus.COMPLETED);

// Toggle through states
store.toggleStatus('task-1');
```

### Grouping and Selection

```typescript
const store = useFocusFlowStore.getState();

// Get grouped entities
const grouped = store.getGroupedEntities();
console.log(grouped.today);     // Today's entities
console.log(grouped.upcoming);  // Upcoming entities
console.log(grouped.habits);    // All habits
console.log(grouped.all);       // All entities
```

### In React Components

```typescript
import {
  useTodayEntities,
  useTimeLogging,
  useStatusOperations,
} from 'focus-flow';

export function TaskList() {
  const todayEntities = useTodayEntities();
  const { toggleStatus } = useStatusOperations();
  const { getTotalTimeLogged } = useTimeLogging();

  return (
    <div>
      {todayEntities.map((entity) => (
        <div key={entity.id}>
          <h3>{entity.title}</h3>
          <p>Time logged: {getTotalTimeLogged(entity.id)} seconds</p>
          <button onClick={() => toggleStatus(entity.id)}>
            Toggle Status
          </button>
        </div>
      ))}
    </div>
  );
}
```

## Persistence

Data is automatically persisted to localStorage whenever the store changes. On page reload:

1. Store initializes from localStorage
2. If localStorage is unavailable or corrupted, store initializes empty
3. UI can check `store.isHydrated` to know when data is ready

### Custom Storage Adapter

```typescript
import { initializeStore, StorageAdapter } from 'focus-flow';

class DatabaseAdapter implements StorageAdapter {
  async getItem(key: string) {
    // Fetch from database
  }

  async setItem(key: string, value: string) {
    // Save to database
  }

  async removeItem(key: string) {
    // Delete from database
  }

  async clear() {
    // Clear all data
  }
}

await initializeStore(new DatabaseAdapter());
```

## Testing

Run tests with:

```bash
npm test
```

Tests cover:
- ✅ CRUD operations (add, update, delete, get)
- ✅ Status transitions and toggles
- ✅ Time logging and aggregation
- ✅ Data grouping (today, upcoming, habits)
- ✅ Persistence and hydration
- ✅ Error handling and graceful fallbacks

## TypeScript Support

All store operations are fully typed:

```typescript
import type { Entity, EntityType, EntityStatus } from 'focus-flow';

const entity: Entity = store.getEntity('task-1')!;
const status: EntityStatus = entity.status;
```

## Features

### Status Validation
- Enforces valid status transitions per state machine rules
- Prevents invalid transitions with warnings
- Provides `isValidStatusTransition` utility

### Time Logging
- Support for multiple work sessions
- Automatic aggregation of logged time
- Flexible time log structure for extensibility

### Date Grouping
- Automatic grouping by date (today, upcoming)
- Type-based grouping (habits)
- Configurable date helpers for future customization

### Persistence
- Automatic saving on state changes
- Graceful error handling
- Support for SSR (safe server-side rendering)
- Pluggable storage backends

## Design Decisions

1. **Zustand**: Lightweight, minimal, perfect for this use case
2. **Storage Adapter Pattern**: Allows easy migration from localStorage to database
3. **Memoized Hooks**: Prevent unnecessary re-renders in React components
4. **Status Machine**: Validates state transitions to maintain data integrity
5. **Time Logs Array**: Flexible for future features like session details, pause/resume, etc.

## Future Enhancements

- [ ] Offline sync capabilities
- [ ] Time log pause/resume functionality
- [ ] Analytics and reporting
- [ ] Sharing and collaboration
- [ ] Cloud synchronization
- [ ] Advanced filtering and search
