import {
  BestSelfEntry,
  DailyCheckIn,
  LessonProgress,
  LocalBackupPayload,
  RegulationLog,
  TrainingEntry,
  UserSettings,
} from '../types/emotion';

const DB_NAME = 'jairrestaura_gimnasio_emocional';
const DB_VERSION = 1;
const LS_FALLBACK_KEY = 'jairrestaura_local_backup_v1';

const STORES = {
  settings: 'settings',
  checkIns: 'checkIns',
  trainings: 'trainings',
  bestSelfEntries: 'bestSelfEntries',
  regulationLogs: 'regulationLogs',
  lessonProgress: 'lessonProgress',
} as const;

export const DEFAULT_SETTINGS: UserSettings = {
  userName: '',
  theme: 'light',
  countryCode: 'CO',
};

function openDatabase(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      reject(new Error('IndexedDB not available'));
      return;
    }
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORES.settings)) {
        db.createObjectStore(STORES.settings, {keyPath: 'key'});
      }
      if (!db.objectStoreNames.contains(STORES.checkIns)) {
        db.createObjectStore(STORES.checkIns, {keyPath: 'id'});
      }
      if (!db.objectStoreNames.contains(STORES.trainings)) {
        db.createObjectStore(STORES.trainings, {keyPath: 'id'});
      }
      if (!db.objectStoreNames.contains(STORES.bestSelfEntries)) {
        db.createObjectStore(STORES.bestSelfEntries, {keyPath: 'id'});
      }
      if (!db.objectStoreNames.contains(STORES.regulationLogs)) {
        db.createObjectStore(STORES.regulationLogs, {keyPath: 'id'});
      }
      if (!db.objectStoreNames.contains(STORES.lessonProgress)) {
        db.createObjectStore(STORES.lessonProgress, {keyPath: 'lessonId'});
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

function readFallback(): LocalBackupPayload {
  try {
    const raw = localStorage.getItem(LS_FALLBACK_KEY);
    if (raw) {
      return JSON.parse(raw) as LocalBackupPayload;
    }
  } catch {
    // Ignore storage access errors
  }
  return {
    version: 1,
    exportedAt: new Date().toISOString(),
    settings: DEFAULT_SETTINGS,
    checkIns: [],
    trainings: [],
    bestSelfEntries: [],
    regulationLogs: [],
    lessonProgress: [],
  };
}

function writeFallback(payload: LocalBackupPayload): void {
  try {
    localStorage.setItem(LS_FALLBACK_KEY, JSON.stringify(payload));
  } catch {
    // Ignore storage quota errors
  }
}

async function getAllFromStore<T>(storeName: string): Promise<T[]> {
  const db = await openDatabase();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(storeName, 'readonly');
    const store = tx.objectStore(storeName);
    const req = store.getAll();
    req.onsuccess = () => resolve(req.result as T[]);
    req.onerror = () => reject(req.error);
  });
}

async function putInStore<T>(storeName: string, value: T): Promise<void> {
  const db = await openDatabase();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(storeName, 'readwrite');
    const store = tx.objectStore(storeName);
    const req = store.put(value);
    req.onsuccess = () => resolve();
    req.onerror = () => reject(req.error);
  });
}

async function deleteFromStore(storeName: string, key: string): Promise<void> {
  const db = await openDatabase();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(storeName, 'readwrite');
    const store = tx.objectStore(storeName);
    const req = store.delete(key);
    req.onsuccess = () => resolve();
    req.onerror = () => reject(req.error);
  });
}

async function clearStore(storeName: string): Promise<void> {
  const db = await openDatabase();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(storeName, 'readwrite');
    const store = tx.objectStore(storeName);
    const req = store.clear();
    req.onsuccess = () => resolve();
    req.onerror = () => reject(req.error);
  });
}

export interface AppLocalState {
  settings: UserSettings;
  checkIns: DailyCheckIn[];
  trainings: TrainingEntry[];
  bestSelfEntries: BestSelfEntry[];
  regulationLogs: RegulationLog[];
  lessonProgress: LessonProgress[];
}

export async function loadAllLocalData(): Promise<AppLocalState> {
  try {
    const [settingsRows, checkIns, trainings, bestSelfEntries, regulationLogs, lessonProgress] =
      await Promise.all([
        getAllFromStore<{key: string; value: UserSettings}>(STORES.settings),
        getAllFromStore<DailyCheckIn>(STORES.checkIns),
        getAllFromStore<TrainingEntry>(STORES.trainings),
        getAllFromStore<BestSelfEntry>(STORES.bestSelfEntries),
        getAllFromStore<RegulationLog>(STORES.regulationLogs),
        getAllFromStore<LessonProgress>(STORES.lessonProgress),
      ]);

    const userSettingsRow = settingsRows.find((r) => r.key === 'user_settings');
    const fallback = readFallback();
    const settings = userSettingsRow ? userSettingsRow.value : fallback.settings;

    const sortByDateDesc = <T extends {createdAt: string}>(items: T[]) =>
      [...items].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

    return {
      settings,
      checkIns: sortByDateDesc(checkIns),
      trainings: sortByDateDesc(trainings),
      bestSelfEntries: sortByDateDesc(bestSelfEntries),
      regulationLogs: sortByDateDesc(regulationLogs),
      lessonProgress,
    };
  } catch {
    const fb = readFallback();
    return {
      settings: fb.settings || DEFAULT_SETTINGS,
      checkIns: fb.checkIns || [],
      trainings: fb.trainings || [],
      bestSelfEntries: fb.bestSelfEntries || [],
      regulationLogs: fb.regulationLogs || [],
      lessonProgress: fb.lessonProgress || [],
    };
  }
}

