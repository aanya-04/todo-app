// src/utils/dateUtils.ts

import { format, formatDistanceToNow, isToday, isTomorrow, isPast, differenceInHours } from 'date-fns';

/**
 * Format date to readable string
 */
export const formatDate = (dateString: string): string => {
  const date = new Date(dateString);
  
  if (isToday(date)) {
    return `Today at ${format(date, 'h:mm a')}`;
  }
  
  if (isTomorrow(date)) {
    return `Tomorrow at ${format(date, 'h:mm a')}`;
  }
  
  return format(date, 'MMM d, yyyy h:mm a');
};

/**
 * Format deadline with urgency indicator
 */
export const formatDeadline = (deadline: string): string => {
  const date = new Date(deadline);
  
  if (isPast(date)) {
    return `Overdue (${formatDistanceToNow(date, { addSuffix: true })})`;
  }
  
  if (isToday(date)) {
    return `Today at ${format(date, 'h:mm a')}`;
  }
  
  if (isTomorrow(date)) {
    return `Tomorrow at ${format(date, 'h:mm a')}`;
  }
  
  return format(date, 'MMM d, yyyy h:mm a');
};

/**
 * Check if deadline is approaching (within 24 hours)
 */
export const isDeadlineApproaching = (deadline: string): boolean => {
  const deadlineDate = new Date(deadline);
  const hoursUntil = differenceInHours(deadlineDate, new Date());
  return hoursUntil > 0 && hoursUntil <= 24;
};

/**
 * Check if deadline is overdue
 */
export const isOverdue = (deadline: string): boolean => {
  return isPast(new Date(deadline));
};

/**
 * Get relative time string
 */
export const getRelativeTime = (dateString: string): string => {
  return formatDistanceToNow(new Date(dateString), { addSuffix: true });
};

/**
 * Get urgency level for UI styling
 */
export const getUrgencyLevel = (deadline: string): 'overdue' | 'urgent' | 'soon' | 'normal' => {
  const deadlineDate = new Date(deadline);
  
  if (isPast(deadlineDate)) {
    return 'overdue';
  }
  
  const hoursUntil = differenceInHours(deadlineDate, new Date());
  
  if (hoursUntil <= 6) {
    return 'urgent';
  }
  
  if (hoursUntil <= 24) {
    return 'soon';
  }
  
  return 'normal';
};