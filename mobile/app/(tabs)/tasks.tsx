import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { useApp } from '../../context/AppContext';
import { useRouter } from 'expo-router';
import { Check, Zap, Award, BookOpen, Clock, Heart, HelpCircle } from 'lucide-react-native';

export default function TasksScreen() {
  const { tasks, toggleTask, user } = useApp();
  const router = useRouter();

  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(t => t.completed).length;
  const percentCompleted = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  // Icon mapping
  const getTaskIcon = (type: string) => {
    switch (type) {
      case 'sleep':
        return <Clock size={16} color="#06b6d4" />;
      case 'study':
        return <BookOpen size={16} color="#6366f1" />;
      case 'exercise':
        return <Heart size={16} color="#f43f5e" />;
      case 'social_media':
        return <Zap size={16} color="#ec4899" />;
      default:
        return <HelpCircle size={16} color="#94a3b8" />;
    }
  };

  if (totalTasks === 0) {
    return (
      <View className="flex-1 bg-[#07080d] justify-center items-center p-6">
        <View className="bg-[#0f111c]/80 border border-white/10 p-8 rounded-3xl items-center text-center max-w-sm">
          <Award size={48} color="#6366f1" className="mb-4" />
          <Text className="text-white text-xl font-bold mb-2">No Daily Tasks Configured</Text>
          <Text className="text-slate-400 text-sm text-center mb-6 leading-5">
            We generate your customized task checklist automatically from your Habit Assessment. Let's configure your habits first!
          </Text>
          <TouchableOpacity
            onPress={() => router.push('/assessment')}
            className="bg-indigo-600 px-6 py-3 rounded-xl flex-row items-center space-x-2"
          >
            <Text className="text-white font-bold">Configure Habits</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <ScrollView className="flex-1 bg-[#07080d]" contentContainerStyle={{ padding: 20 }}>
      {/* Header Info */}
      <View className="flex-row justify-between items-center mb-6">
        <View className="flex-1 mr-4">
          <Text className="text-white text-2xl font-extrabold">Daily Actions</Text>
          <Text className="text-slate-400 text-xs mt-1">
            Compound your habits by completing your customized actionable guidelines.
          </Text>
        </View>

        {/* Streak Counter Widget */}
        <View className="bg-[#0f111c]/80 border border-amber-500/20 px-3 py-2 rounded-2xl flex-row items-center space-x-2">
          <View className="w-8 h-8 rounded-full bg-amber-500 justify-center items-center">
            <Zap size={16} color="#ffffff" fill="#ffffff" />
          </View>
          <View>
            <Text className="text-slate-500 text-[8px] uppercase font-bold">Streak</Text>
            <Text className="text-amber-400 font-extrabold text-sm leading-4">
              {user?.currentStreak || 0} Days
            </Text>
          </View>
        </View>
      </View>

      {/* Progress Cards */}
      <View className="bg-[#0f111c]/80 border border-white/10 p-5 rounded-3xl mb-6">
        <View className="flex-row justify-between items-center mb-2">
          <Text className="text-slate-300 text-sm font-bold">Today's Progress</Text>
          <Text className="text-indigo-400 text-xs font-extrabold">
            {completedTasks} / {totalTasks} Completed
          </Text>
        </View>

        {/* Progress Bar */}
        <View className="w-full h-2.5 bg-slate-950 rounded-full overflow-hidden mb-4">
          <View
            className="h-full bg-indigo-500"
            style={{ width: `${percentCompleted}%` }}
          />
        </View>

        {percentCompleted === 100 ? (
          <View className="bg-emerald-950/20 border border-emerald-500/10 p-3 rounded-xl">
            <Text className="text-emerald-400 text-xs font-semibold text-center">
              🎉 Perfect Day! You unlocked your maximum future compounding potential.
            </Text>
          </View>
        ) : (
          <View className="bg-slate-950/50 p-3 rounded-xl border border-white/5">
            <Text className="text-slate-400 text-xs leading-5">
              Each task targets a biological bottleneck. Finish them to claim your XP rewards!
            </Text>
          </View>
        )}

        {/* User Identity Level Progression */}
        {user && (
          <View className="border-t border-white/5 mt-4 pt-4">
            <View className="flex-row justify-between mb-1.5 items-center">
              <Text className="text-slate-300 text-xs font-bold">Identity Level {user.levelNumber}</Text>
              <Text className="text-slate-500 text-[10px] font-bold">
                {user.xp} / {user.xpToNextLevel} XP
              </Text>
            </View>
            <View className="w-full h-1.5 bg-slate-950 rounded-full overflow-hidden">
              <View
                className="h-full bg-indigo-600"
                style={{ width: `${(user.xp / user.xpToNextLevel) * 100}%` }}
              />
            </View>
          </View>
        )}
      </View>

      {/* Task Checklist Items */}
      <View className="mb-8">
        <Text className="text-white text-base font-bold mb-4">Active Tasks</Text>
        <View className="space-y-4">
          {tasks.map((task) => (
            <TouchableOpacity
              key={task.id}
              activeOpacity={0.8}
              onPress={() => toggleTask(task.id)}
              className={`bg-[#0f111c]/80 border ${task.completed ? 'border-emerald-500/20 bg-emerald-950/5' : 'border-white/10 bg-slate-900/40'} p-4 rounded-2xl flex-row items-center justify-between mb-3`}
            >
              {/* Checkbox circle & icon wrapper */}
              <View className="flex-row items-center flex-1 mr-3">
                <View className={`w-6 h-6 rounded-full border justify-center items-center mr-3 ${task.completed ? 'bg-emerald-500 border-emerald-500' : 'border-slate-600'}`}>
                  {task.completed && <Check size={12} color="#ffffff" strokeWidth={3} />}
                </View>

                {/* Task Badge icon & text */}
                <View className="flex-row items-center flex-1 space-x-2.5">
                  <View className="w-8 h-8 rounded-lg bg-slate-950/60 border border-white/5 justify-center items-center mr-2.5">
                    {getTaskIcon(task.type)}
                  </View>
                  <Text
                    className={`flex-1 text-sm font-medium ${task.completed ? 'text-slate-500 line-through' : 'text-white'}`}
                  >
                    {task.text}
                  </Text>
                </View>
              </View>

              {/* XP Bubble badge */}
              <View className="bg-indigo-950/40 px-2 py-1 rounded">
                <Text className="text-indigo-400 font-bold text-[10px]">
                  +{task.xp} XP
                </Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </View>
    </ScrollView>
  );
}
