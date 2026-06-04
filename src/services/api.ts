/**
 * NextYou Backend Integration Client API Service
 * 
 * This service manages all endpoint communication between the React frontend
 * and the NextYou backend database. Currently runs in mock mode using client-side
 * logic, but can be switched to real API calls by setting USE_MOCK_API = false
 * and configuring the BASE_URL.
 */

import type { User, HabitAssessment, FutureSimulation, Task, ChatMessage } from '../types';
import { calculateSimulation } from '../utils/simulationEngine';

const USE_MOCK_API = true;
const BASE_URL = 'https://api.nextyou.com/v1'; // Target production/development URL

// API helper utility to perform network requests
async function request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
  const url = `${BASE_URL}${endpoint}`;
  const headers = {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${localStorage.getItem('ny_token') || ''}`,
    ...options.headers,
  };

  const response = await fetch(url, { ...options, headers });
  
  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || `API Error: ${response.status} ${response.statusText}`);
  }

  return response.json() as Promise<T>;
}

export const ApiService = {
  /**
   * User authentication endpoints
   */
  async login(email: string): Promise<{ user: User; token: string }> {
    if (USE_MOCK_API) {
      // Mock Login behavior
      return new Promise((resolve, reject) => {
        setTimeout(() => {
          if (!email.includes('@')) {
            reject(new Error('Invalid email format'));
          } else {
            const mockUser: User = {
              id: 'mock-user-id-123',
              name: email.split('@')[0],
              email,
              gender: 'Male',
              level: 'Focused',
              levelNumber: 2,
              xp: 45,
              xpToNextLevel: 120,
              futureScore: 68,
              currentStreak: 4,
              totalTasksCompleted: 14,
              badges: ['first_sim'],
            };
            resolve({ user: mockUser, token: 'mock-jwt-token-string' });
          }
        }, 600);
      });
    }

    // Production Endpoint Swap-in:
    return request<{ user: User; token: string }>('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email })
    });
  },

  async register(name: string, email: string, gender: string): Promise<{ user: User; token: string }> {
    if (USE_MOCK_API) {
      return new Promise((resolve) => {
        setTimeout(() => {
          const mockUser: User = {
            id: 'mock-user-id-456',
            name,
            email,
            gender,
            level: 'Beginner',
            levelNumber: 1,
            xp: 0,
            xpToNextLevel: 100,
            futureScore: 0,
            currentStreak: 0,
            totalTasksCompleted: 0,
            badges: [],
          };
          resolve({ user: mockUser, token: 'mock-jwt-token-string-new' });
        }, 600);
      });
    }

    // Production Endpoint Swap-in:
    return request<{ user: User; token: string }>('/auth/register', {
      method: 'POST',
      body: JSON.stringify({ name, email, gender })
    });
  },

  /**
   * Habit assessment and future simulation calculations
   */
  async saveAssessment(userId: string, assessment: HabitAssessment): Promise<FutureSimulation> {
    if (USE_MOCK_API) {
      return new Promise((resolve) => {
        setTimeout(() => {
          const sim = calculateSimulation(assessment);
          resolve(sim);
        }, 500);
      });
    }

    // Production Endpoint Swap-in:
    return request<FutureSimulation>(`/users/${userId}/assessment`, {
      method: 'POST',
      body: JSON.stringify(assessment)
    });
  },

  /**
   * Action items checklists
   */
  async getTasks(userId: string): Promise<Task[]> {
    if (USE_MOCK_API) {
      return Promise.resolve([]); // Fallback to context generators
    }

    // Production Endpoint Swap-in:
    return request<Task[]>(`/users/${userId}/tasks`);
  },

  async updateTaskStatus(userId: string, taskId: string, completed: boolean): Promise<Task> {
    if (USE_MOCK_API) {
      return Promise.resolve({ id: taskId, text: '', completed, type: 'general', xp: 10 });
    }

    // Production Endpoint Swap-in:
    return request<Task>(`/users/${userId}/tasks/${taskId}`, {
      method: 'PATCH',
      body: JSON.stringify({ completed })
    });
  },

  /**
   * AI Coach messaging exchange
   */
  async sendCoachMessage(userId: string, text: string, habitContext: HabitAssessment | null): Promise<ChatMessage> {
    if (USE_MOCK_API) {
      // Handled in client context timers
      return new Promise((resolve) => {
        setTimeout(() => {
          resolve({
            id: Math.random().toString(),
            sender: 'coach',
            text: 'Acknowledged. This is a local API simulation message.',
            timestamp: new Date()
          });
        }, 800);
      });
    }

    // Production Endpoint Swap-in (connect to backend LLM handler):
    return request<ChatMessage>(`/users/${userId}/coach/chat`, {
      method: 'POST',
      body: JSON.stringify({ text, habitContext })
    });
  },

  /**
   * Achievements and profile data history
   */
  async getHistory(userId: string): Promise<{ date: string; score: number; tasksCompleted: number }[]> {
    if (USE_MOCK_API) {
      return Promise.resolve([]);
    }

    // Production Endpoint Swap-in:
    return request<{ date: string; score: number; tasksCompleted: number }[]>(`/users/${userId}/history`);
  }
};
