import AsyncStorage from '@react-native-async-storage/async-storage';
import { PlantRecord, UserProfile } from '../types';

const PLANTS_KEY = '@sow:plants';
const PROFILE_KEY = '@sow:profile';

export async function getPlants(): Promise<PlantRecord[]> {
  const raw = await AsyncStorage.getItem(PLANTS_KEY);
  return raw ? (JSON.parse(raw) as PlantRecord[]) : [];
}

export async function savePlants(plants: PlantRecord[]): Promise<void> {
  await AsyncStorage.setItem(PLANTS_KEY, JSON.stringify(plants));
}

export async function addPlant(plant: PlantRecord): Promise<PlantRecord[]> {
  const plants = await getPlants();
  const updated = [plant, ...plants];
  await savePlants(updated);
  return updated;
}

export async function removePlant(id: string): Promise<PlantRecord[]> {
  const plants = await getPlants();
  const updated = plants.filter(p => p.id !== id);
  await savePlants(updated);
  return updated;
}

export async function updatePlant(updated: PlantRecord): Promise<PlantRecord[]> {
  const plants = await getPlants();
  const list = plants.map(p => (p.id === updated.id ? updated : p));
  await savePlants(list);
  return list;
}

export async function getProfile(): Promise<UserProfile | null> {
  const raw = await AsyncStorage.getItem(PROFILE_KEY);
  return raw ? (JSON.parse(raw) as UserProfile) : null;
}

export async function saveProfile(profile: UserProfile): Promise<void> {
  await AsyncStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
}
