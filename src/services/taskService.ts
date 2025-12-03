// src/services/taskService.ts

import {
  collection,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  query,
  where,
  getDocs,
  Timestamp,
  onSnapshot,
} from 'firebase/firestore';
import { db } from './firebase';
import { Task } from '../types';

const TASKS_COLLECTION = 'tasks';

/**
 * Fetch all tasks for a user
 */
export const fetchUserTasks = async (userId: string): Promise<Task[]> => {
  try {
    const q = query(
      collection(db, TASKS_COLLECTION),
      where('userId', '==', userId)
    );
    const querySnapshot = await getDocs(q);
    
    const tasks: Task[] = [];
    querySnapshot.forEach((doc) => {
      tasks.push({ id: doc.id, ...doc.data() } as Task);
    });
    
    return tasks;
  } catch (error: any) {
    throw new Error(error.message || 'Failed to fetch tasks');
  }
};

/**
 * Add a new task
 */
export const addNewTask = async (
  taskData: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>
): Promise<Task> => {
  try {
    const now = new Date().toISOString();
    const docRef = await addDoc(collection(db, TASKS_COLLECTION), {
      ...taskData,
      createdAt: now,
      updatedAt: now,
    });
    
    return {
      id: docRef.id,
      ...taskData,
      createdAt: now,
      updatedAt: now,
    };
  } catch (error: any) {
    throw new Error(error.message || 'Failed to add task');
  }
};

/**
 * Update an existing task
 */
export const updateExistingTask = async (task: Task): Promise<void> => {
  try {
    const taskRef = doc(db, TASKS_COLLECTION, task.id);
    await updateDoc(taskRef, {
      ...task,
      updatedAt: new Date().toISOString(),
    });
  } catch (error: any) {
    throw new Error(error.message || 'Failed to update task');
  }
};

/**
 * Delete a task
 */
export const deleteExistingTask = async (taskId: string): Promise<void> => {
  try {
    const taskRef = doc(db, TASKS_COLLECTION, taskId);
    await deleteDoc(taskRef);
  } catch (error: any) {
    throw new Error(error.message || 'Failed to delete task');
  }
};

/**
 * Subscribe to real-time task updates
 */
export const subscribeToTasks = (
  userId: string,
  callback: (tasks: Task[]) => void
): (() => void) => {
  const q = query(
    collection(db, TASKS_COLLECTION),
    where('userId', '==', userId)
  );
  
  return onSnapshot(q, (querySnapshot) => {
    const tasks: Task[] = [];
    querySnapshot.forEach((doc) => {
      tasks.push({ id: doc.id, ...doc.data() } as Task);
    });
    callback(tasks);
  });
};