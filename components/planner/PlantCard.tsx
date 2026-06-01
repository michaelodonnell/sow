import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { PlantRecord, PlantStage } from '../../types';

const STAGE_CONFIG: Record<PlantStage, { label: string; color: string; dot: string }> = {
  seedling:  { label: 'Seedling',   color: 'text-sky-600',   dot: 'bg-sky-400' },
  growing:   { label: 'Growing',    color: 'text-leaf',      dot: 'bg-sage' },
  ready:     { label: 'Ready!',     color: 'text-amber-600', dot: 'bg-amber-400' },
  harvested: { label: 'Harvested',  color: 'text-gray-400',  dot: 'bg-gray-300' },
};

type Props = {
  plant: PlantRecord;
  onDelete: (id: string) => void;
  onStageChange: (id: string, stage: PlantStage) => void;
};

const STAGE_ORDER: PlantStage[] = ['seedling', 'growing', 'ready', 'harvested'];

export function PlantCard({ plant, onDelete, onStageChange }: Props) {
  const stage = STAGE_CONFIG[plant.stage];
  const nextStageIndex = STAGE_ORDER.indexOf(plant.stage) + 1;
  const nextStage = nextStageIndex < STAGE_ORDER.length ? STAGE_ORDER[nextStageIndex] : null;

  return (
    <View className="bg-white border border-mint rounded-2xl p-4 mb-3"
      style={{ elevation: 1, shadowColor: '#000', shadowOpacity: 0.04, shadowRadius: 4, shadowOffset: { width: 0, height: 1 } }}
    >
      <View className="flex-row justify-between items-start mb-2">
        <View className="flex-1">
          <Text className="font-semibold text-gray-800 text-base">{plant.name}</Text>
          {plant.variety ? (
            <Text className="text-muted text-xs mt-0.5">{plant.variety}</Text>
          ) : null}
        </View>
        <TouchableOpacity
          onPress={() => onDelete(plant.id)}
          className="p-1"
          hitSlop={{ top: 8, right: 8, bottom: 8, left: 8 }}
        >
          <Text className="text-gray-300 text-lg">✕</Text>
        </TouchableOpacity>
      </View>

      <View className="flex-row items-center mb-3">
        <View className={`w-2 h-2 rounded-full ${stage.dot} mr-2`} />
        <Text className={`text-sm font-medium ${stage.color}`}>{stage.label}</Text>
        <Text className="text-gray-300 mx-2">·</Text>
        <Text className="text-muted text-xs">Sown {plant.sowDate}</Text>
        {plant.location ? (
          <>
            <Text className="text-gray-300 mx-2">·</Text>
            <Text className="text-muted text-xs">{plant.location}</Text>
          </>
        ) : null}
      </View>

      {plant.notes ? (
        <Text className="text-gray-600 text-sm mb-3 italic">{plant.notes}</Text>
      ) : null}

      {nextStage && (
        <TouchableOpacity
          onPress={() => onStageChange(plant.id, nextStage)}
          className="bg-sky rounded-xl py-2 items-center"
          activeOpacity={0.7}
        >
          <Text className="text-forest text-sm font-medium">
            Mark as {STAGE_CONFIG[nextStage].label} →
          </Text>
        </TouchableOpacity>
      )}
    </View>
  );
}
