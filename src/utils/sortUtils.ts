// src/utils/sortUtils.ts

import { Task, Priority, SortOption } from '../types';

/**
 * Priority weights for sorting
 */
const priorityWeight = {
  [Priority.HIGH]: 3,
  [Priority.MEDIUM]: 2,
  [Priority.LOW]: 1,
};

/**
 * Smart sort algorithm
 * Considers: deadline urgency (50%), priority (30%), and creation date (20%)
 */
export const smartSort = (tasks: Task[]): Task[] => {
  const now = new Date().getTime();

  return [...tasks].sort((a, b) => {
    // Calculate deadline urgency (higher score = more urgent)
    const aDeadline = new Date(a.deadline).getTime();
    const bDeadline = new Date(b.deadline).getTime();
    const aUrgency = 1 / Math.max((aDeadline - now) / (1000 * 60 * 60), 1);
    const bUrgency = 1 / Math.max((bDeadline - now) / (1000 * 60 * 60), 1);

    // Priority score
    const aPriority = priorityWeight[a.priority];
    const bPriority = priorityWeight[b.priority];

    // Date recency
    const aDate = new Date(a.createdAt).getTime();
    const bDate = new Date(b.createdAt).getTime();
    const aRecency = aDate / now;
    const bRecency = bDate / now;

    // Calculate final scores
    const aScore = aUrgency * 0.5 + aPriority * 0.3 + aRecency * 0.2;
    const bScore = bUrgency * 0.5 + bPriority * 0.3 + bRecency * 0.2;

    return bScore - aScore;
  });
};

/**
 * Sort tasks based on selected option
 */
export const sortTasks = (tasks: Task[], sortBy: SortOption): Task[] => {
  switch (sortBy) {
    case SortOption.DATE_ASC:
      return [...tasks].sort(
        (a, b) => new Date(a.dateTime).getTime() - new Date(b.dateTime).getTime()
      );

    case SortOption.DATE_DESC:
      return [...tasks].sort(
        (a, b) => new Date(b.dateTime).getTime() - new Date(a.dateTime).getTime()
      );

    case SortOption.DEADLINE_ASC:
      return [...tasks].sort(
        (a, b) => new Date(a.deadline).getTime() - new Date(b.deadline).getTime()
      );

    case SortOption.DEADLINE_DESC:
      return [...tasks].sort(
        (a, b) => new Date(b.deadline).getTime() - new Date(a.deadline).getTime()
      );

    case SortOption.PRIORITY:
      return [...tasks].sort(
        (a, b) => priorityWeight[b.priority] - priorityWeight[a.priority]
      );

    case SortOption.SMART:
      return smartSort(tasks);

    default:
      return tasks;
  }
};

/**
 * Filter tasks based on criteria
 */
export const filterTasks = (
  tasks: Task[],
  filter: {
    status?: string;
    priority?: Priority;
    category?: string;
    searchQuery?: string;
  }
): Task[] => {
  return tasks.filter(task => {
    // Status filter
    if (filter.status && task.status !== filter.status) {
      return false;
    }
    
    // Priority filter
    if (filter.priority && task.priority !== filter.priority) {
      return false;
    }
    
    // Category filter
    if (filter.category && task.category !== filter.category) {
      return false;
    }
    
    // Search query filter
    if (filter.searchQuery) {
      const query = filter.searchQuery.toLowerCase();
      const matchesTitle = task.title.toLowerCase().includes(query);
      const matchesDescription = task.description.toLowerCase().includes(query);
      const matchesTags = task.tags?.some(tag => tag.toLowerCase().includes(query));
      
      if (!matchesTitle && !matchesDescription && !matchesTags) {
        return false;
      }
    }
    
    return true;
  });
};