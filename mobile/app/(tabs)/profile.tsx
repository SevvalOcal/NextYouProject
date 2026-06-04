import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { useApp } from '../../context/AppContext';
import { 
  Award, 
  Target, 
  Flame, 
  CheckSquare, 
  Mail, 
  User as UserIcon, 
  LogOut,
  Eye,
  Zap,
  BookOpen,
  Activity
} from 'lucide-react-native';

export default function ProfileScreen() {
  const { user, achievements, history, logout } = useApp();

  if (!user) return null;

  // Resolve dynamic icon helper for achievements to be fast and safe
  const renderBadgeIcon = (iconName: string, unlocked: boolean) => {
    const iconColor = unlocked ? '#ffffff' : '#64748b';
    switch (iconName) {
      case 'Eye':
        return <Eye size={20} color={iconColor} />;
      case 'Award':
        return <Award size={20} color={iconColor} />;
      case 'CheckSquare':
        return <CheckSquare size={20} color={iconColor} />;
      case 'Zap':
        return <Zap size={20} color={iconColor} />;
      case 'BookOpen':
        return <BookOpen size={20} color={iconColor} />;
      case 'Activity':
        return <Activity size={20} color={iconColor} />;
      default:
        return <Award size={20} color={iconColor} />;
    }
  };

  return (
    <ScrollView className="flex-1 bg-[#07080d]" contentContainerStyle={{ padding: 20 }}>
      {/* Description */}
      <View className="mb-6">
        <Text className="text-white text-2xl font-extrabold">Identity Profile</Text>
        <Text className="text-slate-400 text-xs mt-1">
          Analyze your progress metrics, level rankings, and earned badges.
        </Text>
      </View>

      {/* User Card */}
      <View className="bg-[#0f111c]/80 border border-white/10 p-6 rounded-3xl items-center mb-6">
        <View className="w-20 h-20 bg-indigo-600 rounded-full justify-center items-center mb-4 border border-indigo-500/30 shadow-xl shadow-indigo-600/20">
          <Text className="text-white text-3xl font-black">
            {user.name.charAt(0).toUpperCase()}
          </Text>
        </View>
        <Text className="text-white text-xl font-extrabold mb-1">{user.name}</Text>
        <View className="bg-indigo-950/60 border border-indigo-500/20 px-3 py-1 rounded-full mb-5">
          <Text className="text-indigo-400 text-xs font-bold">
            Level {user.levelNumber} ({user.level})
          </Text>
        </View>

        <View className="w-full border-t border-white/5 pt-4 space-y-3">
          <View className="flex-row items-center space-x-3 mb-2.5">
            <Mail size={16} color="#94a3b8" className="mr-2" />
            <Text className="text-slate-400 text-xs flex-1" numberOfLines={1}>
              {user.email}
            </Text>
          </View>
          <View className="flex-row items-center space-x-3 mb-4">
            <UserIcon size={16} color="#94a3b8" className="mr-2" />
            <Text className="text-slate-400 text-xs">
              Gender Profile: {user.gender}
            </Text>
          </View>

          {/* Red Logout button */}
          <TouchableOpacity
            onPress={logout}
            className="w-full bg-rose-950/20 border border-rose-500/20 py-3 rounded-xl flex-row justify-center items-center space-x-2"
          >
            <LogOut size={16} color="#f43f5e" className="mr-2" />
            <Text className="text-rose-400 font-bold text-xs">Log Out</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Grid Stats */}
      <View className="flex-row justify-between mb-6">
        {/* Score */}
        <View className="bg-[#0f111c]/80 border border-white/10 p-4 rounded-2xl flex-1 mr-2.5 items-center">
          <Target size={20} color="#6366f1" className="mb-2" />
          <Text className="text-slate-500 text-[8px] uppercase font-bold text-center">Score</Text>
          <Text className="text-white text-base font-black mt-0.5">{user.futureScore || 0}</Text>
        </View>
        
        {/* Streak */}
        <View className="bg-[#0f111c]/80 border border-white/10 p-4 rounded-2xl flex-1 mr-2.5 items-center">
          <Flame size={20} color="#f59e0b" className="mb-2" />
          <Text className="text-slate-500 text-[8px] uppercase font-bold text-center">Streak</Text>
          <Text className="text-white text-base font-black mt-0.5">{user.currentStreak} Days</Text>
        </View>

        {/* Tasks */}
        <View className="bg-[#0f111c]/80 border border-white/10 p-4 rounded-2xl flex-1 items-center">
          <CheckSquare size={20} color="#10b981" className="mb-2" />
          <Text className="text-slate-500 text-[8px] uppercase font-bold text-center">Completed</Text>
          <Text className="text-white text-base font-black mt-0.5">{user.totalTasksCompleted}</Text>
        </View>
      </View>

      {/* Progress History Chart */}
      <View className="bg-[#0f111c]/80 border border-white/10 p-5 rounded-3xl mb-6">
        <Text className="text-white text-base font-bold mb-5">Development History</Text>
        {history.length > 0 ? (
          <View>
            {/* Chart container */}
            <View className="flex-row items-end justify-between h-36 px-2">
              {history.map((h, index) => {
                const heightPercent = Math.max(12, Math.round((h.score / 100) * 100));
                return (
                  <View key={index} className="items-center flex-1">
                    <View className="w-4 bg-slate-900 rounded-full h-24 justify-end">
                      <View 
                        className="w-full bg-indigo-500 rounded-full" 
                        style={{ height: `${heightPercent}%` }} 
                      />
                    </View>
                    <Text className="text-slate-400 text-[9px] mt-2.5 font-bold">{h.date}</Text>
                    <Text className="text-indigo-300 text-[7px] font-bold mt-0.5">{h.score}</Text>
                  </View>
                );
              })}
            </View>
            <Text className="text-[10px] text-slate-500 text-center mt-5">
              Future Score projection timelines
            </Text>
          </View>
        ) : (
          <Text className="text-slate-500 text-center py-6 text-xs italic">
            No history logged yet.
          </Text>
        )}
      </View>

      {/* Badge Cabinet */}
      <View className="bg-[#0f111c]/80 border border-white/10 p-5 rounded-3xl mb-8">
        <View className="flex-row items-center space-x-2 mb-5">
          <Award size={18} color="#f59e0b" className="mr-2" />
          <Text className="text-white text-base font-bold">Badge Cabinet</Text>
        </View>

        <View className="space-y-4">
          {achievements.map((ach) => (
            <View 
              key={ach.id} 
              className={`border p-4 rounded-2xl flex-row items-center justify-between mb-3.5 ${ach.unlocked ? 'bg-slate-900/40 border-indigo-500/20' : 'bg-slate-950/20 border-white/5 opacity-55'}`}
            >
              <View className="flex-row items-center flex-1 mr-3">
                {/* Badge Icon wrap */}
                <View className={`w-10 h-10 rounded-xl justify-center items-center mr-3.5 ${ach.unlocked ? 'bg-indigo-600' : 'bg-slate-900'}`}>
                  {renderBadgeIcon(ach.icon, ach.unlocked)}
                </View>
                <View className="flex-1">
                  <Text className="text-white text-sm font-bold">{ach.title}</Text>
                  <Text className="text-slate-400 text-[10px] mt-0.5 leading-4" numberOfLines={2}>
                    {ach.description}
                  </Text>
                </View>
              </View>

              <View className="items-end">
                <Text className={`text-[9px] font-bold uppercase tracking-wider ${ach.unlocked ? 'text-emerald-400' : 'text-slate-500'}`}>
                  {ach.unlocked ? 'Unlocked' : ach.requirementText}
                </Text>
              </View>
            </View>
          ))}
        </View>
      </View>
    </ScrollView>
  );
}
