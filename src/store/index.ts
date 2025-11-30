/**
 * Focus Flow Store
 * Zustand-based state management for entities with persistence
 */

import { create } from 'zustand';
import type { Entity, EntityStatus, EntityType, GroupedEntities, StoreState, TimeLog } from '../types.js';
import { EntityStatus as EntityStatusEnum, isValidStatusTransition } from '../types.js';
import type { StorageAdapter } from '../storage/adapter.js';
import { LocalStorageAdapter, MemoryStorageAdapter, STORAGE_KEY } from '../storage/adapter.js';

type StoreActions = {
  // CRUD operations
  addEntity: (entity: Omit<Entity, 'createdAt' | 'updatedAt'>) => void;
  updateEntity: (id: string, updates: Partial<Entity>) => void;
  deleteEntity: (id: string) => void;
  getEntity: (id: string) => Entity | undefined;

  // Status operations
  setStatus: (id: string, status: EntityStatus) => void;
  toggleStatus: (id: string) => void;

  // Time logging
  addTimeLog: (id: string, timeLog: TimeLog) => void;
  removeTimeLog: (id: string, logIndex: number) => void;
  getTotalTimeLogged: (id: string) => number; // Returns seconds

  // Data grouping and selection
  getGroupedEntities: () => GroupedEntities;
  getTodayEntities: () => Entity[];
  getUpcomingEntities: () => Entity[];
  getHabitEntities: () => Entity[];
  getAllEntities: () => Entity[];

  // Hydration
  hydrate: (adapter: StorageAdapter) => Promise<void>;
  persist: (adapter: StorageAdapter) => Promise<void>;
  setHydrated: (hydrated: boolean) => void;
};

type FocusFlowStore = StoreState & StoreActions;

const isToday = (timestamp: number): boolean => {
  const now = new Date();
  const date = new Date(timestamp);
  return (
    date.getFullYear() === now.getFullYear() &&
    date.getMonth() === now.getMonth() &&
    date.getDate() === now.getDate()
  );
};

const isUpcoming = (timestamp: number): boolean => {
  const now = new Date();
  now.setHours(0, 0, 0, 0);
  const date = new Date(timestamp);
  date.setHours(0, 0, 0, 0);
  return date > now;
};

export const useFocusFlowStore = create<FocusFlowStore>((set, get) => ({
  entities: {},
  isHydrated: false,

  // CRUD operations
  addEntity: (entity: Omit<Entity, 'createdAt' | 'updatedAt'>) => {
    const now = Date.now();
    const newEntity: Entity = {
      ...entity,
      createdAt: now,
      updatedAt: now,
    };
    set((state) => ({
      entities: {
        ...state.entities,
        [newEntity.id]: newEntity,
      },
    }));
  },

  updateEntity: (id: string, updates: Partial<Entity>) => {
    set((state) => {
      const entity = state.entities[id];
      if (!entity) return state;

      return {
        entities: {
          ...state.entities,
          [id]: {
            ...entity,
            ...updates,
            id: entity.id, // Ensure id never changes
            createdAt: entity.createdAt, // Ensure createdAt never changes
            updatedAt: Date.now(),
          },
        },
      };
    });
  },

  deleteEntity: (id: string) => {
    set((state) => {
      const { [id]: _, ...rest } = state.entities;
      return { entities: rest };
    });
  },

  getEntity: (id: string) => {
    return get().entities[id];
  },

  // Status operations
  setStatus: (id: string, status: EntityStatus) => {
    const entity = get().getEntity(id);
    if (!entity) return;

    if (!isValidStatusTransition(entity.status, status)) {
      console.warn(
        `Invalid status transition from ${entity.status} to ${status}`
      );
      return;
    }

    get().updateEntity(id, { status });
  },

  toggleStatus: (id: string) => {
    const entity = get().getEntity(id);
    if (!entity) return;

    const nextStatus =
      entity.status === EntityStatusEnum.PENDING
        ? EntityStatusEnum.IN_PROGRESS
        : entity.status === EntityStatusEnum.IN_PROGRESS
          ? EntityStatusEnum.COMPLETED
          : EntityStatusEnum.PENDING;

    get().setStatus(id, nextStatus);
  },

  // Time logging
  addTimeLog: (id: string, timeLog: TimeLog) => {
    const entity = get().getEntity(id);
    if (!entity) return;

    const updatedTimeLogs = [...entity.timeLogs, timeLog];
    get().updateEntity(id, { timeLogs: updatedTimeLogs });
  },

  removeTimeLog: (id: string, logIndex: number) => {
    const entity = get().getEntity(id);
    if (!entity) return;

    const updatedTimeLogs = entity.timeLogs.filter((_, i) => i !== logIndex);
    get().updateEntity(id, { timeLogs: updatedTimeLogs });
  },

  getTotalTimeLogged: (id: string) => {
    const entity = get().getEntity(id);
    if (!entity) return 0;

    return entity.timeLogs.reduce((total, log) => total + log.durationSeconds, 0);
  },

  // Data grouping and selection
  getGroupedEntities: (): GroupedEntities => {
    const entities = Object.values(get().entities);

    return {
      today: entities.filter((e) => isToday(e.scheduledDate)),
      upcoming: entities.filter((e) => isUpcoming(e.scheduledDate)),
      habits: entities.filter((e) => e.type === 'habit'),
      all: entities,
    };
  },

  getTodayEntities: () => {
    return get().getGroupedEntities().today;
  },

  getUpcomingEntities: () => {
    return get().getGroupedEntities().upcoming;
  },

  getHabitEntities: () => {
    return get().getGroupedEntities().habits;
  },

  getAllEntities: () => {
    return Object.values(get().entities);
  },

  // Hydration
  hydrate: async (adapter: StorageAdapter) => {
    try {
      const data = await adapter.getItem(STORAGE_KEY);
      if (data) {
        const parsed = JSON.parse(data) as Record<string, Entity>;
        set({ entities: parsed, isHydrated: true });
      } else {
        set({ isHydrated: true });
      }
    } catch (error) {
      console.warn('Failed to hydrate store from storage:', error);
      set({ isHydrated: true }); // Still mark as hydrated to unblock UI
    }
  },

  persist: async (adapter: StorageAdapter) => {
    try {
      const entities = get().entities;
      const data = JSON.stringify(entities);
      await adapter.setItem(STORAGE_KEY, data);
    } catch (error) {
      console.warn('Failed to persist store to storage:', error);
    }
  },

  setHydrated: (hydrated: boolean) => {
    set({ isHydrated: hydrated });
  },
}));

// Auto-persist on state changes (in browser environment)
let persistAdapter: StorageAdapter | null = null;

if (typeof window !== 'undefined') {
  persistAdapter = new LocalStorageAdapter();
}

export const initializeStore = async (adapter?: StorageAdapter) => {
  const storageAdapter = adapter || persistAdapter || new MemoryStorageAdapter();
  await useFocusFlowStore.getState().hydrate(storageAdapter);

  // Subscribe to state changes and persist
  useFocusFlowStore.subscribe(
    (state) => state.entities,
    (entities) => {
      if (storageAdapter) {
        storageAdapter.setItem(STORAGE_KEY, JSON.stringify(entities));
      }
    }
  );
};

export default useFocusFlowStore;
