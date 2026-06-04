import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ActivityIndicator, ScrollView, KeyboardAvoidingView, Platform } from 'react-native';
import { useApp } from '../context/AppContext';
import { Mail, User, Shield, Info, Sparkles } from 'lucide-react-native';

export const AuthScreen: React.FC = () => {
  const { login, register } = useApp();
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [gender, setGender] = useState('Not specified');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!email) {
      setError('Please enter your email.');
      return;
    }
    if (!isLogin && !name) {
      setError('Please enter your name.');
      return;
    }
    
    setError('');
    setLoading(true);

    try {
      if (isLogin) {
        const success = await login(email.trim());
        if (!success) {
          setError('Invalid email address. Make sure Firebase is running and email is valid.');
        }
      } else {
        const success = await register(name.trim(), email.trim(), gender);
        if (!success) {
          setError('Failed to register. Ensure your name and email are correct.');
        }
      }
    } catch (err: any) {
      setError(err?.message || 'Authentication error occurred.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      className="flex-1 bg-[#07080d]"
    >
      <ScrollView contentContainerStyle={{ flexGrow: 1, justifyContent: 'center', padding: 24 }}>
        {/* Glow Top */}
        <View className="absolute top-10 left-10 w-72 h-72 bg-indigo-600/10 rounded-full blur-3xl" />
        <View className="absolute bottom-10 right-10 w-72 h-72 bg-cyan-600/10 rounded-full blur-3xl" />

        <View className="w-full bg-[#0f111c]/80 border border-white/10 p-6 rounded-3xl shadow-2xl">
          {/* Header */}
          <View className="items-center mb-8">
            <View className="w-12 h-12 bg-indigo-600/20 border border-indigo-500/30 rounded-2xl justify-center items-center mb-4">
              <Sparkles size={24} color="#6366f1" />
            </View>
            <Text className="text-white text-3xl font-extrabold tracking-tight">
              Next<Text className="text-indigo-500">You</Text>
            </Text>
            <Text className="text-slate-400 text-sm mt-1 text-center">
              {isLogin ? 'Enter your details to track your future self' : 'Start your journey to personal growth'}
            </Text>
          </View>

          {/* Error Message */}
          {!!error && (
            <View className="flex-row items-center bg-red-950/30 border border-red-500/30 p-3 rounded-xl mb-5 space-x-2">
              <Info size={18} color="#f43f5e" className="mr-2" />
              <Text className="text-red-400 text-xs flex-1">{error}</Text>
            </View>
          )}

          {/* Form */}
          <View className="space-y-4">
            {/* Full Name (Register Only) */}
            {!isLogin && (
              <View className="mb-4">
                <Text className="text-slate-300 text-xs font-bold uppercase tracking-wider mb-2">Full Name</Text>
                <View className="flex-row items-center bg-[#0a0b12] border border-white/10 rounded-xl px-4 py-3">
                  <User size={18} color="#94a3b8" className="mr-3" />
                  <TextInput
                    placeholder="John Doe"
                    placeholderTextColor="#475569"
                    className="flex-1 text-white text-sm"
                    value={name}
                    onChangeText={setName}
                    autoCapitalize="words"
                  />
                </View>
              </View>
            )}

            {/* Email */}
            <View className="mb-4">
              <Text className="text-slate-300 text-xs font-bold uppercase tracking-wider mb-2">Email Address</Text>
              <View className="flex-row items-center bg-[#0a0b12] border border-white/10 rounded-xl px-4 py-3">
                <Mail size={18} color="#94a3b8" className="mr-3" />
                <TextInput
                  placeholder="john@example.com"
                  placeholderTextColor="#475569"
                  className="flex-1 text-white text-sm"
                  value={email}
                  onChangeText={setEmail}
                  autoCapitalize="none"
                  keyboardType="email-address"
                />
              </View>
            </View>

            {/* Gender Selection (Register Only) */}
            {!isLogin && (
              <View className="mb-4">
                <Text className="text-slate-300 text-xs font-bold uppercase tracking-wider mb-2">Gender Profile</Text>
                <View className="flex-row justify-around bg-[#0a0b12] border border-white/10 rounded-xl p-1">
                  {['Male', 'Female', 'Other'].map((g) => (
                    <TouchableOpacity
                      key={g}
                      className={`flex-1 py-2 px-3 rounded-lg items-center ${gender === g ? 'bg-indigo-600' : ''}`}
                      onPress={() => setGender(g)}
                    >
                      <Text className={`text-xs font-semibold ${gender === g ? 'text-white' : 'text-slate-400'}`}>
                        {g}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>
            )}

            {/* Password Field (Note: We use standard internalPassword in AppContext for simple dev sync) */}
            <View className="mb-6">
              <Text className="text-slate-300 text-xs font-bold uppercase tracking-wider mb-2">
                Password <Text className="text-[10px] text-slate-500 font-normal">(Auto-managed)</Text>
              </Text>
              <View className="flex-row items-center bg-[#0a0b12] border border-white/10 rounded-xl px-4 py-3 opacity-60">
                <Shield size={18} color="#94a3b8" className="mr-3" />
                <TextInput
                  placeholder="••••••••"
                  placeholderTextColor="#475569"
                  className="flex-1 text-white text-sm"
                  value="PlaceholderPass123"
                  editable={false}
                  secureTextEntry
                />
              </View>
            </View>

            {/* Submit Button */}
            <TouchableOpacity
              onPress={handleSubmit}
              disabled={loading}
              className={`w-full bg-indigo-600 py-3.5 rounded-xl justify-center items-center shadow-lg shadow-indigo-600/30 ${loading ? 'opacity-70' : ''}`}
            >
              {loading ? (
                <ActivityIndicator color="#fff" />
              ) : (
                <Text className="text-white font-bold text-base">
                  {isLogin ? 'Access NextYou' : 'Generate Identity'}
                </Text>
              )}
            </TouchableOpacity>
          </View>

          {/* Toggle Login/Register */}
          <View className="flex-row justify-center mt-6">
            <Text className="text-slate-400 text-sm">
              {isLogin ? "New to the future self? " : "Already visualising? "}
            </Text>
            <TouchableOpacity onPress={() => { setIsLogin(!isLogin); setError(''); }}>
              <Text className="text-indigo-400 font-bold text-sm underline">
                {isLogin ? 'Generate Profile' : 'Access Profile'}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};
