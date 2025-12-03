// src/types/index.ts

/**
 * Priority levels for tasks
 */
export enum Priority {
  LOW = 'low',
  MEDIUM = 'medium',
  HIGH = 'high',
}

/**
 * Task status
 */
export enum TaskStatus {
  PENDING = 'pending',
  COMPLETED = 'completed',
}

/**
 * Task interface
 */
export interface Task {
  id: string;
  userId: string;
  title: string;
  description: string;
  dateTime: string; // ISO date string
  deadline: string; // ISO date string
  priority: Priority;
  status: TaskStatus;
  createdAt: string;
  updatedAt: string;
  category?: string;
  tags?: string[];
}

/**
 * User interface
 */
export interface User {
  uid: string;
  email: string;
  displayName?: string;
}

/**
 * Auth state interface
 */
export interface AuthState {
  user: User | null;
  isLoading: boolean;
  error: string | null;
}

/**
 * Task state interface
 */
export interface TaskState {
  tasks: Task[];
  isLoading: boolean;
  error: string | null;
  filter: {
    status?: TaskStatus;
    priority?: Priority;
    category?: string;
    searchQuery?: string;
  };
  sortBy: SortOption;
}

/**
 * Sort options
 */
export enum SortOption {
  DATE_ASC = 'dateAsc',
  DATE_DESC = 'dateDesc',
  DEADLINE_ASC = 'deadlineAsc',
  DEADLINE_DESC = 'deadlineDesc',
  PRIORITY = 'priority',
  SMART = 'smart',
}

/**
 * Task form data
 */
export interface TaskFormData {
  title: string;
  description: string;
  dateTime: Date;
  deadline: Date;
  priority: Priority;
  category?: string;
  tags?: string[];
}