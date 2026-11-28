import React, {useMemo, useState} from 'react';
import {
  ArrowRight,
  BookOpen,
  Check,
  Compass,
  Edit3,
  HeartHandshake,
  History,
  ShieldCheck,
  Sparkles,
  Wind,
} from 'lucide-react';
import {
  AppView,
  BestSelfEntry,
  DailyCheckIn,
  RegulationLog,
  TrainingEntry,
} from '../types/emotion';
import {EMOTIONS_LIBRARY} from '../data/emotions';
import {REGULATION_EXERCISES} from '../data/exercises';

interface HomeViewProps {
  userName: string;
  onUpdateUserName: (name: string) => void;
  checkIns: DailyCheckIn[];
  trainings: TrainingEntry[];
  bestSelfEntries: BestSelfEntry[];
  regulationLogs: RegulationLog[];
  onSaveCheckIn: (moodLabel: string, note: string) => Promise<void>;
  onNavigate: (view: AppView) => void;
  onStartTrainingWithEmotion: (emotionId?: string) => void;
  onOpenEmergency: () => void;
}

const DAILY_MOOD_OPTIONS = [
  'Sereno',
  'Agradecido',
  'Cansado',
  'Inquieto',
  'Triste',
  'Frustrado',
  'Esperanzado',
  'Abrumado',
];

