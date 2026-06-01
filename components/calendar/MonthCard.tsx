import React from 'react';
import { View, Text } from 'react-native';
import { GardenTask, TaskCategory } from '../../types';

const CATEGORY_CONFIG: Record<TaskCategory, { label: string; emoji: string; bg: string; border: string }> = {
  sow_indoors:  { label: 'Sow Indoors',  emoji: '🌱', bg: 'bg-sky',    border: 'border-mint' },
  sow_outdoors: { label: 'Sow Outdoors', emoji: '🌿', bg: 'bg-sky',    border: 'border-sage' },
  plant_out:    { label: 'Plant Out',    emoji: '🪴', bg: 'bg-sky',    border: 'border-leaf' },
  harvest:      { label: 'Harvest',      emoji: '🌾', bg: 'bg-amber-50', border: 'border-amber-200' },
  jobs:         { label: 'Jobs to Do',   emoji: '🔨', bg: 'bg-stone-50', border: 'border-stone-200' },
};

type Props = {
  task: GardenTask;
};

export function MonthCard({ task }: Props) {
  const config = CATEGORY_CONFIG[task.category];

  return (
    <View className={`${config.bg} border ${config.border} rounded-2xl p-4 mb-3`}>
      <Text className="font-semibold text-gray-800 mb-2 text-sm">
        {config.emoji} {config.label}
      </Text>
      {task.items.map((item, i) => (
        <View key={i} className="flex-row items-start mb-1">
          <Text className="text-sage mr-2 mt-0.5">•</Text>
          <Text className="text-gray-700 text-sm flex-1 leading-5">{item}</Text>
        </View>
      ))}
    </View>
  );
}
