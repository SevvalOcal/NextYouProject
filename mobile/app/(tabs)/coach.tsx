import React, { useState, useRef, useEffect } from 'react';
import { View, Text, ScrollView, TextInput, TouchableOpacity, KeyboardAvoidingView, Platform } from 'react-native';
import { useApp } from '../../context/AppContext';
import { Send, Sparkles, Brain } from 'lucide-react-native';

export default function CoachScreen() {
  const { chatHistory, sendMessageToCoach, simulation } = useApp();
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollViewRef = useRef<ScrollView>(null);

  // Scroll to bottom when history changes
  useEffect(() => {
    scrollViewRef.current?.scrollToEnd({ animated: true });
  }, [chatHistory, isTyping]);

  // Simulate typing indicator
  useEffect(() => {
    if (chatHistory.length > 0) {
      const lastMsg = chatHistory[chatHistory.length - 1];
      if (lastMsg.sender === 'user') {
        setIsTyping(true);
        const timer = setTimeout(() => {
          setIsTyping(false);
        }, 1000);
        return () => clearTimeout(timer);
      }
    }
  }, [chatHistory]);

  const handleSend = () => {
    if (!input.trim()) return;
    sendMessageToCoach(input.trim());
    setInput('');
  };

  const handlePresetClick = (question: string) => {
    sendMessageToCoach(question);
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 80}
      className="flex-1 bg-[#07080d]"
    >
      {/* Top Coach Info Panel */}
      <View className="bg-[#0f111c]/80 border-b border-white/10 p-4 flex-row items-center justify-between">
        <View className="flex-row items-center space-x-3">
          <View className="w-9 h-9 bg-indigo-600/20 border border-indigo-500/30 rounded-xl justify-center items-center mr-3">
            <Brain size={18} color="#6366f1" />
          </View>
          <View>
            <Text className="text-white font-bold text-sm">NextYou Coach</Text>
            <View className="flex-row items-center space-x-1.5 mt-0.5">
              <View className="w-1.5 h-1.5 rounded-full bg-emerald-500 mr-1" />
              <Text className="text-emerald-500 text-[10px] font-bold uppercase tracking-wider">
                Online & Analyzing
              </Text>
            </View>
          </View>
        </View>

        {simulation && (
          <View className="bg-slate-950/60 px-3 py-1.5 rounded-xl border border-white/5 items-end">
            <Text className="text-[8px] text-slate-500 uppercase font-bold">Future Score</Text>
            <Text className="text-indigo-400 text-xs font-black">{simulation.score}/100</Text>
          </View>
        )}
      </View>

      {/* Message Chat List */}
      <ScrollView
        ref={scrollViewRef}
        className="flex-1 px-4 py-3"
        contentContainerStyle={{ paddingBottom: 15 }}
      >
        {chatHistory.map((msg) => {
          const isUser = msg.sender === 'user';
          return (
            <View
              key={msg.id}
              className={`mb-4 max-w-[80%] rounded-2xl p-4 ${isUser ? 'bg-indigo-600 self-end rounded-tr-none' : 'bg-slate-900 border border-white/10 self-start rounded-tl-none'}`}
            >
              <Text className="text-white text-sm leading-5">{msg.text}</Text>
              <Text className={`text-[9px] text-right mt-1.5 ${isUser ? 'text-white/60' : 'text-slate-500'}`}>
                {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </Text>
            </View>
          );
        })}

        {isTyping && (
          <View className="bg-slate-900 border border-white/10 self-start rounded-2xl rounded-tl-none p-4 max-w-[80%] mb-4 flex-row space-x-1.5 items-center">
            <View className="w-2.5 h-2.5 rounded-full bg-indigo-500 opacity-60 animate-pulse" />
            <Text className="text-indigo-400 text-xs font-semibold">Coach is typing...</Text>
          </View>
        )}
      </ScrollView>

      {/* Preset Suggestions Row */}
      <View className="border-t border-white/5 bg-slate-950/20 py-2.5">
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: 12 }}
        >
          <TouchableOpacity
            onPress={() => handlePresetClick('How can I improve my overall habits?')}
            className="bg-slate-900 border border-white/10 py-1.5 px-3 rounded-full mr-2"
          >
            <Text className="text-slate-300 text-xs font-medium">How can I improve?</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => handlePresetClick('How can I increase my discipline score?')}
            className="bg-slate-900 border border-white/10 py-1.5 px-3 rounded-full mr-2"
          >
            <Text className="text-slate-300 text-xs font-medium">Increase discipline</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => handlePresetClick('Why is my Future Score low right now?')}
            className="bg-slate-900 border border-white/10 py-1.5 px-3 rounded-full mr-2"
          >
            <Text className="text-slate-300 text-xs font-medium">Why is my score low?</Text>
          </TouchableOpacity>
        </ScrollView>
      </View>

      {/* Input Box Row */}
      <View className="border-t border-white/10 bg-[#0a0b12] p-4 flex-row items-center space-x-3">
        <TextInput
          placeholder="Ask about sleep, work, or screen cycles..."
          placeholderTextColor="#475569"
          value={input}
          onChangeText={setInput}
          className="flex-1 bg-[#07080d] border border-white/10 rounded-xl px-4 py-3 text-white text-sm"
          editable={!isTyping}
        />
        <TouchableOpacity
          onPress={handleSend}
          disabled={!input.trim() || isTyping}
          className={`w-11 h-11 bg-indigo-600 rounded-xl justify-center items-center shadow-lg shadow-indigo-600/30 ${!input.trim() || isTyping ? 'opacity-50' : ''}`}
        >
          <Send size={16} color="#ffffff" />
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}
