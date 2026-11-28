import {useEffect, useState} from 'react';
import {
  AppView,
  BestSelfEntry,
  DailyCheckIn,
  LessonProgress,
  RegulationLog,
  TrainingEntry,
  UserSettings,
} from './types/emotion';
import {
  clearAllLocalData,
  DEFAULT_SETTINGS,
  deleteBestSelfEntry,
  deleteRegulationLog,
  deleteTrainingEntry,
  exportAllDataAsJson,
  importBackupFromJson,
  loadAllLocalData,
  saveBestSelfEntry,
  saveDailyCheckIn,
  saveLessonProgress,
  saveRegulationLog,
  saveSettings,
  saveTrainingEntry,
} from './services/storage';
import {TopNavAndMobileBar} from './components/TopNavAndMobileBar';
import {OfflineIndicator} from './components/OfflineIndicator';
import {EmergencyModal} from './components/EmergencyModal';
import {HomeView} from './views/HomeView';
import {TrainingWizardView} from './views/TrainingWizardView';
import {LibraryView} from './views/LibraryView';
import {BestSelfView} from './views/BestSelfView';
import {RegulationView} from './views/RegulationView';
import {ProgressView} from './views/ProgressView';
import {SchoolView} from './views/SchoolView';
import {AccompanimentView} from './views/AccompanimentView';
import {PrivacyView} from './views/PrivacyView';

