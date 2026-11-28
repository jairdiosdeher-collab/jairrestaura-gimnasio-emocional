export type AppView =
  | 'inicio'
  | 'entrenamiento'
  | 'biblioteca'
  | 'mejor-yo'
  | 'regulacion'
  | 'progreso'
  | 'escuela'
  | 'acompanamiento'
  | 'privacidad';

export type EmotionFamily =
  | 'Calma y gratitud'
  | 'Alegría y conexión'
  | 'Tristeza y pérdida'
  | 'Miedo e incertidumbre'
  | 'Enojo y límites'
  | 'Vergüenza y culpa'
  | 'Complejas y cotidianas';

export interface EmotionNuance {
  word: string;
  hint: string;
}

export interface EmotionDifference {
  similarEmotion: string;
  explanation: string;
}

export interface RealisticTrigger {
  context: 'Familia' | 'Pareja' | 'Trabajo' | 'Iglesia' | 'Vida cotidiana';
  example: string;
}

export interface EmotionCard {
  id: string;
  name: string;
  family: EmotionFamily;
  isPrimaryWizardOption?: boolean;
  shortDescription: string;
  nuances: EmotionNuance[];
  relatedEmotions: string[];
  differences: EmotionDifference[];
  bodySensations: string[];
  triggers: RealisticTrigger[];
  reflectionQuestion: string;
  practicalExercise: string;
}

export type ExerciseCategory =
  | 'Respiración lenta y cómoda'
  | 'Relajación muscular sencilla'
  | 'Pausa consciente'
  | 'Escritura emocional'
  | 'Reencuadre de pensamientos'
  | 'Comunicación asertiva';

export interface RegulationExercise {
  id: string;
  title: string;
  category: ExerciseCategory;
  durationMinutes: number;
  summary: string;
  safetyNote: string;
  contextExample: string;
  type: 'breathing' | 'timer-steps' | 'writing' | 'reframing' | 'assertive';
  breathingCadence?: {
    inhaleSeconds: number;
    exhaleSeconds: number;
    pauseSeconds?: number;
    gentleCue: string;
  };
  steps: string[];
  prompts?: string[];
}

export interface SchoolLesson {
  id: string;
  order: number;
  title: string;
  readMinutes: number;
  subtitle: string;
  keyIdea: string;
  sections: {
    heading: string;
    body: string;
  }[];
  realisticExample: {
    context: string;
    scenario: string;
  };
  reflectionPrompt: string;
}

export interface BodyZone {
  id: string;
  label: string;
  description: string;
}

export interface DailyCheckIn {
  id: string;
  dateISO: string;
  moodLabel: string;
  note: string;
  createdAt: string;
}

export interface TrainingEntry {
  id: string;
  createdAt: string;
  primaryEmotionId: string;
  primaryEmotionName: string;
  nuanceWords: string[];
  bodyZones: string[];
  bodySensationNote: string;
  trigger: {
    event: string;
    thought: string;
    need: string;
    meaning: string;
  };
  chosenStrategies: string[];
  nextAction: string;
  educationalConclusion: string;
}

export interface BestSelfEntry {
  id: string;
  createdAt: string;
  situation: string;
  feeling: string;
  impulse: string;
  pauseAction: string;
  pauseMinutesUsed: number;
  bestVersionResponse: string;
  alignedValues: string[];
  reviewed: boolean;
  reviewReflection?: string;
}

export interface RegulationLog {
  id: string;
  createdAt: string;
  exerciseId: string;
  exerciseTitle: string;
  category: ExerciseCategory;
  durationSeconds: number;
  completed: boolean;
  reflectionNote?: string;
}

export interface LessonProgress {
  lessonId: string;
  completedAt: string;
  personalNote: string;
}

export interface UserSettings {
  userName: string;
  theme: 'light' | 'dark';
  countryCode: string;
}

export interface LocalBackupPayload {
  version: number;
  exportedAt: string;
  settings: UserSettings;
  checkIns: DailyCheckIn[];
  trainings: TrainingEntry[];
  bestSelfEntries: BestSelfEntry[];
  regulationLogs: RegulationLog[];
  lessonProgress: LessonProgress[];
}