async function syncFallbackSnapshot(): Promise<void> {
  try {
    const state = await loadAllLocalData();
    writeFallback({
      version: 1,
      exportedAt: new Date().toISOString(),
      ...state,
    });
  } catch {
    // No-op
  }
}

export async function saveSettings(settings: UserSettings): Promise<void> {
  try {
    await putInStore(STORES.settings, {key: 'user_settings', value: settings});
    await syncFallbackSnapshot();
  } catch {
    const fb = readFallback();
    fb.settings = settings;
    writeFallback(fb);
  }
}

export async function saveDailyCheckIn(entry: DailyCheckIn): Promise<void> {
  try {
    await putInStore(STORES.checkIns, entry);
    await syncFallbackSnapshot();
  } catch {
    const fb = readFallback();
    fb.checkIns = [entry, ...fb.checkIns.filter((c) => c.id !== entry.id)];
    writeFallback(fb);
  }
}

export async function saveTrainingEntry(entry: TrainingEntry): Promise<void> {
  try {
    await putInStore(STORES.trainings, entry);
    await syncFallbackSnapshot();
  } catch {
    const fb = readFallback();
    fb.trainings = [entry, ...fb.trainings.filter((t) => t.id !== entry.id)];
    writeFallback(fb);
  }
}

export async function deleteTrainingEntry(id: string): Promise<void> {
  try {
    await deleteFromStore(STORES.trainings, id);
    await syncFallbackSnapshot();
  } catch {
    const fb = readFallback();
    fb.trainings = fb.trainings.filter((t) => t.id !== id);
    writeFallback(fb);
  }
}

export async function saveBestSelfEntry(entry: BestSelfEntry): Promise<void> {
  try {
    await putInStore(STORES.bestSelfEntries, entry);
    await syncFallbackSnapshot();
  } catch {
    const fb = readFallback();
    fb.bestSelfEntries = [entry, ...fb.bestSelfEntries.filter((e) => e.id !== entry.id)];
    writeFallback(fb);
  }
}

export async function deleteBestSelfEntry(id: string): Promise<void> {
  try {
    await deleteFromStore(STORES.bestSelfEntries, id);
    await syncFallbackSnapshot();
  } catch {
    const fb = readFallback();
    fb.bestSelfEntries = fb.bestSelfEntries.filter((e) => e.id !== id);
    writeFallback(fb);
  }
}

export async function saveRegulationLog(log: RegulationLog): Promise<void> {
  try {
    await putInStore(STORES.regulationLogs, log);
    await syncFallbackSnapshot();
  } catch {
    const fb = readFallback();
    fb.regulationLogs = [log, ...fb.regulationLogs.filter((l) => l.id !== log.id)];
    writeFallback(fb);
  }
}

export async function deleteRegulationLog(id: string): Promise<void> {
  try {
    await deleteFromStore(STORES.regulationLogs, id);
    await syncFallbackSnapshot();
  } catch {
    const fb = readFallback();
    fb.regulationLogs = fb.regulationLogs.filter((l) => l.id !== id);
    writeFallback(fb);
  }
}

export async function saveLessonProgress(progress: LessonProgress): Promise<void> {
  try {
    await putInStore(STORES.lessonProgress, progress);
    await syncFallbackSnapshot();
  } catch {
    const fb = readFallback();
    fb.lessonProgress = [
      progress,
      ...fb.lessonProgress.filter((l) => l.lessonId !== progress.lessonId),
    ];
    writeFallback(fb);
  }
}

export async function exportAllDataAsJson(): Promise<string> {
  const state = await loadAllLocalData();
  const payload: LocalBackupPayload = {
    version: 1,
    exportedAt: new Date().toISOString(),
    ...state,
  };
  return JSON.stringify(payload, null, 2);
}

export async function importBackupFromJson(rawJson: string): Promise<AppLocalState> {
  const parsed = JSON.parse(rawJson) as Partial<LocalBackupPayload>;
  if (!parsed || typeof parsed !== 'object') {
    throw new Error('Archivo de respaldo no válido.');
  }

  const nextSettings: UserSettings = {
    ...DEFAULT_SETTINGS,
    ...(parsed.settings || {}),
  };

  await clearAllLocalData();

  await saveSettings(nextSettings);
  if (Array.isArray(parsed.checkIns)) {
    for (const c of parsed.checkIns) await saveDailyCheckIn(c);
  }
  if (Array.isArray(parsed.trainings)) {
    for (const t of parsed.trainings) await saveTrainingEntry(t);
  }
  if (Array.isArray(parsed.bestSelfEntries)) {
    for (const b of parsed.bestSelfEntries) await saveBestSelfEntry(b);
  }
  if (Array.isArray(parsed.regulationLogs)) {
    for (const r of parsed.regulationLogs) await saveRegulationLog(r);
  }
  if (Array.isArray(parsed.lessonProgress)) {
    for (const l of parsed.lessonProgress) await saveLessonProgress(l);
  }

  return loadAllLocalData();
}

export async function clearAllLocalData(): Promise<void> {
  try {
    await Promise.all([
      clearStore(STORES.settings),
      clearStore(STORES.checkIns),
      clearStore(STORES.trainings),
      clearStore(STORES.bestSelfEntries),
      clearStore(STORES.regulationLogs),
      clearStore(STORES.lessonProgress),
    ]);
  } catch {
    // Ignore IndexedDB clear failure
  }
  try {
    localStorage.removeItem(LS_FALLBACK_KEY);
  } catch {
    // Ignore localStorage failure
  }
}
