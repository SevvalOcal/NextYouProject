import React, { createContext, useContext, useState, useEffect } from 'react';
import type { User, HabitAssessment, FutureSimulation, Task, Achievement, ProgressHistory, ChatMessage, HealthData, Meal } from '../types';
import { calculateSimulation } from '../utils/simulationEngine';
import { isFirebaseConfigured } from '../config/firebase';
import { FirebaseService } from '../services/firebaseService';

interface AppContextType {
  user: User | null;
  assessment: HabitAssessment | null;
  simulation: FutureSimulation | null;
  tasks: Task[];
  achievements: Achievement[];
  history: ProgressHistory[];
  chatHistory: ChatMessage[];
  showMotivation: boolean;
  theme: 'dark' | 'light';
  healthData: HealthData | null;
  login: (email: string) => Promise<boolean>;
  register: (name: string, email: string, gender: string) => Promise<boolean>;
  logout: () => void;
  saveAssessment: (assessment: HabitAssessment) => void;
  toggleTask: (id: string) => void;
  sendMessageToCoach: (text: string) => void;
  closeMotivationPopup: () => void;
  updateUserProfile: (name: string, email: string, gender: string) => void;
  setTheme: (theme: 'dark' | 'light') => void;
  resetAllData: () => void;
  saveHealthData: (height: number, weight: number, meals: Meal[]) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const initialAchievements: Achievement[] = [
  { id: 'first_sim', title: 'Future Seer', description: 'Run your first future simulation assessment.', icon: 'Eye', unlocked: false, requirementText: 'Complete Assessment' },
  { id: 'elite_score', title: 'Apex Self', description: 'Achieve an Elite development level (Score 85+).', icon: 'Award', unlocked: false, requirementText: 'Get Future Score >= 85' },
  { id: 'complete_daily', title: 'Perfect Flow', description: 'Complete all generated daily tasks.', icon: 'CheckSquare', unlocked: false, requirementText: 'Finish all 4 daily tasks' },
  { id: 'streak_3', title: 'Habit Builder', description: 'Reach a 3-day daily completion streak.', icon: 'Zap', unlocked: false, requirementText: '3-Day Streak' },
  { id: 'study_warrior', title: 'Deep Work Master', description: 'Log 6+ hours of study/work hours.', icon: 'BookOpen', unlocked: false, requirementText: 'Work/Study >= 6 hrs' },
  { id: 'active_soul', title: 'Movement Lover', description: 'Log 45+ minutes of daily physical exercise.', icon: 'Activity', unlocked: false, requirementText: 'Exercise >= 45 mins' },
];

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [assessment, setAssessment] = useState<HabitAssessment | null>(null);
  const [simulation, setSimulation] = useState<FutureSimulation | null>(null);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [achievements, setAchievements] = useState<Achievement[]>(initialAchievements);
  const [history, setHistory] = useState<ProgressHistory[]>([]);
  const [chatHistory, setChatHistory] = useState<ChatMessage[]>([]);
  const [showMotivation, setShowMotivation] = useState<boolean>(false);
  const [theme, setAppTheme] = useState<'dark' | 'light'>('dark');
  const [healthData, setHealthData] = useState<HealthData | null>(null);

  // 1. Initial configuration loading on startup
  useEffect(() => {
    const initLoad = async () => {
      if (isFirebaseConfigured) {
        const storedUid = await FirebaseService.getUserProfile('ny_uid'); // Simple key check
        if (storedUid) {
          const profile = await FirebaseService.getUserProfile(storedUid.id);
          if (profile) {
            setUser(profile);
            const userAss = await FirebaseService.getAssessment(storedUid.id);
            if (userAss) {
              setAssessment(userAss);
              setSimulation(calculateSimulation(userAss));
            }
            const userTasks = await FirebaseService.getTasks(storedUid.id);
            setTasks(userTasks);
            const userHistory = await FirebaseService.getHistory(storedUid.id);
            setHistory(userHistory);
            
            const userHealth = await FirebaseService.getHealthData(storedUid.id);
            if (userHealth) setHealthData(userHealth);

            const updatedAchievements = initialAchievements.map(ach => ({
              ...ach,
              unlocked: profile.badges.includes(ach.id)
            }));
            setAchievements(updatedAchievements);
          }
        }
      }
    };
    initLoad();
  }, []);

