import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, TextInput, TouchableOpacity, ActivityIndicator } from 'react-native';
import { useApp } from '../../context/AppContext';
import type { Meal } from '../../types';
import { Plus, Trash2, Scale, Activity, Apple, CloudLightning, Sparkles, Minus } from 'lucide-react-native';

export default function HealthScreen() {
  const { healthData, saveHealthData } = useApp();

  // Local state for Height & Weight
  const [height, setHeight] = useState(175);
  const [weight, setWeight] = useState(70);

  // Calorie diary state
  const [mealName, setMealName] = useState('');
  const [mealCalories, setMealCalories] = useState('');
  const [meals, setMeals] = useState<Meal[]>([]);
  const [syncing, setSyncing] = useState(false);

  // Sync state on load
  useEffect(() => {
    if (healthData) {
      setHeight(healthData.height);
      setWeight(healthData.weight);
      setMeals(healthData.meals || []);
    }
  }, [healthData]);

  // Calculate live BMI
  const bmi = Number((weight / ((height / 100) ** 2)).toFixed(2));
  
  let bmiStatus: 'Underweight' | 'Normal' | 'Overweight' | 'Obese' | '' = '';
  if (bmi < 18.5) bmiStatus = 'Underweight';
  else if (bmi < 25) bmiStatus = 'Normal';
  else if (bmi < 30) bmiStatus = 'Overweight';
  else bmiStatus = 'Obese';

  const getBmiAdvice = (status: string) => {
    switch (status) {
      case 'Underweight':
        return {
          title: 'Zayıf (Underweight)',
          color: '#f59e0b', // warning
          desc: 'Vücut kitle indeksiniz standartların altında kalmaktadır.',
          bullets: [
            'Clean Bulk: Sağlıklı protein kaynakları (tavuk, hindi, balık) ve kompleks karbonhidratları artırın.',
            'Sağlıklı Yağlar: Kuruyemiş, fıstık ezmesi, zeytinyağı ve avokado gibi faydalı yağları ekleyin.',
            'Kuvvet Antrenmanı: Kas kütlesi kazanmak ve kemik yoğunluğunu artırmak için haftada 3-4 kez ağırlık çalışın.',
            'Öğün Sıklığı: Günde en az 3 ana öğün ve 2 besleyici ara öğün yapmaya özen gösterin.'
          ]
        };
      case 'Normal':
        return {
          title: 'Normal (Healthy)',
          color: '#10b981', // success
          desc: 'Harika! Vücut kitle indeksiniz tam olarak ideal aralıktadır.',
          bullets: [
            'Stabiliteyi Koruyun: Mevcut kalori alımınızı ve makro dengenizi sürdürün.',
            'Mikro Besin Odaklılık: Vitamin ve mineraller için taze mevsim sebzeleri ile lifli meyvelere ağırlık verin.',
            'Kardiyovasküler Performans: Kalp sağlığınızı korumak için haftada 150 dakika egzersiz yapın.',
            'Yeterli Hidrasyon: Gün boyunca vücut ağırlığınıza uygun miktarda (ortalama 2.5-3 litre) temiz su tüketin.'
          ]
        };
      case 'Overweight':
        return {
          title: 'Kilolu (Overweight)',
          color: '#f59e0b', // warning
          desc: 'Vücut kitle indeksiniz standart ideal aralığın hafif üzerindedir.',
          bullets: [
            'Hafif Kalori Açığı: Günlük harcadığınız enerjiden 300-500 kcal daha az besin tüketin.',
            'Porsiyon Kontrolü: Rafine şeker ve hızlı tüketim karbonhidratlarını diyetinizden çıkarın.',
            'Dayanıklılık & Ağırlık: Yağ yakımını hızlandırmak ve kas kaybını önlemek için kardiyo ile direnç antrenmanlarını birleştirin.',
            'Lif Odaklılık: Tokluk süresini uzatmak için lif oranı yüksek gıdaları ve yeşil çayı tercih edin.'
          ]
        };
      case 'Obese':
        return {
          title: 'Obez (Obese)',
          color: '#f43f5e', // danger
          desc: 'Vücut kitle indeksiniz yüksek risk seviyesinde bulunmaktadır.',
          bullets: [
            'Yapılandırılmış Kalori Açığı: Günlük diyetinizi yüksek proteinli gıdalardan oluşturun.',
            'Aktif Kardiyo: Eklemlerinizi zorlamayacak düşük tempolu aktiviteleri (örneğin tempolu yürüyüş, yüzme) tercih edin.',
            'Glisemik İndeks Kontrolü: İşlenmiş hazır gıdalar, tatlandırıcılar ve gazlı içecekleri tamamen hayatınızdan çıkarın.',
            'Tıbbi Danışmanlık: Diyetisyen ve hekim kontrollerini aksatmadan hormon ve insülin seviyelerinizi takip ettirin.'
          ]
        };
      default:
        return { title: '', color: '#ffffff', desc: '', bullets: [] };
    }
  };

  const advice = getBmiAdvice(bmiStatus);

  const triggerAutoSave = (newHeight: number, newWeight: number, updatedMeals: Meal[]) => {
    setSyncing(true);
    saveHealthData(newHeight, newWeight, updatedMeals);
    setTimeout(() => {
      setSyncing(false);
    }, 600);
  };

  const handleAddMeal = () => {
    if (!mealName.trim() || !mealCalories) return;

    const newMeal: Meal = {
      id: Math.random().toString(),
      name: mealName.trim(),
      calories: Number(mealCalories),
    };

    const updatedMeals = [...meals, newMeal];
    setMeals(updatedMeals);
    setMealName('');
    setMealCalories('');

    triggerAutoSave(height, weight, updatedMeals);
  };

  const handleRemoveMeal = (id: string) => {
    const updatedMeals = meals.filter((m) => m.id !== id);
    setMeals(updatedMeals);
    triggerAutoSave(height, weight, updatedMeals);
  };

  const totalCalories = meals.reduce((sum, m) => sum + m.calories, 0);
  const targetCalorie = 2000;
  const calPercent = Math.min(100, Math.round((totalCalories / targetCalorie) * 100));

  const getCalStatus = () => {
    if (totalCalories === 0) return { text: 'No logs yet', color: 'text-slate-500' };
    if (totalCalories < 1600) return { text: 'Calorie Deficit Active', color: 'text-cyan-400' };
    if (totalCalories <= 2200) return { text: 'Balanced Intake', color: 'text-emerald-400' };
    return { text: 'Calorie Surplus Warning', color: 'text-amber-500' };
  };

  const handleHeightChange = (inc: number) => {
    const val = Math.max(100, Math.min(220, height + inc));
    setHeight(val);
    triggerAutoSave(val, weight, meals);
  };

  const handleWeightChange = (inc: number) => {
    const val = Math.max(30, Math.min(180, weight + inc));
    setWeight(val);
    triggerAutoSave(height, val, meals);
  };

  return (
    <ScrollView className="flex-1 bg-[#07080d]" contentContainerStyle={{ padding: 20 }}>
      {/* Header Info */}
      <View className="flex-row justify-between items-center mb-6">
        <View className="flex-1 mr-4">
          <Text className="text-white text-2xl font-extrabold">Health & Nutrition</Text>
          <Text className="text-slate-400 text-xs mt-1">
            Optimize body mass composition metrics and analyze calorie consumption trackers.
          </Text>
        </View>

        {/* Syncing Status Indicator */}
        <View className="flex-row items-center space-x-1.5 bg-slate-950/60 border border-white/5 px-2.5 py-1.5 rounded-xl">
          {syncing ? (
            <ActivityIndicator size="small" color="#f59e0b" />
          ) : (
            <Sparkles size={12} color="#10b981" />
          )}
          <Text className="text-[9px] text-slate-400 font-bold uppercase tracking-wider">
            {syncing ? 'Saving' : 'Synced'}
          </Text>
        </View>
      </View>

      {/* Body Mass Index Card */}
      <View className="bg-[#0f111c]/80 border border-white/10 p-5 rounded-3xl mb-5">
        <View className="flex-row items-center space-x-2 mb-4">
          <Scale size={18} color="#6366f1" className="mr-2" />
          <Text className="text-white text-base font-bold">Body Mass Index (BMI)</Text>
        </View>

        {/* Height Adjuster */}
        <View className="mb-4">
          <View className="flex-row justify-between items-center mb-2">
            <Text className="text-slate-300 text-sm">Height (Boy)</Text>
            <Text className="text-indigo-400 font-extrabold text-sm">{height} cm</Text>
          </View>
          <View className="flex-row items-center justify-between bg-slate-950/50 p-2 rounded-xl border border-white/5">
            <TouchableOpacity
              onPress={() => handleHeightChange(-1)}
              className="w-10 h-10 bg-slate-900 border border-white/10 rounded-lg justify-center items-center"
            >
              <Minus size={16} color="#94a3b8" />
            </TouchableOpacity>
            <Text className="text-slate-500 text-xs">Adjust 1cm steps</Text>
            <TouchableOpacity
              onPress={() => handleHeightChange(1)}
              className="w-10 h-10 bg-slate-900 border border-white/10 rounded-lg justify-center items-center"
            >
              <Plus size={16} color="#94a3b8" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Weight Adjuster */}
        <View className="mb-5">
          <View className="flex-row justify-between items-center mb-2">
            <Text className="text-slate-300 text-sm">Weight (Kilo)</Text>
            <Text className="text-indigo-400 font-extrabold text-sm">{weight} kg</Text>
          </View>
          <View className="flex-row items-center justify-between bg-slate-950/50 p-2 rounded-xl border border-white/5">
            <TouchableOpacity
              onPress={() => handleWeightChange(-1)}
              className="w-10 h-10 bg-slate-900 border border-white/10 rounded-lg justify-center items-center"
            >
              <Minus size={16} color="#94a3b8" />
            </TouchableOpacity>
            <Text className="text-slate-500 text-xs">Adjust 1kg steps</Text>
            <TouchableOpacity
              onPress={() => handleWeightChange(1)}
              className="w-10 h-10 bg-slate-900 border border-white/10 rounded-lg justify-center items-center"
            >
              <Plus size={16} color="#94a3b8" />
            </TouchableOpacity>
          </View>
        </View>

        {/* BMI Output Capsule */}
        <View className="bg-slate-950/70 border border-white/5 p-4 rounded-2xl flex-row justify-around items-center">
          <View className="items-center">
            <Text className="text-slate-500 text-[9px] uppercase font-bold tracking-wider">Your BMI Score</Text>
            <Text className="text-3xl font-black mt-1" style={{ color: advice.color }}>{bmi}</Text>
          </View>
          <View className="flex-1 ml-4">
            <Text className="text-slate-500 text-[9px] uppercase font-bold tracking-wider">Classification</Text>
            <Text className="text-sm font-extrabold mt-0.5" style={{ color: advice.color }}>
              {advice.title}
            </Text>
            <Text className="text-slate-400 text-[10px] mt-1 leading-4" numberOfLines={2}>
              {advice.desc}
            </Text>
          </View>
        </View>
      </View>

      {/* Calorie Intake Dashboard */}
      <View className="bg-[#0f111c]/80 border border-white/10 p-5 rounded-3xl mb-5">
        <View className="flex-row items-center space-x-2 mb-4">
          <Activity size={18} color="#06b6d4" className="mr-2" />
          <Text className="text-white text-base font-bold">Daily Calorie Consumption</Text>
        </View>

        <View className="flex-row justify-between items-baseline mb-2">
          <Text className="text-white text-3xl font-black">
            {totalCalories} <Text className="text-slate-500 text-xs font-bold">kcal</Text>
          </Text>
          <Text className={`text-xs font-bold ${getCalStatus().color}`}>
            {getCalStatus().text}
          </Text>
        </View>

        {/* Calorie Progress bar */}
        <View className="w-full h-2.5 bg-slate-950 rounded-full overflow-hidden mb-3">
          <View
            className={`h-full ${totalCalories > targetCalorie ? 'bg-amber-500' : 'bg-cyan-500'}`}
            style={{ width: `${calPercent}%` }}
          />
        </View>

        <View className="flex-row justify-between text-slate-500 text-[10px] font-bold">
          <Text>0 / 2000 kcal Target</Text>
          <Text>{calPercent}% Logged</Text>
        </View>
      </View>

      {/* Health Recommendations Bullets */}
      {advice.bullets.length > 0 && (
        <View className="bg-[#0f111c]/80 border border-white/10 p-5 rounded-3xl mb-5">
          <Text className="text-white font-bold text-sm mb-3">Health Recommendations</Text>
          <View className="space-y-2">
            {advice.bullets.map((b, idx) => (
              <View key={idx} className="flex-row items-start mb-2 space-x-2">
                <Text className="text-indigo-400 font-extrabold text-xs mr-2">•</Text>
                <Text className="text-slate-300 text-xs leading-5 flex-1">{b}</Text>
              </View>
            ))}
          </View>
        </View>
      )}

      {/* Calorie Food Diary logs */}
      <View className="bg-[#0f111c]/80 border border-white/10 p-5 rounded-3xl mb-8">
        <View className="flex-row items-center space-x-2 mb-4">
          <Apple size={18} color="#ec4899" className="mr-2" />
          <Text className="text-white text-base font-bold">Food Diary Logs</Text>
        </View>

        {/* Add Food inputs row */}
        <View className="flex-row space-x-2 mb-5">
          <TextInput
            placeholder="Food (e.g. Eggs)"
            placeholderTextColor="#475569"
            value={mealName}
            onChangeText={setMealName}
            className="flex-2 bg-[#07080d] border border-white/10 rounded-xl px-3 py-2 text-white text-xs mr-2 flex-[2]"
          />
          <TextInput
            placeholder="kcal"
            placeholderTextColor="#475569"
            value={mealCalories}
            onChangeText={setMealCalories}
            keyboardType="numeric"
            className="flex-1 bg-[#07080d] border border-white/10 rounded-xl px-3 py-2 text-white text-xs mr-2 flex-[1]"
          />
          <TouchableOpacity
            onPress={handleAddMeal}
            disabled={!mealName.trim() || !mealCalories}
            className={`w-9 h-9 bg-indigo-600 rounded-lg justify-center items-center shadow-lg shadow-indigo-600/30 ${!mealName.trim() || !mealCalories ? 'opacity-50' : ''}`}
          >
            <Plus size={16} color="#ffffff" />
          </TouchableOpacity>
        </View>

        {/* List of meals logged */}
        <View className="space-y-3">
          {meals.length === 0 ? (
            <Text className="text-slate-500 text-center py-6 text-xs italic">
              No food logged today. Keep a track of meals!
            </Text>
          ) : (
            meals.map((meal) => (
              <View
                key={meal.id}
                className="bg-slate-950/40 border border-white/5 p-3 rounded-xl flex-row justify-between items-center mb-2.5"
              >
                <View>
                  <Text className="text-white text-xs font-bold">{meal.name}</Text>
                  <Text className="text-[9px] text-slate-500 mt-0.5">Nutrition profile</Text>
                </View>
                <View className="flex-row items-center space-x-3.5">
                  <Text className="text-pink-400 font-extrabold text-xs mr-3">{meal.calories} kcal</Text>
                  <TouchableOpacity onPress={() => handleRemoveMeal(meal.id)}>
                    <Trash2 size={14} color="#f43f5e" />
                  </TouchableOpacity>
                </View>
              </View>
            ))
          )}
        </View>
      </View>
    </ScrollView>
  );
}
