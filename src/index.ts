/**
 * Focus Flow - Public API
 */

// Types
export * from './types.js';

// Store
export {
  useFocusFlowStore,
  initializeStore,
} from './store/index.js';

// Hooks
export {
  useEntities,
  useEntity,
  useGroupedEntities,
  useTodayEntities,
  useUpcomingEntities,
  useHabitEntities,
  useCRUDOperations,
  useStatusOperations,
  useTimeLogging,
  useStoreHydration,
  useFocusFlowOperations,
} from './hooks.js';

// Storage
export {
  LocalStorageAdapter,
  MemoryStorageAdapter,
  type StorageAdapter,
} from './storage/adapter.js';