export default function App() {
  const [currentView, setCurrentView] = useState<AppView>('inicio');
  const [trainingInitialEmotionId, setTrainingInitialEmotionId] = useState<string | undefined>(
    undefined
  );

  const [settings, setSettings] = useState<UserSettings>(DEFAULT_SETTINGS);
  const [checkIns, setCheckIns] = useState<DailyCheckIn[]>([]);
  const [trainings, setTrainings] = useState<TrainingEntry[]>([]);
  const [bestSelfEntries, setBestSelfEntries] = useState<BestSelfEntry[]>([]);
  const [regulationLogs, setRegulationLogs] = useState<RegulationLog[]>([]);
  const [lessonProgress, setLessonProgress] = useState<LessonProgress[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);
  const [emergencyOpen, setEmergencyOpen] = useState(false);

  useEffect(() => {
    let active = true;
    loadAllLocalData().then((data) => {
      if (!active) return;
      setSettings(data.settings);
      setCheckIns(data.checkIns);
      setTrainings(data.trainings);
      setBestSelfEntries(data.bestSelfEntries);
      setRegulationLogs(data.regulationLogs);
      setLessonProgress(data.lessonProgress);
      setIsLoaded(true);
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (settings.theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [settings.theme]);

  const handleNavigate = (view: AppView) => {
    setCurrentView(view);
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  const handleStartTrainingWithEmotion = (emotionId?: string) => {
    setTrainingInitialEmotionId(emotionId);
    handleNavigate('entrenamiento');
  };

  const updateSettings = async (patch: Partial<UserSettings>) => {
    const next = {...settings, ...patch};
    setSettings(next);
    await saveSettings(next);
  };

  const handleSaveCheckIn = async (moodLabel: string, note: string) => {
    const entry: DailyCheckIn = {
      id: `chk_${Date.now()}`,
      dateISO: new Date().toISOString().slice(0, 10),
      moodLabel,
      note,
      createdAt: new Date().toISOString(),
    };
    await saveDailyCheckIn(entry);
    setCheckIns((prev) => [entry, ...prev]);
  };

  const handleSaveTraining = async (entry: TrainingEntry) => {
    await saveTrainingEntry(entry);
    setTrainings((prev) => [entry, ...prev]);
  };

  const handleDeleteTraining = async (id: string) => {
    await deleteTrainingEntry(id);
    setTrainings((prev) => prev.filter((t) => t.id !== id));
  };

  const handleSaveBestSelf = async (entry: BestSelfEntry) => {
    await saveBestSelfEntry(entry);
    setBestSelfEntries((prev) => [entry, ...prev.filter((e) => e.id !== entry.id)]);
  };

  const handleDeleteBestSelf = async (id: string) => {
    await deleteBestSelfEntry(id);
    setBestSelfEntries((prev) => prev.filter((e) => e.id !== id));
  };

  const handleSaveRegulation = async (log: RegulationLog) => {
    await saveRegulationLog(log);
    setRegulationLogs((prev) => [log, ...prev]);
  };

  const handleDeleteRegulation = async (id: string) => {
    await deleteRegulationLog(id);
    setRegulationLogs((prev) => prev.filter((l) => l.id !== id));
  };

  const handleSaveLessonProgress = async (progress: LessonProgress) => {
    await saveLessonProgress(progress);
    setLessonProgress((prev) => [
      progress,
      ...prev.filter((p) => p.lessonId !== progress.lessonId),
    ]);
  };

  const handleImportJson = async (raw: string) => {
    const restored = await importBackupFromJson(raw);
    setSettings(restored.settings);
    setCheckIns(restored.checkIns);
    setTrainings(restored.trainings);
    setBestSelfEntries(restored.bestSelfEntries);
    setRegulationLogs(restored.regulationLogs);
    setLessonProgress(restored.lessonProgress);
  };

  const handleClearAll = async () => {
    await clearAllLocalData();
    setSettings(DEFAULT_SETTINGS);
    setCheckIns([]);
    setTrainings([]);
    setBestSelfEntries([]);
    setRegulationLogs([]);
    setLessonProgress([]);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F5EE] text-[#182635] dark:bg-[#0E1722] dark:text-[#F2EFE9] transition-colors">
      <TopNavAndMobileBar
        currentView={currentView}
        onNavigate={handleNavigate}
        theme={settings.theme}
        onToggleTheme={() =>
          updateSettings({theme: settings.theme === 'light' ? 'dark' : 'light'})
        }
        onOpenEmergency={() => setEmergencyOpen(true)}
      />

      <main className="flex-1 mx-auto w-full max-w-6xl px-4 sm:px-6 pt-6 sm:pt-8 pb-20 md:pb-12">
        {!isLoaded ? (
          <div className="rounded-3xl border border-[#E2DDD0] dark:border-[#24364B] bg-white dark:bg-[#152232] p-8 text-center text-sm text-[#4A5B6B] dark:text-[#9DB0C0]">
            Cargando tu espacio de entrenamiento local...
          </div>
        ) : (
          <>
            {currentView === 'inicio' && (
              <HomeView
                userName={settings.userName}
                onUpdateUserName={(userName) => updateSettings({userName})}
                checkIns={checkIns}
                trainings={trainings}
                bestSelfEntries={bestSelfEntries}
                regulationLogs={regulationLogs}
                onSaveCheckIn={handleSaveCheckIn}
                onNavigate={handleNavigate}
                onStartTrainingWithEmotion={handleStartTrainingWithEmotion}
                onOpenEmergency={() => setEmergencyOpen(true)}
              />
            )}

            {currentView === 'entrenamiento' && (
              <TrainingWizardView
                initialEmotionId={trainingInitialEmotionId}
                onSaveTraining={handleSaveTraining}
                onFinishToProgress={() => handleNavigate('progreso')}
                onOpenRegulation={() => handleNavigate('regulacion')}
              />
            )}

            {currentView === 'biblioteca' && (
              <LibraryView onTrainWithEmotion={handleStartTrainingWithEmotion} />
            )}

            {currentView === 'mejor-yo' && (
              <BestSelfView
                entries={bestSelfEntries}
                onSaveEntry={handleSaveBestSelf}
                onDeleteEntry={handleDeleteBestSelf}
              />
            )}

            {currentView === 'regulacion' && (
              <RegulationView onLogPractice={handleSaveRegulation} />
            )}

            {currentView === 'progreso' && (
              <ProgressView
                checkIns={checkIns}
                trainings={trainings}
                bestSelfEntries={bestSelfEntries}
                regulationLogs={regulationLogs}
                onDeleteTraining={handleDeleteTraining}
                onDeleteBestSelf={handleDeleteBestSelf}
                onDeleteRegulation={handleDeleteRegulation}
                onStartTraining={() => handleStartTrainingWithEmotion()}
              />
            )}

            {currentView === 'escuela' && (
              <SchoolView
                lessonProgress={lessonProgress}
                onSaveLessonProgress={handleSaveLessonProgress}
              />
            )}

            {currentView === 'acompanamiento' && (
              <AccompanimentView onOpenEmergency={() => setEmergencyOpen(true)} />
            )}

            {currentView === 'privacidad' && (
              <PrivacyView
                countryCode={settings.countryCode}
                onChangeCountry={(countryCode) => updateSettings({countryCode})}
                onExportJson={exportAllDataAsJson}
                onImportJson={handleImportJson}
                onClearAllData={handleClearAll}
                onOpenEmergency={() => setEmergencyOpen(true)}
              />
            )}
          </>
        )}
      </main>

      <footer className="hidden md:block border-t border-[#E2DDD0] dark:border-[#24364B] bg-[#F1ECE1]/50 dark:bg-[#152232]/50 py-5">
        <div className="mx-auto max-w-6xl px-6 flex flex-wrap items-center justify-between gap-4 text-xs text-[#4A5B6B] dark:text-[#9DB0C0]">
          <span>JairRestaura – Gimnasio Emocional · Escucha · Orientación · Fe</span>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => handleNavigate('privacidad')}
              className="hover:underline underline-offset-4"
            >
              Privacidad y datos locales
            </button>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={() => setEmergencyOpen(true)}
              className="hover:underline underline-offset-4"
            >
              Ayuda profesional y líneas de crisis
            </button>
          </div>
        </div>
      </footer>

      <OfflineIndicator />

      <EmergencyModal
        isOpen={emergencyOpen}
        onClose={() => setEmergencyOpen(false)}
        countryCode={settings.countryCode}
        onChangeCountry={(countryCode) => updateSettings({countryCode})}
      />
    </div>
  );
}