  const setTheme = (t: 'dark' | 'light') => {
    setAppTheme(t);
  };

  // 2. Authentication Login Interface
  const login = async (email: string): Promise<boolean> => {
    if (!email.includes('@')) return false;

    if (isFirebaseConfigured) {
      try {
        const uid = await FirebaseService.login(email);
        let loggedUser = await FirebaseService.getUserProfile(uid);

        if (!loggedUser) {
          loggedUser = {
            id: uid,
            name: email.split('@')[0],
            email,
            gender: 'Not specified',
            level: 'Beginner',
            levelNumber: 1,
            xp: 0,
            xpToNextLevel: 100,
            futureScore: 0,
            currentStreak: 2,
            totalTasksCompleted: 4,
            badges: [],
          };
          await FirebaseService.saveUserProfile(uid, loggedUser);
        }

        setUser(loggedUser);

        const userAss = await FirebaseService.getAssessment(uid);
        if (userAss) {
          setAssessment(userAss);
          setSimulation(calculateSimulation(userAss));
        }
        const userTasks = await FirebaseService.getTasks(uid);
        setTasks(userTasks);
        const userHistory = await FirebaseService.getHistory(uid);
        setHistory(userHistory.length > 0 ? userHistory : [
          { date: 'Mon', score: 45, tasksCompleted: 1 },
          { date: 'Tue', score: 48, tasksCompleted: 2 },
          { date: 'Wed', score: 52, tasksCompleted: 2 },
          { date: 'Thu', score: 50, tasksCompleted: 3 },
          { date: 'Fri', score: 55, tasksCompleted: 2 },
          { date: 'Sat', score: 58, tasksCompleted: 3 },
          { date: 'Sun', score: 62, tasksCompleted: 4 },
        ]);
        
        const userHealth = await FirebaseService.getHealthData(uid);
        if (userHealth) setHealthData(userHealth);

        setShowMotivation(true);
        setChatHistory([
          {
            id: 'welcome',
            sender: 'coach',
            text: `Hello ${loggedUser.name}! I am your mobile personal growth coach. Pushed via Firebase. Let's start tracking!`,
            timestamp: new Date()
          }
        ]);
        return true;
      } catch (err) {
        console.error('[Firebase Mobile Login Error]:', err);
        return false;
      }
    }
    return false;
  };

