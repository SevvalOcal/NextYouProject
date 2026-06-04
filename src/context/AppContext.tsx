import React, { createContext, useContext, useState, useEffect } from 'react';
import type { User, HabitAssessment, FutureSimulation, Task, Achievement, ProgressHistory, ChatMessage, HealthData, Meal } from '../types';
import { calculateSimulation } from '../utils/simulationEngine';
import { isFirebaseConfigured } from '../firebase/config';
import { FirebaseService } from './../services/firebaseService';
import confetti from 'canvas-confetti';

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

// Initial default achievements/badges definition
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

  // 1. Load initial user session on mount
  useEffect(() => {
    const initLoad = async () => {
      // Sync theme settings
      const storedTheme = localStorage.getItem('ny_theme');
      if (storedTheme) {
        const parsedTheme = storedTheme as 'dark' | 'light';
        setAppTheme(parsedTheme);
        document.body.className = parsedTheme === 'light' ? 'light-theme' : '';
      }

      if (isFirebaseConfigured) {
        const storedUid = localStorage.getItem('ny_uid');
        if (storedUid) {
          const profile = await FirebaseService.getUserProfile(storedUid);
          if (profile) {
            setUser(profile);
            const userAss = await FirebaseService.getAssessment(storedUid);
            if (userAss) {
              setAssessment(userAss);
              setSimulation(calculateSimulation(userAss));
            }
            const userTasks = await FirebaseService.getTasks(storedUid);
            setTasks(userTasks);
            const userHistory = await FirebaseService.getHistory(storedUid);
            setHistory(userHistory);
            
            // Fetch Health Data from Firebase
            const userHealth = await FirebaseService.getHealthData(storedUid);
            if (userHealth) {
              setHealthData(userHealth);
            }

            // Re-sync achievements based on badges loaded from doc profile
            const updatedAchievements = initialAchievements.map(ach => ({
              ...ach,
              unlocked: profile.badges.includes(ach.id)
            }));
            setAchievements(updatedAchievements);
          }
        }
      } else {
        // Fallback mock loading
        const storedUser = localStorage.getItem('ny_user');
        const storedAssessment = localStorage.getItem('ny_assessment');
        const storedTasks = localStorage.getItem('ny_tasks');
        const storedAchievements = localStorage.getItem('ny_achievements');
        const storedHistory = localStorage.getItem('ny_history');
        const storedHealth = localStorage.getItem('ny_health');

        if (storedUser) setUser(JSON.parse(storedUser));
        if (storedAssessment) {
          const parsedAss = JSON.parse(storedAssessment);
          setAssessment(parsedAss);
          setSimulation(calculateSimulation(parsedAss));
        }
        if (storedTasks) setTasks(JSON.parse(storedTasks));
        if (storedAchievements) setAchievements(JSON.parse(storedAchievements));
        if (storedHistory) setHistory(JSON.parse(storedHistory));
        if (storedHealth) setHealthData(JSON.parse(storedHealth));
      }
    };

    initLoad();
  }, []);

  const setTheme = (t: 'dark' | 'light') => {
    setAppTheme(t);
    localStorage.setItem('ny_theme', t);
    document.body.className = t === 'light' ? 'light-theme' : '';
  };

  // Helper local persistence sync (only used for fallback mode)
  const saveState = (updatedUser: User | null, updatedAssessment: HabitAssessment | null, updatedTasks: Task[], updatedAchievements: Achievement[], updatedHistory: ProgressHistory[]) => {
    if (updatedUser) localStorage.setItem('ny_user', JSON.stringify(updatedUser));
    else localStorage.removeItem('ny_user');

    if (updatedAssessment) localStorage.setItem('ny_assessment', JSON.stringify(updatedAssessment));
    else localStorage.removeItem('ny_assessment');

    localStorage.setItem('ny_tasks', JSON.stringify(updatedTasks));
    localStorage.setItem('ny_achievements', JSON.stringify(updatedAchievements));
    localStorage.setItem('ny_history', JSON.stringify(updatedHistory));
  };

  // 2. Authentication Login Interface
  const login = async (email: string): Promise<boolean> => {
    if (!email.includes('@')) return false;

    if (isFirebaseConfigured) {
      try {
        const uid = await FirebaseService.login(email);
        let loggedUser = await FirebaseService.getUserProfile(uid);

        if (!loggedUser) {
          // Setup new account doc on Firestore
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
        localStorage.setItem('ny_uid', uid);

        // Fetch user files from Firestore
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
        
        // Fetch health database doc
        const userHealth = await FirebaseService.getHealthData(uid);
        if (userHealth) {
          setHealthData(userHealth);
        } else {
          setHealthData(null);
        }

        setShowMotivation(true);
        setChatHistory([
          {
            id: 'welcome',
            sender: 'coach',
            text: `Welcome back, ${loggedUser.name}! I am your AI personal growth coach. Verified with Firebase database auth. Let's analyze your habits today!`,
            timestamp: new Date()
          }
        ]);
        return true;
      } catch (err) {
        console.error('[Firebase Auth Login Error]:', err);
        return false;
      }
    } else {
      // Mock Login Database Check
      const storedUser = localStorage.getItem('ny_user');
      let loggedUser: User;
      if (storedUser) {
        const parsed = JSON.parse(storedUser);
        if (parsed.email.toLowerCase() === email.toLowerCase()) {
          loggedUser = parsed;
        } else {
          loggedUser = {
            id: Math.random().toString(36).substr(2, 9),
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
        }
      } else {
        loggedUser = {
          id: Math.random().toString(36).substr(2, 9),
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
      }

      setUser(loggedUser);
      setShowMotivation(true);
      setChatHistory([
        {
          id: 'welcome',
          sender: 'coach',
          text: `Welcome back, ${loggedUser.name}! I am your AI coach. Operating in local storage mode. Let's build your future score!`,
          timestamp: new Date()
        }
      ]);

      let updatedHistory = history;
      if (history.length === 0) {
        updatedHistory = [
          { date: 'Mon', score: 45, tasksCompleted: 1 },
          { date: 'Tue', score: 48, tasksCompleted: 2 },
          { date: 'Wed', score: 52, tasksCompleted: 2 },
          { date: 'Thu', score: 50, tasksCompleted: 3 },
          { date: 'Fri', score: 55, tasksCompleted: 2 },
          { date: 'Sat', score: 58, tasksCompleted: 3 },
          { date: 'Sun', score: 62, tasksCompleted: 4 },
        ];
        setHistory(updatedHistory);
      }

      const storedHealth = localStorage.getItem('ny_health');
      if (storedHealth) setHealthData(JSON.parse(storedHealth));

      saveState(loggedUser, assessment, tasks, achievements, updatedHistory);
      return true;
    }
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
        localStorage.setItem('ny_uid', uid);

        // Clear subcollections by starting fresh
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
            text: `Hello ${name}! I am your NextYou Coach. New account created in Firebase. Please log your habits!`,
            timestamp: new Date()
          }
        ]);
        return true;
      } catch (err) {
        console.error('[Firebase Auth Register Error]:', err);
        return false;
      }
    } else {
      // Local Registration Fallback
      const newUser: User = {
        id: Math.random().toString(36).substr(2, 9),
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

      setUser(newUser);
      setHealthData(null);
      setShowMotivation(true);
      setChatHistory([
        {
          id: 'welcome',
          sender: 'coach',
          text: `Hello ${name}! Your profile is active in Local Fallback mode. Run your assessment!`,
          timestamp: new Date()
        }
      ]);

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

      const freshAchievements = initialAchievements.map(a => ({ ...a, unlocked: false }));
      setAchievements(freshAchievements);

      saveState(newUser, null, [], freshAchievements, initialHistory);
      return true;
    }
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
    localStorage.removeItem('ny_user');
    localStorage.removeItem('ny_uid');
    localStorage.removeItem('ny_assessment');
    localStorage.removeItem('ny_tasks');
    localStorage.removeItem('ny_health');
  };

  // 3. Habit Assessment Syncing
  const saveAssessment = (newAssessment: HabitAssessment) => {
    if (!user) return;

    const newSim = calculateSimulation(newAssessment);
    setAssessment(newAssessment);
    setSimulation(newSim);

    // Define tasks checklist based on poor habits
    const newTasks: Task[] = [];
    if (newAssessment.sleepHours < 7) {
      newTasks.push({ id: 'task_sleep_more', text: `Sleep before midnight to achieve ${7 - newAssessment.sleepHours} hrs more sleep`, completed: false, type: 'sleep', xp: 25 });
    } else if (newAssessment.sleepHours > 9) {
      newTasks.push({ id: 'task_sleep_less', text: `Set alarm to wake up 1 hour earlier to limit sleep window`, completed: false, type: 'sleep', xp: 20 });
    } else {
      newTasks.push({ id: 'task_sleep_maintain', text: 'Maintain your optimal 7-8 hour sleep schedule today', completed: false, type: 'sleep', xp: 15 });
    }

    if (newAssessment.studyHours < 5) {
      newTasks.push({ id: 'task_study_more', text: `Complete a 45-minute focused study or work block`, completed: false, type: 'study', xp: 25 });
    } else if (newAssessment.studyHours > 10) {
      newTasks.push({ id: 'task_study_less', text: 'Schedule a mandatory 20-minute wellness break during work', completed: false, type: 'study', xp: 15 });
    } else {
      newTasks.push({ id: 'task_study_maintain', text: 'Log 2 hours of distraction-free deep-work', completed: false, type: 'study', xp: 20 });
    }

    if (newAssessment.exerciseDuration < 30) {
      newTasks.push({ id: 'task_exercise_more', text: `Complete a ${30 - newAssessment.exerciseDuration} min moderate workout/walk`, completed: false, type: 'exercise', xp: 25 });
    } else {
      newTasks.push({ id: 'task_exercise_maintain', text: 'Sustain your physical routine with a 20-minute walk', completed: false, type: 'exercise', xp: 15 });
    }

    if (newAssessment.socialMediaUsage > 60) {
      newTasks.push({ id: 'task_social_less', text: `Limit social media browsing to under 60 minutes today`, completed: false, type: 'social_media', xp: 30 });
    } else {
      newTasks.push({ id: 'task_social_maintain', text: 'Stay off entertainment screen time before sleeping', completed: false, type: 'social_media', xp: 15 });
    }

    setTasks(newTasks);

    // Achievements verification
    const updatedAchievements = achievements.map(ach => {
      if (ach.id === 'first_sim' && !ach.unlocked) {
        triggerConfettiAlert();
        return { ...ach, unlocked: true };
      }
      if (ach.id === 'elite_score' && newSim.score >= 85 && !ach.unlocked) {
        triggerConfettiAlert();
        return { ...ach, unlocked: true };
      }
      if (ach.id === 'study_warrior' && newAssessment.studyHours >= 6 && !ach.unlocked) {
        triggerConfettiAlert();
        return { ...ach, unlocked: true };
      }
      if (ach.id === 'active_soul' && newAssessment.exerciseDuration >= 45 && !ach.unlocked) {
        triggerConfettiAlert();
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

    // Coach dialogue
    const coachMessage: ChatMessage = {
      id: Math.random().toString(),
      sender: 'coach',
      text: `Assessment logged! Your simulated Future Score is ${newSim.score}/100. Level: "${newSim.level}". ${
        newSim.score < 50 
          ? 'We have significant room to grow. Screen habits and sleep timings require major adjustments.'
          : newSim.score < 75
          ? 'A stable baseline! Adjusting exercise and structured work blocks will elevate you.'
          : 'Incredible routines! You are compounding your potential beautifully.'
      }`,
      timestamp: new Date()
    };
    setChatHistory(prev => [...prev, coachMessage]);

    if (isFirebaseConfigured) {
      FirebaseService.saveAssessment(user.id, newAssessment);
      FirebaseService.saveUserProfile(user.id, updatedUser);
      FirebaseService.saveTasks(user.id, newTasks);
      FirebaseService.saveHistory(user.id, updatedHistory);
    } else {
      saveState(updatedUser, newAssessment, newTasks, updatedAchievements, updatedHistory);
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

        // Firebase task completion toggle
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
      
      confetti({
        particleCount: 150,
        spread: 80,
        origin: { y: 0.6 }
      });
    } else if (newXP < 0) {
      newXP = 0;
    }

    const completedTasksCount = updatedTasks.filter(t => t.completed).length;
    const totalCompletedInc = gainedXP > 0 ? 1 : -1;
    const isAllCompleted = completedTasksCount === updatedTasks.length && updatedTasks.length > 0;

    let streakIncrement = 0;
    if (isAllCompleted && gainedXP > 0) {
      streakIncrement = 1;
      confetti({
        particleCount: 50,
        colors: ['#e0a82e', '#ffdd67']
      });
    }

    const updatedAchievements = achievements.map(ach => {
      if (ach.id === 'complete_daily' && isAllCompleted && !ach.unlocked) {
        triggerConfettiAlert();
        return { ...ach, unlocked: true };
      }
      if (ach.id === 'streak_3' && user.currentStreak + streakIncrement >= 3 && !ach.unlocked) {
        triggerConfettiAlert();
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
    } else {
      saveState(updatedUser, assessment, updatedTasks, updatedAchievements, updatedHistory);
    }
  };

  // 5. Health Data Calculations & Firestore Syncer
  const saveHealthData = (height: number, weight: number, meals: Meal[]) => {
    if (!user) return;

    // Calculate BMI
    const bmi = Number((weight / ((height / 100) ** 2)).toFixed(2));
    
    // Calculate BMI Status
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
    } else {
      localStorage.setItem('ny_health', JSON.stringify(updatedHealth));
    }

    // Trigger celebration if normal bmi is hit
    if (bmiStatus === 'Normal') {
      confetti({
        particleCount: 50,
        spread: 40,
        colors: ['#10b981', '#6366f1']
      });
    }
  };

  // 6. Coach Dialogue Tree Responses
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
      let coachReply = '';
      const normText = text.toLowerCase();

      if (!assessment) {
        coachReply = "I need details about your daily habits to formulate recommendations. Please click on 'Habits' and submit your habit parameters so I can visualize your Future Self!";
      } else {
        const { sleepHours, studyHours, exerciseDuration, socialMediaUsage } = assessment;
        const score = simulation?.score || 0;

        if (normText.includes('improve') || normText.includes('geliş')) {
          coachReply = `Based on your metrics, here is your path to progress: 
1. ${socialMediaUsage > 60 ? `**Limit screen time**: Cutting down your ${socialMediaUsage} mins of social media by just 30-40 minutes will free up cognitive bandwidth.` : 'Your screen time is well managed. Keep it up!'}
2. ${sleepHours < 7 ? `**Prioritize Sleep**: Sleep is non-negotiable. Raising your sleep to 7.5 hours will yield a significant boost in baseline energy and emotional stability.` : 'Your sleep window is healthy.'}
3. ${exerciseDuration < 30 ? `**Increase exercise**: Try to add just 15 minutes of dynamic movement (e.g. brisk walking) to lift your mood.` : 'Maintain your workout habits.'}
Doing these will boost your Future Score from ${score} toward Elite levels (>85). Which should we focus on first?`;
        } 
        else if (normText.includes('discipline') || normText.includes('disiplin')) {
          coachReply = `Your discipline score is currently **${simulation?.disciplineScore}/100**. To maximize discipline:
- Schedule your work blocks inside strict 90-minute intervals. Currently you study for ${studyHours} hours, try to make this time 100% distraction free.
- Minimize impulsive actions. Set a timer block of 20 minutes before checking your phone when working.
- Remember: discipline is built like a muscle. Finishing your 4 daily tasks page checklist will compound your willpower score.`;
        } 
        else if (normText.includes('low') || normText.includes('düşük') || normText.includes('neden')) {
          coachReply = `Your score of **${score}/100** is driven by your daily habits. Here are the bottlenecks:
${sleepHours < 6 ? `- Sleep deprivation (${sleepHours} hours) drains your baseline neural energy.` : ''}
${socialMediaUsage > 120 ? `- Excessive social media consumption (${socialMediaUsage} minutes) floods your dopamine receptors, increasing scatter-brain states.` : ''}
${exerciseDuration < 20 ? `- Lack of physical workouts reduces neuroplasticity and cardiovascular stamina.` : ''}
${studyHours < 3 ? `- Low focused skill development limits your long-term career growth projections.` : ''}
By taking action on your daily tasks page list, we can reverse these negative projections and raise your level.`;
        } 
        else if (normText.includes('health') || normText.includes('vki') || normText.includes('bmi') || normText.includes('kalori') || normText.includes('besin')) {
          if (healthData) {
            coachReply = `Looking at your Health profile:
- Height: ${healthData.height} cm, Weight: ${healthData.weight} kg.
- Your Body Mass Index (BMI/VKİ) is **${healthData.bmi}**, which places you in the **${healthData.bmiStatus}** range.
${
  healthData.bmiStatus === 'Underweight'
    ? 'I recommend slowly increasing clean calorie density (complex carbs, quality proteins) and focus on strength resistance training.'
    : healthData.bmiStatus === 'Normal'
    ? 'Excellent! Your body composition is optimal. Focus on maintaining a varied, whole-foods diet.'
    : 'To optimize composition, structure a clean calorie deficit (around 300-500 kcal below maintenance) paired with daily cardiovascular movement.'
}
- You logged **${healthData.meals.length} foods** today. Focus on keeping your total caloric intake aligned with your composition goals.`;
          } else {
            coachReply = "I don't have your Height/Weight or food calorie logs yet. Head to the 'Health & Nutrition' tab to insert your details so I can customize your health guidelines!";
          }
        }
        else {
          coachReply = `I hear you, ${user.name}. Looking at your habits (Sleep: ${sleepHours}h, Work: ${studyHours}h, Exercise: ${exerciseDuration}m, Social Media: ${socialMediaUsage}m), the key to upgrading your life lies in consistency. Even minor tweaks like swapping 30 minutes of social media for 15 minutes of cardio can elevate your score. What aspect of your routine do you struggle with the most?`;
        }
      }

      const coachMsg: ChatMessage = {
        id: Math.random().toString(),
        sender: 'coach',
        text: coachReply,
        timestamp: new Date()
      };
      setChatHistory(prev => [...prev, coachMsg]);
    }, 1000);
  };

  const triggerConfettiAlert = () => {
    confetti({
      particleCount: 80,
      angle: 60,
      spread: 55,
      origin: { x: 0 }
    });
    confetti({
      particleCount: 80,
      angle: 120,
      spread: 55,
      origin: { x: 1 }
    });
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
    } else {
      saveState(updated, assessment, tasks, achievements, history);
    }
  };

  const resetAllData = () => {
    localStorage.clear();
    setUser(null);
    setAssessment(null);
    setSimulation(null);
    setTasks([]);
    setAchievements(initialAchievements.map(a => ({ ...a, unlocked: false })));
    setHistory([]);
    setChatHistory([]);
    setHealthData(null);
    setShowMotivation(false);
    setTheme('dark');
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
