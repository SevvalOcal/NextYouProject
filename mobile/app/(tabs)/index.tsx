import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { useApp } from '../../context/AppContext';
import { useRouter } from 'expo-router';
import { Sparkles, AlertCircle, ArrowUpRight, ArrowDownRight, RefreshCw, MessageSquare, CheckSquare } from 'lucide-react-native';

export default function SimulationScreen() {
  const { simulation, assessment } = useApp();
  const router = useRouter();

  if (!simulation || !assessment) {
    return (
      <View className="flex-1 bg-[#07080d] justify-center items-center p-6">
        <View className="bg-[#0f111c]/80 border border-white/10 p-8 rounded-3xl items-center text-center max-w-sm">
          <AlertCircle size={48} color="#f59e0b" className="mb-4" />
          <Text className="text-white text-xl font-bold mb-2">No Simulation Data Found</Text>
          <Text className="text-slate-400 text-sm text-center mb-6">
            Please complete your Daily Habit Assessment to generate your Future Self projection.
          </Text>
          <TouchableOpacity
            onPress={() => router.push('/assessment')}
            className="bg-indigo-600 px-6 py-3 rounded-xl flex-row items-center space-x-2"
          >
            <Text className="text-white font-bold">Run Assessment Now</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  const { score, level, energyScore, disciplineScore, mentalBalanceScore, careerGrowthScore, recommendations } = simulation;

  const levelMeta = {
    Beginner: { color: '#f43f5e', desc: 'High vulnerability to burnout and screen-time fatigue. Prioritize immediate lifestyle interventions.' },
    Focused: { color: '#f59e0b', desc: 'Standard routines are in place. Incremental adjustments in cardio and sleep will unlock higher output.' },
    Disciplined: { color: '#6366f1', desc: 'Consistent growth patterns observed. Minimize remaining digital distractions for maximum peak clarity.' },
    Elite: { color: '#10b981', desc: 'Optimal systemic performance. You are operating at peak efficiency across all metrics.' }
  }[level as 'Beginner' | 'Focused' | 'Disciplined' | 'Elite'] || { color: '#6366f1', desc: '' };

  return (
    <ScrollView className="flex-1 bg-[#07080d]" contentContainerStyle={{ padding: 20 }}>
      {/* Header */}
      <View className="flex-row justify-between items-center mb-6">
        <View className="flex-1 mr-4">
          <Text className="text-white text-2xl font-extrabold">Simulation Results</Text>
          <Text className="text-slate-400 text-xs mt-1">
            Compounded projection over a {assessment.simulationPeriod} timeline based on current behaviors.
          </Text>
        </View>
        <TouchableOpacity
          onPress={() => router.push('/assessment')}
          className="bg-slate-900 border border-white/10 p-2.5 rounded-xl justify-center items-center"
        >
          <RefreshCw size={16} color="#94a3b8" />
        </TouchableOpacity>
      </View>

      {/* Main Stats Card */}
      <View className="flex-col md:flex-row gap-5 mb-6">
        {/* Score Circle Panel */}
        <View className="bg-[#0f111c]/80 border border-white/10 p-6 rounded-3xl items-center mb-5">
          <Text className="text-slate-300 text-sm font-bold self-start mb-4">Future Self Score</Text>

          {/* Interactive Score Concentric Ring */}
          <View className="w-40 h-40 rounded-full border-8 border-indigo-950/40 justify-center items-center mb-5 relative">
            {/* Highlighting active score ring boundary */}
            <View className="absolute inset-2 rounded-full border-2 border-indigo-500/20" />
            <Text className="text-white text-5xl font-black">{score}</Text>
            <Text className="text-slate-500 text-xs font-bold mt-1">/ 100</Text>
          </View>

          {/* Development Level details */}
          <View className="bg-[#0a0b12] border border-white/5 p-4 rounded-2xl w-full">
            <Text className="text-slate-500 text-[10px] uppercase font-bold tracking-wider">Development Level</Text>
            <Text className="text-lg font-extrabold my-1" style={{ color: levelMeta.color }}>
              {level}
            </Text>
            <Text className="text-slate-400 text-xs leading-5">{levelMeta.desc}</Text>
          </View>
        </View>

        {/* Sub-dimension Breakdown Panel */}
        <View className="bg-[#0f111c]/80 border border-white/10 p-6 rounded-3xl">
          <Text className="text-slate-300 text-sm font-bold mb-5">Sub-dimension Breakdowns</Text>

          {/* Energy Score progress bar */}
          <View className="mb-4">
            <View className="flex-row justify-between mb-1">
              <Text className="text-slate-400 text-xs font-medium">Energy baseline</Text>
              <Text className="text-cyan-400 text-xs font-bold">{energyScore}%</Text>
            </View>
            <View className="w-full h-2 bg-slate-900 rounded-full overflow-hidden">
              <View className="h-full bg-gradient-to-r bg-cyan-500" style={{ width: `${energyScore}%` }} />
            </View>
            <Text className="text-[10px] text-slate-500 mt-1">Based on Sleep hours & Exercise duration</Text>
          </View>

          {/* Willpower & Discipline */}
          <View className="mb-4">
            <View className="flex-row justify-between mb-1">
              <Text className="text-slate-400 text-xs font-medium">Willpower & Discipline</Text>
              <Text className="text-indigo-400 text-xs font-bold">{disciplineScore}%</Text>
            </View>
            <View className="w-full h-2 bg-slate-900 rounded-full overflow-hidden">
              <View className="h-full bg-indigo-500" style={{ width: `${disciplineScore}%` }} />
            </View>
            <Text className="text-[10px] text-slate-500 mt-1">Based on Study hours & Restricted screen time</Text>
          </View>

          {/* Mental Balance */}
          <View className="mb-4">
            <View className="flex-row justify-between mb-1">
              <Text className="text-slate-400 text-xs font-medium">Mental Balance</Text>
              <Text className="text-pink-400 text-xs font-bold">{mentalBalanceScore}%</Text>
            </View>
            <View className="w-full h-2 bg-slate-900 rounded-full overflow-hidden">
              <View className="h-full bg-pink-500" style={{ width: `${mentalBalanceScore}%` }} />
            </View>
            <Text className="text-[10px] text-slate-500 mt-1">Based on Screen restrictions & Rest cycles</Text>
          </View>

          {/* Career Projections */}
          <View className="mb-2">
            <View className="flex-row justify-between mb-1">
              <Text className="text-slate-400 text-xs font-medium">Career Projections</Text>
              <Text className="text-emerald-400 text-xs font-bold">{careerGrowthScore}%</Text>
            </View>
            <View className="w-full h-2 bg-slate-900 rounded-full overflow-hidden">
              <View className="h-full bg-emerald-500" style={{ width: `${careerGrowthScore}%` }} />
            </View>
            <Text className="text-[10px] text-slate-500 mt-1">Based on Productive work hours & Skill focus</Text>
          </View>
        </View>
      </View>

      {/* Recommendations */}
      <View className="mb-8">
        <View className="flex-row items-center mb-4 space-x-2">
          <Sparkles size={18} color="#6366f1" className="mr-2" />
          <Text className="text-white text-lg font-bold">Tactical Recommendations</Text>
        </View>

        <View className="space-y-4">
          {recommendations.map((rec, i) => {
            const isMaintain = rec.direction === 'maintain';
            const isIncrease = rec.direction === 'increase';
            const borderCol = isMaintain ? 'border-l-emerald-500' : isIncrease ? 'border-l-indigo-500' : 'border-l-amber-500';
            const badgeBg = isMaintain ? 'bg-emerald-950/40' : isIncrease ? 'bg-indigo-950/40' : 'bg-amber-950/40';
            const badgeTextCol = isMaintain ? 'text-emerald-400' : isIncrease ? 'text-indigo-400' : 'text-amber-400';

            return (
              <View
                key={i}
                className={`bg-[#0f111c]/80 border border-white/10 border-l-4 ${borderCol} p-4 rounded-2xl flex-row items-center justify-between mb-3`}
              >
                <View className="flex-1 mr-3">
                  <View className="flex-row items-center flex-wrap mb-1">
                    <Text className="text-white text-sm font-bold mr-2">{rec.habit}</Text>
                    <View className={`px-2 py-0.5 rounded ${badgeBg}`}>
                      <Text className={`text-[10px] font-bold capitalize ${badgeTextCol}`}>
                        {rec.direction}
                      </Text>
                    </View>
                    {!isMaintain && (
                      <Text className="text-white text-xs font-bold ml-2">{rec.amount}</Text>
                    )}
                  </View>
                  <Text className="text-slate-400 text-xs leading-5">{rec.why}</Text>
                </View>

                <View className="bg-slate-950 border border-white/5 py-2 px-3 rounded-xl items-center min-w-[90px]">
                  <Text className="text-[8px] text-slate-500 uppercase tracking-wider font-bold">Impact</Text>
                  <Text className={`text-xs font-extrabold mt-0.5 ${isMaintain ? 'text-emerald-400' : 'text-indigo-400'}`}>
                    {rec.impact}
                  </Text>
                </View>
              </View>
            );
          })}
        </View>
      </View>

      {/* Navigation Shortcuts */}
      <View className="flex-row space-x-4 justify-center mb-8">
        <TouchableOpacity
          onPress={() => router.push('/tasks')}
          className="flex-1 bg-indigo-600 flex-row items-center justify-center p-3.5 rounded-xl mr-2"
        >
          <CheckSquare size={16} color="#ffffff" className="mr-2" />
          <Text className="text-white font-bold text-sm">Action Tasks</Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => router.push('/coach')}
          className="flex-1 bg-slate-900 border border-white/10 flex-row items-center justify-center p-3.5 rounded-xl ml-2"
        >
          <MessageSquare size={16} color="#ffffff" className="mr-2" />
          <Text className="text-white font-bold text-sm">Consult Coach</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}
