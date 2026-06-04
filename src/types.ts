export interface User {
  id: string;
  name: string;
  email: string;
  gender: string;
  level: 'Beginner' | 'Focused' | 'Disciplined' | 'Elite';
  levelNumber: number;
  xp: number;
  xpToNextLevel: number;
  futureScore: number;
  currentStreak: number;
  totalTasksCompleted: number;
  badges: string[]; // Unlocked badge IDs
}

export interface HabitAssessment {
  sleepHours: number;       // Hours/day (0-15)
  studyHours: number;       // Hours/day (0-16)
  exerciseDuration: number; // Minutes/day (0-180)
  socialMediaUsage: number; // Minutes/day (0-480)
  simulationPeriod: '1 Month' | '6 Months' | '1 Year' | '5 Years';
}

export interface Recommendation {
  habit: string;
  direction: 'increase' | 'decrease' | 'maintain';
  amount: string;
  why: string;
  impact: string;
}

export interface FutureSimulation {
  score: number;
  level: 'Beginner' | 'Focused' | 'Disciplined' | 'Elite';
  energyScore: number;
  disciplineScore: number;
  mentalBalanceScore: number;
  careerGrowthScore: number;
  recommendations: Recommendation[];
}

export interface Task {
  id: string;
  text: string;
  completed: boolean;
  type: 'sleep' | 'study' | 'exercise' | 'social_media' | 'general';
  xp: number;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string; // Name of Lucide Icon
  unlocked: boolean;
  requirementText: string;
}

export interface ProgressHistory {
  date: string;
  score: number;
  tasksCompleted: number;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'coach';
  text: string;
  timestamp: Date;
}

export interface Meal {
  id: string;
  name: string;
  calories: number;
}

export interface HealthData {
  height: number;
  weight: number;
  bmi: number;
  bmiStatus: 'Underweight' | 'Normal' | 'Overweight' | 'Obese' | '';
  meals: Meal[];
}
