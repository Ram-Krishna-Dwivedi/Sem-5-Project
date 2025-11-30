/**
 * React hooks for accessing and manipulating store data
 */

import { useMemo } from 'react';
import useFocusFlowStore from './store/index.js';
import type { Entity, GroupedEntities, EntityType, EntityStatus } from './types.js';

/**
 * Hook to get all entities
 */
export const useEntities = () => {
  return useMemo(() => useFocusFlowStore.getState().getAllEntities(), []);
};

/**
 * Hook to get a specific entity
 */
export const useEntity = (id: string) => {
  return useMemo(() => useFocusFlowStore.getState().getEntity(id), [id]);
};

/**
 * Hook to get grouped entities (today, upcoming, habits, all)
 */
export const useGroupedEntities = (): GroupedEntities => {
  return useMemo(() => useFocusFlowStore.getState().getGroupedEntities(), []);
};

/**
 * Hook to get today's entities
 */
export const useTodayEntities = (): Entity[] => {
  return useMemo(() => useFocusFlowStore.getState().getTodayEntities(), []);
};

/**
 * Hook to get upcoming entities
 */
export const useUpcomingEntities = (): Entity[] => {
  return useMemo(() => useFocusFlowStore.getState().getUpcomingEntities(), []);
};

/**
 * Hook to get habit entities
 */
export const useHabitEntities = (): Entity[] => {
  return useMemo(() => useFocusFlowStore.getState().getHabitEntities(), []);
};

/**
 * Hook for CRUD operations
 */
export const useCRUDOperations = () => {
  return useMemo(
    () => ({
      addEntity: useFocusFlowStore.getState().addEntity,
      updateEntity: useFocusFlowStore.getState().updateEntity,
      deleteEntity: useFocusFlowStore.getState().deleteEntity,
      getEntity: useFocusFlowStore.getState().getEntity,
    }),
    []
  );
};

/**
 * Hook for status operations
 */
export const useStatusOperations = () => {
  return useMemo(
    () => ({
      setStatus: useFocusFlowStore.getState().setStatus,
      toggleStatus: useFocusFlowStore.getState().toggleStatus,
    }),
    []
  );
};

/**
 * Hook for time logging operations
 */
export const useTimeLogging = () => {
  return useMemo(
    () => ({
      addTimeLog: useFocusFlowStore.getState().addTimeLog,
      removeTimeLog: useFocusFlowStore.getState().removeTimeLog,
      getTotalTimeLogged: useFocusFlowStore.getState().getTotalTimeLogged,
    }),
    []
  );
};

/**
 * Hook to get store hydration status
 */
export const useStoreHydration = () => {
  return useMemo(() => useFocusFlowStore.getState().isHydrated, []);
};

/**
 * Convenience hook combining all operations
 */
export const useFocusFlowOperations = () => {
  return useMemo(
    () => ({
      crud: useCRUDOperations(),
      status: useStatusOperations(),
      timeLogging: useTimeLogging(),
    }),
    []
  );
};
