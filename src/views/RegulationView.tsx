import React, {useEffect, useMemo, useState} from 'react';
import {CheckCircle2, Pause, Play, Square, Wind} from 'lucide-react';
import {REGULATION_EXERCISES} from '../data/exercises';
import {ExerciseCategory, RegulationExercise, RegulationLog} from '../types/emotion';

interface RegulationViewProps {
  onLogPractice: (log: RegulationLog) => Promise<void>;
}

const CATEGORIES: ('Todos' | ExerciseCategory)[] = [
  'Todos',
  'Respiración lenta y cómoda',
  'Relajación muscular sencilla',
  'Pausa consciente',
  'Escritura emocional',
  'Reencuadre de pensamientos',
  'Comunicación asertiva',
];

export const RegulationView: React.FC<RegulationViewProps> = ({onLogPractice}) => {
  const [selectedCategory, setSelectedCategory] = useState<'Todos' | ExerciseCategory>('Todos');
  const [activeExercise, setActiveExercise] = useState<RegulationExercise | null>(null);
  const [isRunning, setIsRunning] = useState(false);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [currentStepIdx, setCurrentStepIdx] = useState(0);
  const [promptAnswers, setPromptAnswers] = useState<Record<number, string>>({});
  const [stoppedEarlyNote, setStoppedEarlyNote] = useState(false);
  const [completedBanner, setCompletedBanner] = useState('');
  const [imgError, setImgError] = useState(false);

  const filteredExercises = useMemo(() => {
    if (selectedCategory === 'Todos') return REGULATION_EXERCISES;
    return REGULATION_EXERCISES.filter((ex) => ex.category === selectedCategory);
  }, [selectedCategory]);

  useEffect(() => {
    if (!isRunning || !activeExercise) return;
    const interval = window.setInterval(() => {
      setElapsedSeconds((s) => s + 1);
    }, 1000);
    return () => window.clearInterval(interval);
  }, [isRunning, activeExercise]);

  const breathingPhase = useMemo(() => {
    if (!activeExercise?.breathingCadence) return null;
    const {inhaleSeconds, exhaleSeconds, pauseSeconds = 1} = activeExercise.breathingCadence;
    const totalCycle = inhaleSeconds + pauseSeconds + exhaleSeconds;
    const pos = elapsedSeconds % totalCycle;
    if (pos < inhaleSeconds) {
      return {label: 'Inhala suave', progress: (pos + 1) / inhaleSeconds, scale: 1.12};
    }
    if (pos < inhaleSeconds + pauseSeconds) {
      return {label: 'Descansa breve', progress: 1, scale: 1.12};
    }
    const exPos = pos - inhaleSeconds - pauseSeconds;
    return {label: 'Exhala despacio', progress: (exPos + 1) / exhaleSeconds, scale: 0.92};
  }, [activeExercise, elapsedSeconds]);

  const openExercise = (ex: RegulationExercise) => {
    setActiveExercise(ex);
    setIsRunning(ex.type === 'breathing');
    setElapsedSeconds(0);
    setCurrentStepIdx(0);
    setPromptAnswers({});
    setStoppedEarlyNote(false);
    setCompletedBanner('');
  };

  const handleStopExercise = () => {
    setIsRunning(false);
    setStoppedEarlyNote(true);
  };

  const handleCompleteAndSave = async () => {
    if (!activeExercise) return;
    const answersJoined = Object.values(promptAnswers)
      .filter((v) => v.trim())
      .join(' | ');

    const log: RegulationLog = {
      id: `reg_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
      createdAt: new Date().toISOString(),
      exerciseId: activeExercise.id,
      exerciseTitle: activeExercise.title,
      category: activeExercise.category,
      durationSeconds: Math.max(elapsedSeconds, 15),
      completed: !stoppedEarlyNote,
      reflectionNote: answersJoined || undefined,
    };

    await onLogPractice(log);
    setIsRunning(false);
    setCompletedBanner(`Práctica "${activeExercise.title}" guardada en tu historial.`);
    setActiveExercise(null);
  };

  const formatTimer = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  return (
    <div className="space-y-6 pb-8">
      {/* Intro Header */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch rounded-3xl border border-[#E2DDD0] dark:border-[#24364B] bg-white dark:bg-[#152232] overflow-hidden">
        <div className="lg:col-span-8 p-6 sm:p-8 flex flex-col justify-center">
          <p className="text-xs font-medium text-[#4B7562] dark:text-[#6BA189]">
            Regulación Emocional · {REGULATION_EXERCISES.length} ejercicios guiados
          </p>
          <h1 className="mt-1.5 font-display text-2xl sm:text-3xl font-semibold text-[#182635] dark:text-[#F2EFE9]">
            Prácticas suaves para volver a tu centro
          </h1>
          <p className="mt-2 text-sm text-[#4A5B6B] dark:text-[#C4D1DC] leading-relaxed max-w-2xl">
            Ningún ejercicio se fuerza. Respira a tu ritmo natural y detente en cualquier instante si sientes mareo, presión o incomodidad.
          </p>

          {completedBanner && (
            <div
              role="status"
              className="mt-4 inline-flex items-center gap-2 rounded-xl border border-[#D4E2DA] dark:border-[#263C4E] bg-[#EBF2EE] dark:bg-[#172836] px-4 py-2.5 text-xs font-medium text-[#4B7562] dark:text-[#6BA189]"
            >
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>{completedBanner}</span>
            </div>
          )}
        </div>

        <div className="lg:col-span-4 min-h-[180px] bg-[#EFE9DC] dark:bg-[#1A2A3D]">
          {!imgError ? (
            <img
              src="/src/assets/images/illustration_body_awareness_1795906694204.jpg"
              alt="Ilustración educativa de respiración tranquila y conciencia corporal"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center p-6 text-center text-xs text-[#4A5B6B]">
              Prácticas seguras de respiración, pausa y diálogo asertivo
            </div>
          )}
        </div>
      </section>

      {/* Category Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1" role="tablist" aria-label="Categorías de regulación">
        {CATEGORIES.map((cat) => {
          const active = selectedCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelectedCategory(cat)}
              className={`rounded-xl px-3.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 min-h-[40px] border transition-colors ${
                active
                  ? 'bg-[#1D3B58] dark:bg-[#29537A] text-white border-[#1D3B58] dark:border-[#29537A]'
                  : 'bg-white dark:bg-[#152232] text-[#4A5B6B] dark:text-[#C4D1DC] border-[#E2DDD0] dark:border-[#24364B] hover:border-[#4B7562]'
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Active Guided Player */}
      {activeExercise && (
        <section
          aria-label="Ejercicio guiado activo"
          className="rounded-3xl border border-[#1D3B58]/40 dark:border-[#6BA189]/40 bg-white dark:bg-[#152232] p-6 sm:p-8 space-y-6 shadow-sm"
        >
          <div className="flex flex-wrap items-start justify-between gap-4 pb-4 border-b border-[#E2DDD0] dark:border-[#24364B]">
            <div>
              <p className="text-xs font-medium text-[#4B7562] dark:text-[#6BA189]">
                {activeExercise.category} · {activeExercise.durationMinutes} min sugeridos
              </p>
              <h2 className="mt-1 font-display text-2xl font-semibold text-[#182635] dark:text-[#F2EFE9]">
                {activeExercise.title}
              </h2>
            </div>

            <div className="flex items-center gap-2">
              <span className="font-mono-tabular text-sm font-semibold text-[#1D3B58] dark:text-[#F2EFE9] px-3 py-1.5 rounded-xl bg-[#F8F5EE] dark:bg-[#0E1722] border border-[#E2DDD0] dark:border-[#24364B]">
                {formatTimer(elapsedSeconds)}
              </span>
              <button
                type="button"
                onClick={handleStopExercise}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#9B3B3B]/40 bg-[#FDF5F5] dark:bg-[#2D1A1D] px-3.5 py-2 text-xs font-semibold text-[#9B3B3B] dark:text-[#E59393] min-h-[40px]"
              >
                <Square className="w-3.5 h-3.5" />
                <span>Detener ejercicio</span>
              </button>
            </div>
          </div>

          <div className="rounded-2xl bg-[#F8F5EE] dark:bg-[#0E1722] border border-[#E2DDD0] dark:border-[#24364B] p-4 text-xs text-[#4A5B6B] dark:text-[#C4D1DC]">
            <strong className="text-[#182635] dark:text-[#F2EFE9]">Cuidado y libertad:</strong>{' '}
            {activeExercise.safetyNote}
          </div>

          {stoppedEarlyNote && (
            <div className="rounded-2xl border border-[#D4E2DA] dark:border-[#263C4E] bg-[#EBF2EE]/75 dark:bg-[#172836] p-4 text-sm text-[#182635] dark:text-[#F2EFE9]">
              Has detenido el ejercicio. Escuchar cuándo parar también es autocuidado. Puedes descansar, tomar agua o cerrar esta práctica cuando quieras.
            </div>
          )}

          {/* Breathing visualizer */}
          {activeExercise.type === 'breathing' && activeExercise.breathingCadence && (
            <div className="flex flex-col items-center justify-center py-6 space-y-5">
              <div
                style={{
                  transform: `scale(${isRunning && breathingPhase ? breathingPhase.scale : 1})`,
                }}
                className="w-40 h-40 rounded-full border-2 border-[#4B7562] dark:border-[#6BA189] bg-[#EBF2EE] dark:bg-[#172836] flex flex-col items-center justify-center text-center p-4 transition-transform duration-1000 ease-in-out"
              >
                <Wind className="w-5 h-5 text-[#1D3B58] dark:text-[#6FA3D2] mb-1.5" />
                <p className="font-display text-base font-semibold text-[#182635] dark:text-[#F2EFE9]">
                  {isRunning && breathingPhase ? breathingPhase.label : 'Pausado'}
                </p>
              </div>
              <p className="text-sm text-[#4A5B6B] dark:text-[#C4D1DC] text-center max-w-md">
                {activeExercise.breathingCadence.gentleCue}
              </p>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setStoppedEarlyNote(false);
                    setIsRunning((r) => !r);
                  }}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#1D3B58] dark:bg-[#29537A] px-5 py-2.5 text-xs font-semibold text-white min-h-[42px]"
                >
                  {isRunning ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                  <span>{isRunning ? 'Pausar guía' : 'Reanudar ritmo'}</span>
                </button>
              </div>
            </div>
          )}

          {/* Step-by-step guidance */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-semibold text-[#4A5B6B] dark:text-[#9DB0C0]">
                Pasos sugeridos
              </h3>
              {!isRunning && activeExercise.type !== 'breathing' && (
                <button
                  type="button"
                  onClick={() => {
                    setStoppedEarlyNote(false);
                    setIsRunning(true);
                  }}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1D3B58] dark:text-[#6FA3D2] hover:underline"
                >
                  <Play className="w-3.5 h-3.5" />
                  <span>Iniciar cronómetro tranquilo</span>
                </button>
              )}
            </div>

            <div className="space-y-2">
              {activeExercise.steps.map((stepText, idx) => {
                const isCurrent = idx === currentStepIdx;
                return (
                  <button
                    key={stepText}
                    type="button"
                    onClick={() => setCurrentStepIdx(idx)}
                    className={`w-full text-left rounded-xl border p-3.5 transition-colors flex items-start gap-3 ${
                      isCurrent
                        ? 'border-[#1D3B58] dark:border-[#6BA189] bg-[#EBF2EE]/70 dark:bg-[#1E3345]'
                        : 'border-[#E2DDD0] dark:border-[#24364B] bg-[#F8F5EE] dark:bg-[#0E1722]'
                    }`}
                  >
                    <span className="font-mono-tabular text-xs font-semibold text-[#4B7562] dark:text-[#6BA189] mt-0.5">
                      0{idx + 1}.
                    </span>
                    <span className="text-sm text-[#182635] dark:text-[#F2EFE9] leading-relaxed">
                      {stepText}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Interactive Writing / Reframing / Assertive Prompts */}
          {activeExercise.prompts && activeExercise.prompts.length > 0 && (
            <div className="space-y-4 pt-2 border-t border-[#E2DDD0] dark:border-[#24364B]">
              <h3 className="text-sm font-semibold text-[#182635] dark:text-[#F2EFE9]">
                Espacio interactivo (se guarda solo en tu dispositivo)
              </h3>
              {activeExercise.prompts.map((promptLabel, idx) => (
                <div key={promptLabel}>
                  <label
                    htmlFor={`prompt-${idx}`}
                    className="block text-xs font-medium text-[#4A5B6B] dark:text-[#C4D1DC] mb-1.5"
                  >
                    {promptLabel}
                  </label>
                  <textarea
                    id={`prompt-${idx}`}
                    rows={2}
                    value={promptAnswers[idx] || ''}
                    onChange={(e) =>
                      setPromptAnswers((prev) => ({...prev, [idx]: e.target.value}))
                    }
                    placeholder="Escribe aquí con honestidad..."
                    className="w-full rounded-xl border border-[#D4CEC1] dark:border-[#2C4057] bg-[#F8F5EE] dark:bg-[#0E1722] px-4 py-2.5 text-sm text-[#182635] dark:text-[#F2EFE9]"
                  />
                </div>
              ))}
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#E2DDD0] dark:border-[#24364B]">
            <button
              type="button"
              onClick={() => {
                setIsRunning(false);
                setActiveExercise(null);
              }}
              className="rounded-xl px-4 py-2.5 text-sm font-medium text-[#4A5B6B] dark:text-[#C4D1DC] hover:bg-[#F1ECE1] dark:hover:bg-[#1E3045] min-h-[44px]"
            >
              Cerrar sin guardar
            </button>
            <button
              type="button"
              onClick={handleCompleteAndSave}
              className="inline-flex items-center gap-2 rounded-xl bg-[#4B7562] dark:bg-[#53836E] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#3D6151] transition-colors min-h-[44px]"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Completar y guardar práctica</span>
            </button>
          </div>
        </section>
      )}

      {/* Exercise Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredExercises.map((ex) => (
          <article
            key={ex.id}
            className="rounded-2xl border border-[#E2DDD0] dark:border-[#24364B] bg-white dark:bg-[#152232] p-5 flex flex-col justify-between gap-4"
          >
            <div>
              <div className="text-[11px] text-[#4A5B6B] dark:text-[#9DB0C0]">
                <span>{ex.category}</span>
                <span aria-hidden="true"> · </span>
                <span className="font-mono-tabular">{ex.durationMinutes} min</span>
              </div>
              <h2 className="mt-1.5 font-semibold text-base text-[#182635] dark:text-[#F2EFE9]">
                {ex.title}
              </h2>
              <p className="mt-1.5 text-xs text-[#4A5B6B] dark:text-[#C4D1DC] leading-relaxed">
                {ex.summary}
              </p>
              <p className="mt-2.5 text-[11px] text-[#4B7562] dark:text-[#6BA189]">
                Ejemplo: {ex.contextExample}
              </p>
            </div>

            <button
              type="button"
              onClick={() => openExercise(ex)}
              className="w-full rounded-xl border border-[#1D3B58]/25 dark:border-[#6BA189]/40 bg-[#F8F5EE] dark:bg-[#0E1722] py-2.5 text-xs font-semibold text-[#1D3B58] dark:text-[#6FA3D2] hover:bg-[#EBF2EE] dark:hover:bg-[#1E3345] transition-colors min-h-[42px]"
            >
              Practicar ahora
            </button>
          </article>
        ))}
      </div>
    </div>
  );
};
