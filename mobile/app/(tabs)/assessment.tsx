import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { useApp } from '../../context/AppContext';
import { useRouter } from 'expo-router';
import { ArrowRight, Minus, Plus } from 'lucide-react-native';

export default function AssessmentScreen() {
  const { assessment, saveAssessment } = useApp();
  const router = useRouter();

  // Local state initialized with context or defaults
  const [sleep, setSleep] = useState(7);
  const [study, setStudy] = useState(6);
  const [exercise, setExercise] = useState(30);
  const [socialMedia, setSocialMedia] = useState(120);
  const [period, setPeriod] = useState<'1 Month' | '6 Months' | '1 Year' | '5 Years'>('1 Year');

  useEffect(() => {
    if (assessment) {
      setSleep(assessment.sleepHours);
      setStudy(assessment.studyHours);
      setExercise(assessment.exerciseDuration);
      setSocialMedia(assessment.socialMediaUsage);
      setPeriod(assessment.simulationPeriod);
    }
  }, [assessment]);

  const handleSubmit = () => {
    saveAssessment({
      sleepHours: sleep,
      studyHours: study,
      exerciseDuration: exercise,
      socialMediaUsage: socialMedia,
      simulationPeriod: period,
    });
    router.push('/');
  };

  // Badge functions
  const getSleepBadge = (val: number) => {
    if (val >= 7 && val <= 9) return { text: 'Optimal Rest', color: 'text-emerald-400', bg: 'bg-emerald-950/40' };
    if (val === 6 || val === 10) return { text: 'Suboptimal', color: 'text-amber-400', bg: 'bg-amber-950/40' };
    return { text: 'High Alert', color: 'text-rose-400', bg: 'bg-rose-950/40' };
  };

  const getStudyBadge = (val: number) => {
    if (val >= 5 && val <= 8) return { text: 'Highly Focused', color: 'text-emerald-400', bg: 'bg-emerald-950/40' };
    if (val > 8 && val <= 10) return { text: 'High Performance', color: 'text-indigo-400', bg: 'bg-indigo-950/40' };
    if (val > 10) return { text: 'Burnout Danger', color: 'text-rose-400', bg: 'bg-rose-950/40' };
    if (val >= 3) return { text: 'Moderate Growth', color: 'text-amber-400', bg: 'bg-amber-950/40' };
    return { text: 'Stagnation Risk', color: 'text-rose-400', bg: 'bg-rose-950/40' };
  };

  const getExerciseBadge = (val: number) => {
    if (val >= 45) return { text: 'High Vitality', color: 'text-emerald-400', bg: 'bg-emerald-950/40' };
    if (val >= 30) return { text: 'Recommended', color: 'text-indigo-400', bg: 'bg-indigo-950/40' };
    if (val >= 15) return { text: 'Low Movement', color: 'text-amber-400', bg: 'bg-amber-950/40' };
    return { text: 'Sedentary State', color: 'text-rose-400', bg: 'bg-rose-950/40' };
  };

  const getSocialBadge = (val: number) => {
    if (val <= 45) return { text: 'Digital Master', color: 'text-emerald-400', bg: 'bg-emerald-950/40' };
    if (val <= 90) return { text: 'Balanced Use', color: 'text-indigo-400', bg: 'bg-indigo-950/40' };
    if (val <= 180) return { text: 'Heavy Scrolling', color: 'text-amber-400', bg: 'bg-amber-950/40' };
    return { text: 'Dopamine Drain', color: 'text-rose-400', bg: 'bg-rose-950/40' };
  };

  return (
    <ScrollView className="flex-1 bg-[#07080d]" contentContainerStyle={{ padding: 20 }}>
      {/* Description */}
      <View className="mb-6">
        <Text className="text-white text-2xl font-extrabold">Habit Assessment</Text>
        <Text className="text-slate-400 text-xs mt-1 leading-5">
          Configure your core daily routines to calibrate your future self simulation model.
        </Text>
      </View>

      <View className="space-y-6 mb-6">
        {/* Sleep Routine */}
        <View className="bg-[#0f111c]/80 border border-white/10 p-5 rounded-3xl mb-5">
          <View className="flex-row justify-between items-center mb-3">
            <Text className="text-white text-base font-bold">Sleep Routine</Text>
            <View className={`px-2 py-0.5 rounded-md ${getSleepBadge(sleep).bg}`}>
              <Text className={`text-[10px] font-bold ${getSleepBadge(sleep).color}`}>
                {getSleepBadge(sleep).text}
              </Text>
            </View>
          </View>
          <Text className="text-slate-400 text-xs mb-3">Daily sleep duration affects your physical repair speed.</Text>
          <View className="flex-row items-center justify-between bg-slate-950/50 p-2.5 rounded-xl border border-white/5">
            <TouchableOpacity
              onPress={() => setSleep(Math.max(0, sleep - 0.5))}
              className="w-10 h-10 bg-slate-900 border border-white/10 rounded-lg justify-center items-center"
            >
              <Minus size={16} color="#94a3b8" />
            </TouchableOpacity>
            <Text className="text-white font-extrabold text-lg">{sleep} hrs</Text>
            <TouchableOpacity
              onPress={() => setSleep(Math.min(15, sleep + 0.5))}
              className="w-10 h-10 bg-slate-900 border border-white/10 rounded-lg justify-center items-center"
            >
              <Plus size={16} color="#94a3b8" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Study & Work Block */}
        <View className="bg-[#0f111c]/80 border border-white/10 p-5 rounded-3xl mb-5">
          <View className="flex-row justify-between items-center mb-3">
            <Text className="text-white text-base font-bold">Study & Work Block</Text>
            <View className={`px-2 py-0.5 rounded-md ${getStudyBadge(study).bg}`}>
              <Text className={`text-[10px] font-bold ${getStudyBadge(study).color}`}>
                {getStudyBadge(study).text}
              </Text>
            </View>
          </View>
          <Text className="text-slate-400 text-xs mb-3">Time invested in deep study and critical cognitive tasks.</Text>
          <View className="flex-row items-center justify-between bg-slate-950/50 p-2.5 rounded-xl border border-white/5">
            <TouchableOpacity
              onPress={() => setStudy(Math.max(0, study - 0.5))}
              className="w-10 h-10 bg-slate-900 border border-white/10 rounded-lg justify-center items-center"
            >
              <Minus size={16} color="#94a3b8" />
            </TouchableOpacity>
            <Text className="text-white font-extrabold text-lg">{study} hrs</Text>
            <TouchableOpacity
              onPress={() => setStudy(Math.min(16, study + 0.5))}
              className="w-10 h-10 bg-slate-900 border border-white/10 rounded-lg justify-center items-center"
            >
              <Plus size={16} color="#94a3b8" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Physical Exercise */}
        <View className="bg-[#0f111c]/80 border border-white/10 p-5 rounded-3xl mb-5">
          <View className="flex-row justify-between items-center mb-3">
            <Text className="text-white text-base font-bold">Physical Activity</Text>
            <View className={`px-2 py-0.5 rounded-md ${getExerciseBadge(exercise).bg}`}>
              <Text className={`text-[10px] font-bold ${getExerciseBadge(exercise).color}`}>
                {getExerciseBadge(exercise).text}
              </Text>
            </View>
          </View>
          <Text className="text-slate-400 text-xs mb-3">Active gym, cardio, or athletic performance logs.</Text>
          <View className="flex-row items-center justify-between bg-slate-950/50 p-2.5 rounded-xl border border-white/5">
            <TouchableOpacity
              onPress={() => setExercise(Math.max(0, exercise - 5))}
              className="w-10 h-10 bg-slate-900 border border-white/10 rounded-lg justify-center items-center"
            >
              <Minus size={16} color="#94a3b8" />
            </TouchableOpacity>
            <Text className="text-white font-extrabold text-lg">{exercise} mins</Text>
            <TouchableOpacity
              onPress={() => setExercise(Math.min(180, exercise + 5))}
              className="w-10 h-10 bg-slate-900 border border-white/10 rounded-lg justify-center items-center"
            >
              <Plus size={16} color="#94a3b8" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Social Media Screen Time */}
        <View className="bg-[#0f111c]/80 border border-white/10 p-5 rounded-3xl mb-5">
          <View className="flex-row justify-between items-center mb-3">
            <Text className="text-white text-base font-bold">Screen Time</Text>
            <View className={`px-2 py-0.5 rounded-md ${getSocialBadge(socialMedia).bg}`}>
              <Text className={`text-[10px] font-bold ${getSocialBadge(socialMedia).color}`}>
                {getSocialBadge(socialMedia).text}
              </Text>
            </View>
          </View>
          <Text className="text-slate-400 text-xs mb-3">Recreational screen scrolling and digital social media usage.</Text>
          <View className="flex-row items-center justify-between bg-slate-950/50 p-2.5 rounded-xl border border-white/5">
            <TouchableOpacity
              onPress={() => setSocialMedia(Math.max(0, socialMedia - 10))}
              className="w-10 h-10 bg-slate-900 border border-white/10 rounded-lg justify-center items-center"
            >
              <Minus size={16} color="#94a3b8" />
            </TouchableOpacity>
            <Text className="text-white font-extrabold text-lg">{socialMedia} mins</Text>
            <TouchableOpacity
              onPress={() => setSocialMedia(Math.min(480, socialMedia + 10))}
              className="w-10 h-10 bg-slate-900 border border-white/10 rounded-lg justify-center items-center"
            >
              <Plus size={16} color="#94a3b8" />
            </TouchableOpacity>
          </View>
        </View>
      </View>

      {/* Projection Period */}
      <View className="bg-[#0f111c]/80 border border-white/10 p-5 rounded-3xl mb-6">
        <Text className="text-white text-base font-bold mb-4">Future Simulation Projections</Text>
        <View className="flex-row flex-wrap justify-between">
          {(['1 Month', '6 Months', '1 Year', '5 Years'] as const).map((p) => {
            const isActive = period === p;
            return (
              <TouchableOpacity
                key={p}
                onPress={() => setPeriod(p)}
                className={`w-[48%] py-3 mb-3 rounded-xl border items-center ${isActive ? 'bg-indigo-600 border-indigo-500 shadow-lg shadow-indigo-600/30' : 'bg-slate-950/40 border-white/10'}`}
              >
                <Text className={`text-xs font-bold ${isActive ? 'text-white' : 'text-slate-400'}`}>
                  {p}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
        <Text className="text-[10px] text-slate-500 text-center mt-1">
          NextYou calculates composite scores simulated over {period} using lifestyle compounding.
        </Text>
      </View>

      {/* Submit Button */}
      <TouchableOpacity
        onPress={handleSubmit}
        className="w-full bg-indigo-600 py-4 rounded-xl flex-row justify-center items-center shadow-lg shadow-indigo-600/30 mb-8"
      >
        <Text className="text-white font-bold text-base mr-2">Calibrate Projections</Text>
        <ArrowRight size={18} color="#ffffff" />
      </TouchableOpacity>
    </ScrollView>
  );
}