  const register = async (name: string, email: string, gender: string): Promise<boolean> => {
    if (!name || !email || !email.includes('@')) return false;

    if (isFirebaseConfigured) {
      try {
        const uid = await FirebaseService.register(name, email);
        const newUser: User = {
          id: uid,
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

        await FirebaseService.saveUserProfile(uid, newUser);
        setUser(newUser);

        setTasks([]);
        setHealthData(null);
        const initialHistory = [
          { date: 'Mon', score: 35, tasksCompleted: 0 },
          { date: 'Tue', score: 35, tasksCompleted: 0 },
          { date: 'Wed', score: 35, tasksCompleted: 0 },
          { date: 'Thu', score: 35, tasksCompleted: 0 },
          { date: 'Fri', score: 35, tasksCompleted: 0 },
          { date: 'Sat', score: 35, tasksCompleted: 0 },
          { date: 'Sun', score: 35, tasksCompleted: 0 },
        ];
        setHistory(initialHistory);
        await FirebaseService.saveHistory(uid, initialHistory);

        const freshAchievements = initialAchievements.map(a => ({ ...a, unlocked: false }));
        setAchievements(freshAchievements);

        setShowMotivation(true);
        setChatHistory([
          {
            id: 'welcome',
            sender: 'coach',
            text: `Hello ${name}! Welcome to your NextYou Mobile app. Let's calibrate your habits!`,
            timestamp: new Date()
          }
        ]);
        return true;
      } catch (err) {
        console.error('[Firebase Mobile Register Error]:', err);
        return false;
      }
    }
    return false;
  };

  const logout = () => {
    if (isFirebaseConfigured) {
      FirebaseService.logout();
    }
    setUser(null);
    setAssessment(null);
    setSimulation(null);
    setTasks([]);
    setHealthData(null);
    setChatHistory([]);
  };

  // 3. Habit Assessment Syncing
  const saveAssessment = (newAssessment: HabitAssessment) => {
    if (!user) return;

    const newSim = calculateSimulation(newAssessment);
    setAssessment(newAssessment);
    setSimulation(newSim);

    const newTasks: Task[] = [];
    if (newAssessment.sleepHours < 7) {
      newTasks.push({ id: 'task_sleep_more', text: `Sleep before midnight to achieve ${7 - newAssessment.sleepHours} hrs more sleep`, completed: false, type: 'sleep', xp: 25 });
    } else {
      newTasks.push({ id: 'task_sleep_maintain', text: 'Maintain your optimal 7-8 hour sleep schedule today', completed: false, type: 'sleep', xp: 15 });
    }

    if (newAssessment.studyHours < 5) {
      newTasks.push({ id: 'task_study_more', text: `Complete a 45-minute focused study block`, completed: false, type: 'study', xp: 25 });
    } else {
      newTasks.push({ id: 'task_study_maintain', text: 'Log 2 hours of distraction-free deep-work', completed: false, type: 'study', xp: 20 });
    }

    if (newAssessment.exerciseDuration < 30) {
      newTasks.push({ id: 'task_exercise_more', text: `Complete a ${30 - newAssessment.exerciseDuration} min moderate workout`, completed: false, type: 'exercise', xp: 25 });
    } else {
      newTasks.push({ id: 'task_exercise_maintain', text: 'Sustain your physical routine with a walk', completed: false, type: 'exercise', xp: 15 });
    }

    if (newAssessment.socialMediaUsage > 60) {
      newTasks.push({ id: 'task_social_less', text: `Limit social media browsing to under 60 minutes today`, completed: false, type: 'social_media', xp: 30 });
    } else {
      newTasks.push({ id: 'task_social_maintain', text: 'Stay off entertainment screen time before sleeping', completed: false, type: 'social_media', xp: 15 });
    }

    setTasks(newTasks);

    const updatedAchievements = achievements.map(ach => {
      if (ach.id === 'first_sim' && !ach.unlocked) {
        return { ...ach, unlocked: true };
      }
      if (ach.id === 'elite_score' && newSim.score >= 85 && !ach.unlocked) {
        return { ...ach, unlocked: true };
      }
      return ach;
    });
    setAchievements(updatedAchievements);

    let updatedHistory = [...history];
    if (updatedHistory.length > 0) {
      updatedHistory[updatedHistory.length - 1] = {
        ...updatedHistory[updatedHistory.length - 1],
        score: newSim.score
      };
    }
    setHistory(updatedHistory);

    const updatedUser: User = {
      ...user,
      futureScore: newSim.score,
      level: newSim.level,
      badges: updatedAchievements.filter(a => a.unlocked).map(a => a.id)
    };
    setUser(updatedUser);

    if (isFirebaseConfigured) {
      FirebaseService.saveAssessment(user.id, newAssessment);
      FirebaseService.saveUserProfile(user.id, updatedUser);
      FirebaseService.saveTasks(user.id, newTasks);
      FirebaseService.saveHistory(user.id, updatedHistory);
    }
  };

  // 4. Daily Checklist & Level XP
  const toggleTask = (id: string) => {
    if (!user) return;

    let gainedXP = 0;
    const updatedTasks = tasks.map(t => {
      if (t.id === id) {
        const completedState = !t.completed;
        gainedXP = completedState ? t.xp : -t.xp;

        if (isFirebaseConfigured) {
          FirebaseService.updateTaskCompletion(user.id, id, completedState);
        }
        return { ...t, completed: completedState };
      }
      return t;
    });

    setTasks(updatedTasks);

    let newXP = user.xp + gainedXP;
    let newLevelNum = user.levelNumber;
    let newXpToNext = user.xpToNextLevel;

    if (newXP >= newXpToNext) {
      newXP = newXP - newXpToNext;
      newLevelNum += 1;
      newXpToNext = Math.round(newXpToNext * 1.2);
    } else if (newXP < 0) {
      newXP = 0;
    }

    const completedTasksCount = updatedTasks.filter(t => t.completed).length;
    const totalCompletedInc = gainedXP > 0 ? 1 : -1;
    const isAllCompleted = completedTasksCount === updatedTasks.length && updatedTasks.length > 0;

    let streakIncrement = 0;
    if (isAllCompleted && gainedXP > 0) {
      streakIncrement = 1;
    }

    const updatedAchievements = achievements.map(ach => {
      if (ach.id === 'complete_daily' && isAllCompleted && !ach.unlocked) {
        return { ...ach, unlocked: true };
      }
      return ach;
    });
    setAchievements(updatedAchievements);

    const updatedUser: User = {
      ...user,
      xp: newXP,
      levelNumber: newLevelNum,
      xpToNextLevel: newXpToNext,
      totalTasksCompleted: Math.max(0, user.totalTasksCompleted + totalCompletedInc),
      currentStreak: user.currentStreak + streakIncrement,
      badges: updatedAchievements.filter(a => a.unlocked).map(a => a.id)
    };
    setUser(updatedUser);

    let updatedHistory = [...history];
    if (updatedHistory.length > 0) {
      const today = updatedHistory[updatedHistory.length - 1];
      updatedHistory[updatedHistory.length - 1] = {
        ...today,
        tasksCompleted: completedTasksCount
      };
    }
    setHistory(updatedHistory);

    if (isFirebaseConfigured) {
      FirebaseService.saveUserProfile(user.id, updatedUser);
      FirebaseService.saveHistory(user.id, updatedHistory);
    }
  };

  // 5. Health Data sync
  const saveHealthData = (height: number, weight: number, meals: Meal[]) => {
    if (!user) return;

    const bmi = Number((weight / ((height / 100) ** 2)).toFixed(2));
    let bmiStatus: 'Underweight' | 'Normal' | 'Overweight' | 'Obese' | '' = '';
    if (bmi < 18.5) bmiStatus = 'Underweight';
    else if (bmi < 25) bmiStatus = 'Normal';
    else if (bmi < 30) bmiStatus = 'Overweight';
    else bmiStatus = 'Obese';

    const updatedHealth: HealthData = {
      height,
      weight,
      bmi,
      bmiStatus,
      meals
    };

    setHealthData(updatedHealth);

    if (isFirebaseConfigured) {
      FirebaseService.saveHealthData(user.id, updatedHealth);
    }
  };

  // 6. Coach dialogue
  const sendMessageToCoach = (text: string) => {
    if (!user) return;

    const userMsg: ChatMessage = {
      id: Math.random().toString(),
      sender: 'user',
      text,
      timestamp: new Date()
    };
    setChatHistory(prev => [...prev, userMsg]);

    setTimeout(() => {
      let coachReply = `Hello! I have registered your message regarding: "${text}". Please continue completing your checklists daily to compound your progress.`;
      const coachMsg: ChatMessage = {
        id: Math.random().toString(),
        sender: 'coach',
        text: coachReply,
        timestamp: new Date()
      };
      setChatHistory(prev => [...prev, coachMsg]);
    }, 1000);
  };

  const closeMotivationPopup = () => {
    setShowMotivation(false);
  };

  const updateUserProfile = (name: string, email: string, gender: string) => {
    if (!user) return;
    const updated = { ...user, name, email, gender };
    setUser(updated);
    if (isFirebaseConfigured) {
      FirebaseService.saveUserProfile(user.id, updated);
    }
  };

  const resetAllData = () => {
    setUser(null);
    setAssessment(null);
    setSimulation(null);
    setTasks([]);
    setAchievements(initialAchievements.map(a => ({ ...a, unlocked: false })));
    setHistory([]);
    setChatHistory([]);
    setHealthData(null);
    setShowMotivation(false);
  };

  return (
    <AppContext.Provider value={{
      user,
      assessment,
      simulation,
      tasks,
      achievements,
      history,
      chatHistory,
      showMotivation,
      theme,
      healthData,
      login,
      register,
      logout,
      saveAssessment,
      toggleTask,
      sendMessageToCoach,
      closeMotivationPopup,
      updateUserProfile,
      setTheme,
      resetAllData,
      saveHealthData
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