export const HomeView: React.FC<HomeViewProps> = ({
  userName,
  onUpdateUserName,
  checkIns,
  trainings,
  bestSelfEntries,
  regulationLogs,
  onSaveCheckIn,
  onNavigate,
  onStartTrainingWithEmotion,
  onOpenEmergency,
}) => {
  const [editingName, setEditingName] = useState(false);
  const [nameDraft, setNameDraft] = useState(userName);
  const [selectedMood, setSelectedMood] = useState('');
  const [moodNote, setMoodNote] = useState('');
  const [checkInError, setCheckInError] = useState('');
  const [checkInSaved, setCheckInSaved] = useState(false);
  const [heroImageError, setHeroImageError] = useState(false);

  const todayISO = new Date().toISOString().slice(0, 10);
  const todayCheckIn = checkIns.find((c) => c.dateISO === todayISO);

  const greetingTime = useMemo(() => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Buenos días';
    if (hour < 19) return 'Buenas tardes';
    return 'Buenas noches';
  }, []);

  const weeklyStats = useMemo(() => {
    const sevenDaysAgo = Date.now() - 7 * 24 * 60 * 60 * 1000;
    const weekTrainings = trainings.filter(
      (t) => new Date(t.createdAt).getTime() >= sevenDaysAgo
    );
    const weekRegulations = regulationLogs.filter(
      (r) => new Date(r.createdAt).getTime() >= sevenDaysAgo
    );
    const weekBestSelf = bestSelfEntries.filter(
      (b) => new Date(b.createdAt).getTime() >= sevenDaysAgo
    );
    const uniqueEmotions = new Set(weekTrainings.map((t) => t.primaryEmotionName)).size;

    return {
      trainingsCount: weekTrainings.length,
      regulationsCount: weekRegulations.length,
      bestSelfCount: weekBestSelf.length,
      uniqueEmotions,
    };
  }, [trainings, regulationLogs, bestSelfEntries]);

  const dailyRecommendation = useMemo(() => {
    const dayIndex = new Date().getDate();
    const recommendedEmotion = EMOTIONS_LIBRARY[dayIndex % EMOTIONS_LIBRARY.length];
    const recommendedExercise = REGULATION_EXERCISES[dayIndex % REGULATION_EXERCISES.length];
    return {
      emotion: recommendedEmotion,
      exercise: recommendedExercise,
    };
  }, []);

  const handleSaveName = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateUserName(nameDraft.trim());
    setEditingName(false);
  };

  const handleCheckInSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setCheckInError('');
    if (!selectedMood) {
      setCheckInError('Elige una palabra que describa cómo llegas hoy.');
      return;
    }
    await onSaveCheckIn(selectedMood, moodNote.trim());
    setCheckInSaved(true);
    setMoodNote('');
    setTimeout(() => setCheckInSaved(false), 3500);
  };

  return (
    <div className="space-y-10 pb-6">
      {/* Portada Principal: Identidad Evangélica, Cristocéntrica y Pentecostal */}
      <section
        aria-label="Portada principal JairRestaura Gimnasio Emocional"
        className="relative overflow-hidden rounded-3xl border border-[#D4CEC1] dark:border-[#24364B] bg-[#102235] min-h-[470px] sm:min-h-[520px] flex flex-col justify-between shadow-sm"
      >
        {/* Background Cinematic Image */}
        {!heroImageError ? (
          <img
            src="/src/assets/images/hero_amanecer_biblia_1795907367104.jpg"
            alt="Amanecer dorado sobre montañas verdes con una Biblia abierta sobre una mesa de madera y luz cálida descendiendo del cielo"
            referrerPolicy="no-referrer"
            onError={() => setHeroImageError(true)}
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
        ) : (
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-br from-[#132940] via-[#1E3F5E] to-[#9A7234]"
          />
        )}

        {/* Measured Contrast Scrim for WCAG AA Legibility in Day & Night Mode */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#0B1927]/85 via-[#102438]/72 to-[#0B1927]/88 lg:bg-gradient-to-r lg:from-[#0B1927]/92 lg:via-[#102438]/74 lg:to-[#102438]/28"
        />

        {/* Foreground Content */}
        <div className="relative z-10 p-6 sm:p-10 lg:p-12 flex flex-col justify-between flex-1 gap-8">
          {/* Top Ministry Identity & Optional Greeting */}
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-white/15">
            <div className="text-xs tracking-wide text-[#F4E6C8]">
              <span className="font-semibold">Pastor Jair Hernández</span>
              <span aria-hidden="true" className="mx-2 text-white/50">·</span>
              <span className="text-[#E7EFEA]">ESCUCHA · ORIENTACIÓN · FE</span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {!editingName ? (
                <>
                  <p className="text-xs sm:text-sm font-medium text-[#E7EFEA]">
                    {greetingTime}
                    {userName ? `, ${userName}` : ''}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setNameDraft(userName);
                      setEditingName(true);
                    }}
                    className="inline-flex items-center gap-1 text-xs text-[#D5E1EB] hover:text-white underline underline-offset-4 min-h-[32px]"
                  >
                    <Edit3 className="w-3 h-3" />
                    <span>{userName ? 'Cambiar nombre' : 'Personalizar saludo'}</span>
                  </button>
                </>
              ) : (
                <form onSubmit={handleSaveName} className="flex flex-wrap items-center gap-2">
                  <input
                    type="text"
                    value={nameDraft}
                    onChange={(e) => setNameDraft(e.target.value)}
                    placeholder="Tu nombre (opcional)"
                    maxLength={40}
                    className="rounded-xl border border-white/25 bg-[#0E1E2E]/90 px-3 py-1.5 text-xs text-white placeholder:text-white/50"
                  />
                  <button
                    type="submit"
                    className="rounded-xl bg-[#F4E6C8] px-3 py-1.5 text-xs font-semibold text-[#132538] min-h-[34px]"
                  >
                    Guardar
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditingName(false)}
                    className="rounded-xl px-2.5 py-1.5 text-xs text-[#D5E1EB] min-h-[34px]"
                  >
                    Cancelar
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Center-Left Spiritual & Emotional Identity */}
          <div className="max-w-2xl space-y-5">
            <div>
              <p className="text-xs sm:text-sm font-semibold tracking-[0.16em] text-[#F4E6C8]">
                JAIRRESTAURA · GIMNASIO EMOCIONAL
              </p>
              <h1 className="mt-2.5 font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold tracking-tight text-[#FAF7F0] text-balance leading-[1.15]">
                “Renovando la mente, restaurando el corazón.”
              </h1>
            </div>

            {/* Principal Scripture Card */}
            <div className="rounded-2xl border border-white/18 bg-[#0B1927]/58 backdrop-blur-xs p-4 sm:p-5 max-w-xl">
              <p className="font-display text-base sm:text-lg text-[#FAF7F0] leading-relaxed">
                “Transformaos por medio de la renovación de vuestro entendimiento.”
              </p>
              <p className="mt-1.5 text-xs font-semibold tracking-wide text-[#F4E6C8]">
                Romanos 12:2
              </p>
            </div>

            <p className="text-sm sm:text-base text-[#E6ECEF] leading-relaxed max-w-xl">
              “En la presencia de Dios encontramos paz, dirección y nuevas fuerzas.”
            </p>
          </div>

          {/* Primary & Secondary Action Buttons */}
          <div className="pt-2 flex flex-col sm:flex-row sm:items-center gap-3.5">
            <button
              type="button"
              onClick={() => onStartTrainingWithEmotion()}
              className="inline-flex items-center justify-center gap-2.5 rounded-2xl bg-[#F4E6C8] px-6 py-3.5 min-h-[48px] text-xs sm:text-sm font-semibold tracking-wide text-[#132538] hover:bg-white transition-colors whitespace-nowrap shrink-0 shadow-sm"
            >
              <Compass className="w-4 h-4 shrink-0" />
              <span>COMENZAR MI ENTRENAMIENTO</span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </button>

            <button
              type="button"
              onClick={() => onNavigate('acompanamiento')}
              className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/35 bg-[#0E1E2E]/65 backdrop-blur-xs px-6 py-3.5 min-h-[48px] text-xs sm:text-sm font-semibold tracking-wide text-[#FAF7F0] hover:bg-[#173049]/85 transition-colors whitespace-nowrap shrink-0"
            >
              <BookOpen className="w-4 h-4 text-[#F4E6C8] shrink-0" />
              <span>ENTRENAR CON LA PALABRA</span>
            </button>
          </div>
        </div>
      </section>

      {/* Check-in: ¿Cómo estoy hoy? + Progreso Semanal */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 rounded-3xl border border-[#E2DDD0] dark:border-[#24364B] bg-white dark:bg-[#152232] p-6 sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-display text-2xl font-semibold text-[#182635] dark:text-[#F2EFE9]">
              ¿Cómo estoy hoy?
            </h2>
            {todayCheckIn && (
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#4B7562] dark:text-[#6BA189]">
                <Check className="w-3.5 h-3.5" />
                <span>Registrado hoy: {todayCheckIn.moodLabel}</span>
              </span>
            )}
          </div>
          <p className="mt-1.5 text-sm text-[#4A5B6B] dark:text-[#9DB0C0]">
            Tómate treinta segundos para hacer un chequeo honesto. Se guarda solo en este dispositivo.
          </p>

          <form onSubmit={handleCheckInSubmit} className="mt-5 space-y-4">
            <div className="flex flex-wrap gap-2">
              {DAILY_MOOD_OPTIONS.map((mood) => {
                const active = selectedMood === mood;
                return (
                  <button
                    key={mood}
                    type="button"
                    onClick={() => {
                      setSelectedMood(mood);
                      setCheckInError('');
                    }}
                    aria-pressed={active}
                    className={`rounded-xl px-3.5 py-2 min-h-[42px] text-sm font-medium border transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-[#1D3B58] dark:bg-[#29537A] text-white border-[#1D3B58] dark:border-[#29537A]'
                        : 'bg-[#F8F5EE] dark:bg-[#0E1722] text-[#182635] dark:text-[#F2EFE9] border-[#E2DDD0] dark:border-[#24364B] hover:border-[#4B7562]'
                    }`}
                  >
                    {mood}
                  </button>
                );
              })}
            </div>

            <div>
              <label
                htmlFor="daily-mood-note"
                className="block text-xs font-medium text-[#4A5B6B] dark:text-[#9DB0C0] mb-1.5"
              >
                Breve apunte personal (opcional)
              </label>
              <input
                id="daily-mood-note"
                type="text"
                value={moodNote}
                onChange={(e) => setMoodNote(e.target.value)}
                placeholder="Ej. Dormí poco y tengo varias reuniones, necesito ir con calma..."
                className="w-full rounded-xl border border-[#D4CEC1] dark:border-[#2C4057] bg-[#F8F5EE] dark:bg-[#0E1722] px-4 py-2.5 text-sm text-[#182635] dark:text-[#F2EFE9] min-h-[44px]"
              />
            </div>

            {checkInError && (
              <p className="text-xs font-medium text-[#9B3B3B] dark:text-[#E59393]" role="alert">
                {checkInError}
              </p>
            )}
            {checkInSaved && (
              <p className="text-xs font-medium text-[#4B7562] dark:text-[#6BA189]" role="status">
                Chequeo guardado en tu historial local.
              </p>
            )}

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="submit"
                className="rounded-xl bg-[#4B7562] dark:bg-[#53836E] px-5 py-2.5 min-h-[44px] text-sm font-semibold text-white hover:bg-[#3D6151] transition-colors whitespace-nowrap shrink-0"
              >
                Guardar cómo estoy hoy
              </button>
              <button
                type="button"
                onClick={() => onNavigate('progreso')}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1D3B58] dark:text-[#6FA3D2] hover:underline underline-offset-4 min-h-[44px] px-2"
              >
                <History className="w-4 h-4" />
                <span>Ver mi historial</span>
              </button>
            </div>
          </form>
        </div>

        {/* Progreso semanal + Entrenamiento recomendado del día */}
        <div className="lg:col-span-5 space-y-6">
          <div className="rounded-3xl border border-[#E2DDD0] dark:border-[#24364B] bg-white dark:bg-[#152232] p-6">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-display text-xl font-semibold text-[#182635] dark:text-[#F2EFE9]">
                Progreso semanal
              </h2>
              <button
                type="button"
                onClick={() => onNavigate('progreso')}
                className="text-xs font-semibold text-[#1D3B58] dark:text-[#6FA3D2] hover:underline underline-offset-4 whitespace-nowrap"
              >
                Ver detalle
              </button>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3">
              <div className="rounded-2xl bg-[#F8F5EE] dark:bg-[#0E1722] p-3.5 border border-[#E2DDD0]/70 dark:border-[#24364B]">
                <p className="font-mono-tabular text-2xl font-semibold text-[#1D3B58] dark:text-[#F2EFE9]">
                  {weeklyStats.trainingsCount}
                </p>
                <p className="mt-0.5 text-xs text-[#4A5B6B] dark:text-[#9DB0C0]">
                  Entrenamientos esta semana
                </p>
              </div>
              <div className="rounded-2xl bg-[#F8F5EE] dark:bg-[#0E1722] p-3.5 border border-[#E2DDD0]/70 dark:border-[#24364B]">
                <p className="font-mono-tabular text-2xl font-semibold text-[#4B7562] dark:text-[#6BA189]">
                  {weeklyStats.uniqueEmotions}
                </p>
                <p className="mt-0.5 text-xs text-[#4A5B6B] dark:text-[#9DB0C0]">
                  Emociones distintas
                </p>
              </div>
              <div className="rounded-2xl bg-[#F8F5EE] dark:bg-[#0E1722] p-3.5 border border-[#E2DDD0]/70 dark:border-[#24364B]">
                <p className="font-mono-tabular text-2xl font-semibold text-[#1D3B58] dark:text-[#F2EFE9]">
                  {weeklyStats.regulationsCount}
                </p>
                <p className="mt-0.5 text-xs text-[#4A5B6B] dark:text-[#9DB0C0]">
                  Prácticas de regulación
                </p>
              </div>
              <div className="rounded-2xl bg-[#F8F5EE] dark:bg-[#0E1722] p-3.5 border border-[#E2DDD0]/70 dark:border-[#24364B]">
                <p className="font-mono-tabular text-2xl font-semibold text-[#4B7562] dark:text-[#6BA189]">
                  {weeklyStats.bestSelfCount}
                </p>
                <p className="mt-0.5 text-xs text-[#4A5B6B] dark:text-[#9DB0C0]">
                  Pausas en Mi mejor yo
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-[#E2DDD0] dark:border-[#24364B] bg-[#EBF2EE]/75 dark:bg-[#172836] p-6">
            <p className="text-xs font-medium text-[#4B7562] dark:text-[#6BA189]">
              Entrenamiento recomendado del día
            </p>
            <h3 className="mt-1.5 font-display text-xl font-semibold text-[#182635] dark:text-[#F2EFE9]">
              Explorar: {dailyRecommendation.emotion.name}
            </h3>
            <p className="mt-1.5 text-sm text-[#4A5B6B] dark:text-[#C4D1DC] leading-relaxed">
              {dailyRecommendation.emotion.shortDescription}
            </p>
            <div className="mt-4 pt-3 border-t border-[#D4E2DA] dark:border-[#263C4E] flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs text-[#4A5B6B] dark:text-[#9DB0C0]">
                Práctica sugerida: {dailyRecommendation.exercise.title}
              </span>
              <button
                type="button"
                onClick={() => onStartTrainingWithEmotion(dailyRecommendation.emotion.id)}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1D3B58] dark:text-[#6FA3D2] hover:underline underline-offset-4 whitespace-nowrap shrink-0 min-h-[36px]"
              >
                <span>Entrenar con esta emoción</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Access Modules Strip */}
      <section aria-label="Accesos rápidos del gimnasio emocional">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-display text-xl font-semibold text-[#182635] dark:text-[#F2EFE9]">
            Áreas de práctica
          </h2>
          <span className="text-xs text-[#4A5B6B] dark:text-[#9DB0C0]">
            32 emociones · 22 ejercicios · 8 lecciones
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <button
            type="button"
            onClick={() => onNavigate('biblioteca')}
            className="text-left rounded-2xl border border-[#E2DDD0] dark:border-[#24364B] bg-white dark:bg-[#152232] p-5 hover:border-[#4B7562] transition-colors"
          >
            <BookOpen className="w-5 h-5 text-[#1D3B58] dark:text-[#6FA3D2]" />
            <h3 className="mt-3 font-semibold text-base text-[#182635] dark:text-[#F2EFE9]">
              Biblioteca Emocional
            </h3>
            <p className="mt-1 text-xs text-[#4A5B6B] dark:text-[#9DB0C0] leading-relaxed">
              Fichas detalladas para diferenciar emociones parecidas y sus señales.
            </p>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('regulacion')}
            className="text-left rounded-2xl border border-[#E2DDD0] dark:border-[#24364B] bg-white dark:bg-[#152232] p-5 hover:border-[#4B7562] transition-colors"
          >
            <Wind className="w-5 h-5 text-[#4B7562] dark:text-[#6BA189]" />
            <h3 className="mt-3 font-semibold text-base text-[#182635] dark:text-[#F2EFE9]">
              Regulación Emocional
            </h3>
            <p className="mt-1 text-xs text-[#4A5B6B] dark:text-[#9DB0C0] leading-relaxed">
              Respiración suave, relajación, escritura y comunicación asertiva.
            </p>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('escuela')}
            className="text-left rounded-2xl border border-[#E2DDD0] dark:border-[#24364B] bg-white dark:bg-[#152232] p-5 hover:border-[#4B7562] transition-colors"
          >
            <Sparkles className="w-5 h-5 text-[#1D3B58] dark:text-[#6FA3D2]" />
            <h3 className="mt-3 font-semibold text-base text-[#182635] dark:text-[#F2EFE9]">
              Escuela Emocional
            </h3>
            <p className="mt-1 text-xs text-[#4A5B6B] dark:text-[#9DB0C0] leading-relaxed">
              Lecciones claras sobre pensamiento, emoción, empatía y límites sanos.
            </p>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('acompanamiento')}
            className="text-left rounded-2xl border border-[#E2DDD0] dark:border-[#24364B] bg-white dark:bg-[#152232] p-5 hover:border-[#4B7562] transition-colors"
          >
            <HeartHandshake className="w-5 h-5 text-[#4B7562] dark:text-[#6BA189]" />
            <h3 className="mt-3 font-semibold text-base text-[#182635] dark:text-[#F2EFE9]">
              Acompañamiento JairRestaura
            </h3>
            <p className="mt-1 text-xs text-[#4A5B6B] dark:text-[#9DB0C0] leading-relaxed">
              Espacio opcional de escucha, orientación, fe y contacto pastoral.
            </p>
          </button>
        </div>
      </section>

      {/* Safety & Privacy Notice Strip */}
      <section className="rounded-2xl border border-[#E2DDD0] dark:border-[#24364B] bg-[#F1ECE1]/70 dark:bg-[#152232]/70 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <ShieldCheck className="w-5 h-5 text-[#4B7562] dark:text-[#6BA189] shrink-0 mt-0.5" />
          <div className="text-xs text-[#4A5B6B] dark:text-[#C4D1DC] leading-relaxed">
            <strong className="text-[#182635] dark:text-[#F2EFE9]">Privacidad y cuidado responsable:</strong>{' '}
            Tus emociones y diarios permanecen guardados localmente en tu dispositivo sin cuentas ni servidores externos. Esta app es educativa y no realiza diagnósticos clínicos.
          </div>
        </div>
        <button
          type="button"
          onClick={onOpenEmergency}
          className="rounded-xl border border-[#D4CEC1] dark:border-[#2C4057] bg-white dark:bg-[#0E1722] px-4 py-2 text-xs font-semibold text-[#1D3B58] dark:text-[#6FA3D2] hover:bg-[#F8F5EE] transition-colors whitespace-nowrap shrink-0 min-h-[40px]"
        >
          Ver ayuda profesional
        </button>
      </section>
    </div>
  );
};
