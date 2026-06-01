import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Modal,
  TextInput,
  Pressable,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { PlantCard } from '../../components/planner/PlantCard';
import { PlantRecord, PlantStage } from '../../types';
import { getPlants, addPlant, removePlant, updatePlant } from '../../lib/storage';
import { Colors } from '../../constants/colors';

function today() {
  return new Date().toLocaleDateString('en-IE', { day: 'numeric', month: 'short', year: 'numeric' });
}

let idCounter = 0;
function newId() {
  return `plant_${++idCounter}_${Date.now()}`;
}

type FormState = {
  name: string;
  variety: string;
  location: string;
  notes: string;
};

export default function PlannerScreen() {
  const [plants, setPlants] = useState<PlantRecord[]>([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [form, setForm] = useState<FormState>({ name: '', variety: '', location: '', notes: '' });

  useEffect(() => {
    getPlants().then(setPlants);
  }, []);

  const handleAdd = useCallback(async () => {
    if (!form.name.trim()) return;
    const plant: PlantRecord = {
      id: newId(),
      name: form.name.trim(),
      variety: form.variety.trim() || undefined,
      sowDate: today(),
      stage: 'seedling',
      location: form.location.trim(),
      notes: form.notes.trim(),
    };
    const updated = await addPlant(plant);
    setPlants(updated);
    setForm({ name: '', variety: '', location: '', notes: '' });
    setModalVisible(false);
  }, [form]);

  const handleDelete = useCallback(async (id: string) => {
    const updated = await removePlant(id);
    setPlants(updated);
  }, []);

  const handleStageChange = useCallback(async (id: string, stage: PlantStage) => {
    const plant = plants.find(p => p.id === id);
    if (!plant) return;
    const updated = await updatePlant({ ...plant, stage });
    setPlants(updated);
  }, [plants]);

  const active = plants.filter(p => p.stage !== 'harvested');
  const harvested = plants.filter(p => p.stage === 'harvested');

  return (
    <SafeAreaView className="flex-1 bg-cream" edges={['top']}>
      {/* Header */}
      <View className="px-5 pt-3 pb-2 border-b border-mint bg-cream flex-row justify-between items-center">
        <View>
          <Text className="text-forest font-bold text-xl">My Garden</Text>
          <Text className="text-muted text-xs">{active.length} plant{active.length !== 1 ? 's' : ''} growing</Text>
        </View>
        <TouchableOpacity
          onPress={() => setModalVisible(true)}
          className="bg-forest rounded-full w-10 h-10 items-center justify-center"
          activeOpacity={0.8}
        >
          <Text className="text-white text-2xl font-light leading-none">+</Text>
        </TouchableOpacity>
      </View>

      <ScrollView className="flex-1 px-4 pt-4" showsVerticalScrollIndicator={false}>
        {active.length === 0 && harvested.length === 0 ? (
          <View className="items-center py-16">
            <Text className="text-5xl mb-4">🌱</Text>
            <Text className="text-forest font-semibold text-lg mb-2">Nothing growing yet</Text>
            <Text className="text-muted text-sm text-center px-8">
              Tap + to add your first plant and track it from seedling to harvest.
            </Text>
          </View>
        ) : (
          <>
            {active.map(p => (
              <PlantCard key={p.id} plant={p} onDelete={handleDelete} onStageChange={handleStageChange} />
            ))}

            {harvested.length > 0 && (
              <>
                <Text className="text-muted text-xs font-semibold uppercase tracking-wider mb-3 mt-2">
                  Harvested
                </Text>
                {harvested.map(p => (
                  <PlantCard key={p.id} plant={p} onDelete={handleDelete} onStageChange={handleStageChange} />
                ))}
              </>
            )}
            <View className="h-8" />
          </>
        )}
      </ScrollView>

      {/* Add plant modal */}
      <Modal visible={modalVisible} animationType="slide" presentationStyle="pageSheet" onRequestClose={() => setModalVisible(false)}>
        <KeyboardAvoidingView
          className="flex-1 bg-cream"
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        >
          <SafeAreaView className="flex-1" edges={['top']}>
            <View className="flex-row justify-between items-center px-5 py-4 border-b border-mint">
              <Text className="text-forest font-bold text-lg">Add Plant</Text>
              <Pressable onPress={() => setModalVisible(false)} hitSlop={12}>
                <Text className="text-muted text-base">Cancel</Text>
              </Pressable>
            </View>

            <ScrollView className="flex-1 px-5 pt-5" keyboardShouldPersistTaps="handled">
              <Field label="Plant name *" placeholder="e.g. Potato, Courgette, Kale">
                <TextInput
                  className="bg-white border border-mint rounded-xl px-4 py-3 text-base text-gray-800"
                  value={form.name}
                  onChangeText={t => setForm(f => ({ ...f, name: t }))}
                  placeholder="e.g. Potato, Courgette, Kale"
                  placeholderTextColor={Colors.muted}
                  autoFocus
                />
              </Field>

              <Field label="Variety (optional)" placeholder="">
                <TextInput
                  className="bg-white border border-mint rounded-xl px-4 py-3 text-base text-gray-800"
                  value={form.variety}
                  onChangeText={t => setForm(f => ({ ...f, variety: t }))}
                  placeholder="e.g. Sarpo Mira, Black Krim"
                  placeholderTextColor={Colors.muted}
                />
              </Field>

              <Field label="Location in garden" placeholder="">
                <TextInput
                  className="bg-white border border-mint rounded-xl px-4 py-3 text-base text-gray-800"
                  value={form.location}
                  onChangeText={t => setForm(f => ({ ...f, location: t }))}
                  placeholder="e.g. Raised bed 2, Greenhouse"
                  placeholderTextColor={Colors.muted}
                />
              </Field>

              <Field label="Notes" placeholder="">
                <TextInput
                  className="bg-white border border-mint rounded-xl px-4 py-3 text-base text-gray-800"
                  value={form.notes}
                  onChangeText={t => setForm(f => ({ ...f, notes: t }))}
                  placeholder="Any notes about this planting…"
                  placeholderTextColor={Colors.muted}
                  multiline
                  numberOfLines={3}
                />
              </Field>

              <TouchableOpacity
                onPress={handleAdd}
                disabled={!form.name.trim()}
                className={`rounded-2xl py-4 items-center mt-4 mb-8 ${form.name.trim() ? 'bg-forest' : 'bg-mint'}`}
                activeOpacity={0.8}
              >
                <Text className="text-white font-semibold text-base">Add to My Garden</Text>
              </TouchableOpacity>
            </ScrollView>
          </SafeAreaView>
        </KeyboardAvoidingView>
      </Modal>
    </SafeAreaView>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode; placeholder?: string }) {
  return (
    <View className="mb-4">
      <Text className="text-gray-700 text-sm font-medium mb-1.5">{label}</Text>
      {children}
    </View>
  );
}
