import React from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';

const PROMPTS = [
  "What should I do in my garden this week?",
  "I have a pest or disease problem",
  "What can I sow right now?",
  "How do I deal with slugs organically?",
  "My plant looks sick — help!",
  "When do I plant potatoes in Ireland?",
];

type Props = {
  onSelect: (prompt: string) => void;
};

export function QuickPrompts({ onSelect }: Props) {
  return (
    <View className="py-4">
      <Text className="text-center text-forest font-bold text-2xl mb-1">🌱 Sow</Text>
      <Text className="text-center text-muted text-sm mb-6 px-8">
        Your Irish garden companion. Ask me anything about growing food in Ireland.
      </Text>
      <Text className="text-xs font-semibold text-muted uppercase tracking-wider px-4 mb-3">
        Quick questions
      </Text>
      <ScrollView
        horizontal={false}
        showsVerticalScrollIndicator={false}
      >
        <View className="flex-row flex-wrap px-3 gap-2">
          {PROMPTS.map(prompt => (
            <TouchableOpacity
              key={prompt}
              onPress={() => onSelect(prompt)}
              className="bg-white border border-mint rounded-full px-4 py-2"
              activeOpacity={0.7}
            >
              <Text className="text-forest text-sm">{prompt}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}
