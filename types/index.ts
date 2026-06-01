export type MessageRole = 'user' | 'assistant';

export type ChatMessage = {
  id: string;
  role: MessageRole;
  content: string;
  createdAt: number;
};

export type PlantStage = 'seedling' | 'growing' | 'ready' | 'harvested';

export type PlantRecord = {
  id: string;
  name: string;
  variety?: string;
  sowDate: string;
  stage: PlantStage;
  location: string;
  notes: string;
};

export type GardenType = 'raised_beds' | 'allotment' | 'back_garden' | 'tunnel_house' | 'pots';
export type ExperienceLevel = 'beginner' | 'intermediate' | 'experienced';

export type UserProfile = {
  county: string;
  gardenType: GardenType;
  experience: ExperienceLevel;
};

export type TaskCategory =
  | 'sow_indoors'
  | 'sow_outdoors'
  | 'plant_out'
  | 'harvest'
  | 'jobs';

export type GardenTask = {
  category: TaskCategory;
  items: string[];
};

export type MonthData = {
  month: number; // 1-12
  name: string;
  shortName: string;
  weatherNote: string;
  tasks: GardenTask[];
  tip: string;
};
