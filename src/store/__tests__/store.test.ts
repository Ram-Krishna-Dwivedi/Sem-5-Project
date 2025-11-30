/**
 * Tests for Focus Flow Store
 * Covers CRUD operations, time logging, persistence, and data grouping
 */

import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { useFocusFlowStore, initializeStore } from '../index.js';
import { MemoryStorageAdapter } from '../../storage/adapter.js';
import {
  Entity,
  EntityType,
  EntityStatus,
  TimeLog,
} from '../../types.js';

describe('FocusFlowStore', () => {
  let storageAdapter: MemoryStorageAdapter;

  beforeEach(() => {
    // Reset store before each test
    useFocusFlowStore.setState({ entities: {}, isHydrated: false });
    storageAdapter = new MemoryStorageAdapter();
  });

  afterEach(() => {
    useFocusFlowStore.setState({ entities: {}, isHydrated: false });
  });

  describe('CRUD Operations', () => {
    it('should add a new entity', () => {
      const store = useFocusFlowStore.getState();
      const newEntity: Omit<Entity, 'createdAt' | 'updatedAt'> = {
        id: '1',
        type: EntityType.TASK,
        status: EntityStatus.PENDING,
        scheduledDate: Date.now(),
        timeLogs: [],
        title: 'Test Task',
      };

      store.addEntity(newEntity);

      const entities = store.getAllEntities();
      expect(entities).toHaveLength(1);
      expect(entities[0].title).toBe('Test Task');
      expect(entities[0].createdAt).toBeDefined();
      expect(entities[0].updatedAt).toBeDefined();
    });

    it('should update an entity', () => {
      const store = useFocusFlowStore.getState();
      const entity: Omit<Entity, 'createdAt' | 'updatedAt'> = {
        id: '1',
        type: EntityType.TASK,
        status: EntityStatus.PENDING,
        scheduledDate: Date.now(),
        timeLogs: [],
        title: 'Original Title',
      };

      store.addEntity(entity);
      store.updateEntity('1', { title: 'Updated Title' });

      const updated = store.getEntity('1');
      expect(updated?.title).toBe('Updated Title');
    });

    it('should delete an entity', () => {
      const store = useFocusFlowStore.getState();
      const entity: Omit<Entity, 'createdAt' | 'updatedAt'> = {
        id: '1',
        type: EntityType.TASK,
        status: EntityStatus.PENDING,
        scheduledDate: Date.now(),
        timeLogs: [],
        title: 'Test Task',
      };

      store.addEntity(entity);
      expect(store.getAllEntities()).toHaveLength(1);

      store.deleteEntity('1');
      expect(store.getAllEntities()).toHaveLength(0);
    });

    it('should get a specific entity', () => {
      const store = useFocusFlowStore.getState();
      const entity: Omit<Entity, 'createdAt' | 'updatedAt'> = {
        id: '1',
        type: EntityType.TASK,
        status: EntityStatus.PENDING,
        scheduledDate: Date.now(),
        timeLogs: [],
        title: 'Test Task',
      };

      store.addEntity(entity);
      const retrieved = store.getEntity('1');

      expect(retrieved).toBeDefined();
      expect(retrieved?.title).toBe('Test Task');
    });
  });

  describe('Status Operations', () => {
    it('should set a valid status transition', () => {
      const store = useFocusFlowStore.getState();
      const entity: Omit<Entity, 'createdAt' | 'updatedAt'> = {
        id: '1',
        type: EntityType.TASK,
        status: EntityStatus.PENDING,
        scheduledDate: Date.now(),
        timeLogs: [],
        title: 'Test Task',
      };

      store.addEntity(entity);
      store.setStatus('1', EntityStatus.IN_PROGRESS);

      const updated = store.getEntity('1');
      expect(updated?.status).toBe(EntityStatus.IN_PROGRESS);
    });

    it('should prevent invalid status transitions', () => {
      const store = useFocusFlowStore.getState();
      const entity: Omit<Entity, 'createdAt' | 'updatedAt'> = {
        id: '1',
        type: EntityType.TASK,
        status: EntityStatus.PENDING,
        scheduledDate: Date.now(),
        timeLogs: [],
        title: 'Test Task',
      };

      store.addEntity(entity);
      // Try invalid transition from PENDING to COMPLETED (must go through IN_PROGRESS)
      store.setStatus('1', EntityStatus.COMPLETED);

      const updated = store.getEntity('1');
      expect(updated?.status).toBe(EntityStatus.PENDING); // Should not change
    });

    it('should toggle status correctly', () => {
      const store = useFocusFlowStore.getState();
      const entity: Omit<Entity, 'createdAt' | 'updatedAt'> = {
        id: '1',
        type: EntityType.TASK,
        status: EntityStatus.PENDING,
        scheduledDate: Date.now(),
        timeLogs: [],
        title: 'Test Task',
      };

      store.addEntity(entity);
      store.toggleStatus('1');

      let updated = store.getEntity('1');
      expect(updated?.status).toBe(EntityStatus.IN_PROGRESS);

      store.toggleStatus('1');
      updated = store.getEntity('1');
      expect(updated?.status).toBe(EntityStatus.COMPLETED);

      store.toggleStatus('1');
      updated = store.getEntity('1');
      expect(updated?.status).toBe(EntityStatus.PENDING);
    });
  });

  describe('Time Logging', () => {
    it('should add a time log to an entity', () => {
      const store = useFocusFlowStore.getState();
      const entity: Omit<Entity, 'createdAt' | 'updatedAt'> = {
        id: '1',
        type: EntityType.TASK,
        status: EntityStatus.IN_PROGRESS,
        scheduledDate: Date.now(),
        timeLogs: [],
        title: 'Test Task',
      };

      store.addEntity(entity);

      const timeLog: TimeLog = {
        date: Date.now(),
        durationSeconds: 1800, // 30 minutes
      };
      store.addTimeLog('1', timeLog);

      const updated = store.getEntity('1');
      expect(updated?.timeLogs).toHaveLength(1);
      expect(updated?.timeLogs[0].durationSeconds).toBe(1800);
    });

    it('should remove a time log from an entity', () => {
      const store = useFocusFlowStore.getState();
      const entity: Omit<Entity, 'createdAt' | 'updatedAt'> = {
        id: '1',
        type: EntityType.TASK,
        status: EntityStatus.IN_PROGRESS,
        scheduledDate: Date.now(),
        timeLogs: [],
        title: 'Test Task',
      };

      store.addEntity(entity);

      const timeLog1: TimeLog = {
        date: Date.now(),
        durationSeconds: 1800,
      };
      const timeLog2: TimeLog = {
        date: Date.now(),
        durationSeconds: 900,
      };

      store.addTimeLog('1', timeLog1);
      store.addTimeLog('1', timeLog2);

      expect(store.getEntity('1')?.timeLogs).toHaveLength(2);

      store.removeTimeLog('1', 0);
      expect(store.getEntity('1')?.timeLogs).toHaveLength(1);
      expect(store.getEntity('1')?.timeLogs[0].durationSeconds).toBe(900);
    });

    it('should calculate total time logged', () => {
      const store = useFocusFlowStore.getState();
      const entity: Omit<Entity, 'createdAt' | 'updatedAt'> = {
        id: '1',
        type: EntityType.TASK,
        status: EntityStatus.IN_PROGRESS,
        scheduledDate: Date.now(),
        timeLogs: [],
        title: 'Test Task',
      };

      store.addEntity(entity);

      store.addTimeLog('1', { date: Date.now(), durationSeconds: 1800 });
      store.addTimeLog('1', { date: Date.now(), durationSeconds: 900 });
      store.addTimeLog('1', { date: Date.now(), durationSeconds: 600 });

      const total = store.getTotalTimeLogged('1');
      expect(total).toBe(3300); // 1800 + 900 + 600
    });

    it('should handle multiple time logs aggregation', () => {
      const store = useFocusFlowStore.getState();
      const entity: Omit<Entity, 'createdAt' | 'updatedAt'> = {
        id: '1',
        type: EntityType.TASK,
        status: EntityStatus.IN_PROGRESS,
        scheduledDate: Date.now(),
        timeLogs: [],
        title: 'Complex Task',
      };

      store.addEntity(entity);

      // Simulate multiple work sessions
      for (let i = 0; i < 5; i++) {
        store.addTimeLog('1', {
          date: Date.now() - i * 3600000, // Each hour apart
          durationSeconds: 1800, // 30 minutes each
        });
      }

      const total = store.getTotalTimeLogged('1');
      expect(total).toBe(9000); // 5 * 1800 = 9000 seconds
    });
  });

  describe('Data Grouping and Selection', () => {
    beforeEach(() => {
      const store = useFocusFlowStore.getState();
      const now = Date.now();
      const today = new Date(now);
      const tomorrow = new Date(now + 86400000); // 24 hours
      const nextWeek = new Date(now + 604800000); // 7 days

      // Add today's task
      store.addEntity({
        id: 'task-today',
        type: EntityType.TASK,
        status: EntityStatus.PENDING,
        scheduledDate: today.getTime(),
        timeLogs: [],
        title: 'Today Task',
      });

      // Add tomorrow's task
      store.addEntity({
        id: 'task-tomorrow',
        type: EntityType.TASK,
        status: EntityStatus.PENDING,
        scheduledDate: tomorrow.getTime(),
        timeLogs: [],
        title: 'Tomorrow Task',
      });

      // Add habit
      store.addEntity({
        id: 'habit-daily',
        type: EntityType.HABIT,
        status: EntityStatus.PENDING,
        scheduledDate: today.getTime(),
        timeLogs: [],
        title: 'Daily Habit',
      });

      // Add project for next week
      store.addEntity({
        id: 'project-future',
        type: EntityType.PROJECT,
        status: EntityStatus.PENDING,
        scheduledDate: nextWeek.getTime(),
        timeLogs: [],
        title: 'Future Project',
      });
    });

    it('should get today entities', () => {
      const store = useFocusFlowStore.getState();
      const today = store.getTodayEntities();

      expect(today.length).toBeGreaterThanOrEqual(2); // At least task-today and habit-daily
      const ids = today.map((e) => e.id);
      expect(ids).toContain('task-today');
      expect(ids).toContain('habit-daily');
      expect(ids).not.toContain('task-tomorrow');
    });

    it('should get upcoming entities', () => {
      const store = useFocusFlowStore.getState();
      const upcoming = store.getUpcomingEntities();

      // Should include tomorrow's task and next week's project, but not today's
      const ids = upcoming.map((e) => e.id);
      expect(ids).toContain('task-tomorrow');
      expect(ids).toContain('project-future');
      expect(ids).not.toContain('task-today');
    });

    it('should get habit entities', () => {
      const store = useFocusFlowStore.getState();
      const habits = store.getHabitEntities();

      expect(habits.length).toBeGreaterThanOrEqual(1);
      expect(habits[0].id).toBe('habit-daily');
      expect(habits[0].type).toBe(EntityType.HABIT);
    });

    it('should get grouped entities', () => {
      const store = useFocusFlowStore.getState();
      const grouped = store.getGroupedEntities();

      expect(grouped.today.length).toBeGreaterThanOrEqual(2);
      expect(grouped.upcoming.length).toBeGreaterThanOrEqual(2);
      expect(grouped.habits.length).toBeGreaterThanOrEqual(1);
      expect(grouped.all.length).toBeGreaterThanOrEqual(4);
    });
  });

  describe('Persistence and Hydration', () => {
    it('should persist state to storage', async () => {
      const store = useFocusFlowStore.getState();
      const entity: Omit<Entity, 'createdAt' | 'updatedAt'> = {
        id: '1',
        type: EntityType.TASK,
        status: EntityStatus.PENDING,
        scheduledDate: Date.now(),
        timeLogs: [],
        title: 'Persistent Task',
      };

      store.addEntity(entity);
      await store.persist(storageAdapter);

      const persisted = await storageAdapter.getItem('entities');
      expect(persisted).toBeDefined();

      const parsed = JSON.parse(persisted!);
      expect(parsed['1']).toBeDefined();
      expect(parsed['1'].title).toBe('Persistent Task');
    });

    it('should hydrate state from storage', async () => {
      const entity: Omit<Entity, 'createdAt' | 'updatedAt'> = {
        id: '1',
        type: EntityType.TASK,
        status: EntityStatus.PENDING,
        scheduledDate: Date.now(),
        timeLogs: [],
        title: 'Hydrated Task',
      };

      // Store data manually
      const data = {
        '1': {
          ...entity,
          createdAt: Date.now(),
          updatedAt: Date.now(),
        },
      };
      await storageAdapter.setItem('entities', JSON.stringify(data));

      // Reset store
      useFocusFlowStore.setState({ entities: {}, isHydrated: false });

      // Hydrate
      const store = useFocusFlowStore.getState();
      await store.hydrate(storageAdapter);

      // Get fresh state after hydration
      const freshStore = useFocusFlowStore.getState();
      expect(freshStore.isHydrated).toBe(true);

      const retrieved = freshStore.getEntity('1');
      expect(retrieved).toBeDefined();
      expect(retrieved?.title).toBe('Hydrated Task');
    });

    it('should handle hydration gracefully when storage is empty', async () => {
      const store = useFocusFlowStore.getState();
      await store.hydrate(storageAdapter);

      // Get fresh state after hydration
      const freshStore = useFocusFlowStore.getState();
      expect(freshStore.isHydrated).toBe(true);
      expect(freshStore.getAllEntities()).toHaveLength(0);
    });

    it('should recover from hydration errors', async () => {
      // Store invalid JSON
      await storageAdapter.setItem('entities', 'invalid json');

      const store = useFocusFlowStore.getState();
      // Should not throw, but handle gracefully
      await store.hydrate(storageAdapter);

      // Get fresh state after hydration
      const freshStore = useFocusFlowStore.getState();
      expect(freshStore.isHydrated).toBe(true);
    });

    it('should persist data across multiple operations', async () => {
      const store = useFocusFlowStore.getState();

      // Add multiple entities
      for (let i = 0; i < 3; i++) {
        store.addEntity({
          id: `task-${i}`,
          type: EntityType.TASK,
          status: EntityStatus.PENDING,
          scheduledDate: Date.now(),
          timeLogs: [],
          title: `Task ${i}`,
        });
      }

      // Persist
      await store.persist(storageAdapter);

      // Reset and hydrate
      useFocusFlowStore.setState({ entities: {}, isHydrated: false });
      await useFocusFlowStore.getState().hydrate(storageAdapter);

      expect(useFocusFlowStore.getState().getAllEntities()).toHaveLength(3);
    });
  });

  describe('Store initialization', () => {
    it('should initialize store with custom adapter', async () => {
      useFocusFlowStore.setState({ entities: {}, isHydrated: false });

      const customAdapter = new MemoryStorageAdapter();
      const store = useFocusFlowStore.getState();

      // Pre-populate adapter
      const entity: Omit<Entity, 'createdAt' | 'updatedAt'> = {
        id: '1',
        type: EntityType.TASK,
        status: EntityStatus.PENDING,
        scheduledDate: Date.now(),
        timeLogs: [],
        title: 'Custom Init Task',
      };

      const data = {
        '1': {
          ...entity,
          createdAt: Date.now(),
          updatedAt: Date.now(),
        },
      };
      await customAdapter.setItem('entities', JSON.stringify(data));

      // Initialize with custom adapter
      await initializeStore(customAdapter);

      const retrieved = store.getEntity('1');
      expect(retrieved).toBeDefined();
      expect(retrieved?.title).toBe('Custom Init Task');
    });
  });
});
