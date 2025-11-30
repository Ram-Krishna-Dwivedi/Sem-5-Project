/**
 * Core types for the Focus Flow data store
 */

export enum EntityType {
  TASK = 'task',
  HABIT = 'habit',
  PROJECT = 'project',
}

export enum EntityStatus {
  PENDING = 'pending',
  IN_PROGRESS = 'in_progress',
  COMPLETED = 'completed',
  ARCHIVED = 'archived',
}

export interface TimeLog {
  date: number; // ISO timestamp
  durationSeconds: number;
}

export interface Entity {
  id: string;
  type: EntityType;
  status: EntityStatus;
  scheduledDate: number; // ISO timestamp
  timeLogs: TimeLog[];
  title: string;
  description?: string;
  createdAt: number;
  updatedAt: number;
}

export interface StoreState {
  entities: Record<string, Entity>;
  isHydrated: boolean;
}

export interface GroupedEntities {
  today: Entity[];
  upcoming: Entity[];
  habits: Entity[];
  all: Entity[];
}

// Helper constants
export const ENTITY_TYPE_LABELS: Record<EntityType, string> = {
  [EntityType.TASK]: 'Task',
  [EntityType.HABIT]: 'Habit',
  [EntityType.PROJECT]: 'Project',
};

export const ENTITY_STATUS_LABELS: Record<EntityStatus, string> = {
  [EntityStatus.PENDING]: 'Pending',
  [EntityStatus.IN_PROGRESS]: 'In Progress',
  [EntityStatus.COMPLETED]: 'Completed',
  [EntityStatus.ARCHIVED]: 'Archived',
};

export const VALID_STATUS_TRANSITIONS: Record<EntityStatus, EntityStatus[]> = {
  [EntityStatus.PENDING]: [EntityStatus.IN_PROGRESS, EntityStatus.ARCHIVED],
  [EntityStatus.IN_PROGRESS]: [EntityStatus.COMPLETED, EntityStatus.PENDING, EntityStatus.ARCHIVED],
  [EntityStatus.COMPLETED]: [EntityStatus.IN_PROGRESS, EntityStatus.PENDING, EntityStatus.ARCHIVED],
  [EntityStatus.ARCHIVED]: [EntityStatus.PENDING, EntityStatus.IN_PROGRESS],
};

export function isValidStatusTransition(from: EntityStatus, to: EntityStatus): boolean {
  return VALID_STATUS_TRANSITIONS[from].includes(to);
}
