import React, {useMemo, useState} from 'react';
import {Trash2} from 'lucide-react';
import {
  BestSelfEntry,
  DailyCheckIn,
  RegulationLog,
  TrainingEntry,
} from '../types/emotion';
import {BODY_ZONES} from '../data/emotions';

interface ProgressViewProps {
  checkIns: DailyCheckIn[];
  trainings: TrainingEntry[];
  bestSelfEntries: BestSelfEntry[];
  regulationLogs: RegulationLog[];
  onDeleteTraining: (id: string) => Promise<void>;
  onDeleteBestSelf: (id: string) => Promise<void>;
  onDeleteRegulation: (id: string) => Promise<void>;
  onStartTraining: () => void;
}

type HistoryFilter = 'todos' | 'entrenamientos' | 'mejor-yo' | 'regulacion' | 'chequeos';

export const ProgressView: React.FC<ProgressViewProps> = ({
  checkIns,
  trainings,
  bestSelfEntries,
  regulationLogs,
  onDeleteTraining,
  onDeleteBestSelf,
  onDeleteRegulation,
  onStartTraining,
}) => {
  const [filter, setFilter] = useState<HistoryFilter>('todos');

  const stats = useMemo(() => {
    const uniqueEmotions = Array.from(new Set(trainings.map((t) => t.primaryEmotionName)));
    const strategyCounts: Record<string, number> = {};
    trainings.forEach((t) => {
      t.chosenStrategies.forEach((s) => {
        strategyCounts[s] = (strategyCounts[s] || 0) + 1;
      });
    });

    const emotionCounts: Record<string, number> = {};
    trainings.forEach((t) => {
      emotionCounts[t.primaryEmotionName] = (emotionCounts[t.primaryEmotionName] || 0) + 1;
    });

    const sevenDaysAgo = Date.now() - 7 * 24 * 60 * 60 * 1000;
    const weeklyTrainings = trainings.filter(
      (t) => new Date(t.createdAt).getTime() >= sevenDaysAgo
    );
    const weeklyPractices = regulationLogs.filter(
      (r) => new Date(r.createdAt).getTime() >= sevenDaysAgo
    );
    const weeklyBestSelf = bestSelfEntries.filter(
      (b) => new Date(b.createdAt).getTime() >= sevenDaysAgo
    );

    return {
      totalTrainings: trainings.length,
      uniqueEmotions,
      emotionCounts: Object.entries(emotionCounts).sort((a, b) => b[1] - a[1]),
      strategyCounts: Object.entries(strategyCounts).sort((a, b) => b[1] - a[1]),
      totalPractices: regulationLogs.length,
      totalReflections: bestSelfEntries.length,
      weeklyTrainingsCount: weeklyTrainings.length,
      weeklyPracticesCount: weeklyPractices.length,
      weeklyBestSelfCount: weeklyBestSelf.length,
    };
  }, [trainings, regulationLogs, bestSelfEntries]);

  const combinedTimeline = useMemo(() => {
    const items: {
      id: string;
      kind: Exclude<HistoryFilter, 'todos'>;
      createdAt: string;
      title: string;
      subtitle: string;
      details: string[];
    }[] = [];

    trainings.forEach((t) => {
      const zoneLabels = t.bodyZones
        .map((id) => BODY_ZONES.find((z) => z.id === id)?.label || id)
        .join(', ');
      items.push({
        id: t.id,
        kind: 'entrenamientos',
        createdAt: t.createdAt,
        title: `Entrenamiento: ${t.primaryEmotionName}`,
        subtitle: `Matices: ${t.nuanceWords.join(', ')}`,
        details: [
          `Cuerpo: ${zoneLabels}${t.bodySensationNote ? ` (${t.bodySensationNote})` : ''}`,
          `Situación: ${t.trigger.event}`,
          `Necesidad identificada: ${t.trigger.need}`,
          `Estrategia elegida: ${t.chosenStrategies.join(', ')}`,
        ],
      });
    });

    bestSelfEntries.forEach((b) => {
      items.push({
        id: b.id,
        kind: 'mejor-yo',
        createdAt: b.createdAt,
        title: `Mi mejor yo: ${b.feeling}`,
        subtitle: `Valores: ${b.alignedValues.join(', ')}`,
        details: [
          `Qué ocurrió: ${b.situation}`,
          `Pausa elegida: ${b.pauseAction}`,
          `Respuesta consciente: ${b.bestVersionResponse}`,
          ...(b.reviewReflection ? [`Revisión posterior: ${b.reviewReflection}`] : []),
        ],
      });
    });

    regulationLogs.forEach((r) => {
      items.push({
        id: r.id,
        kind: 'regulacion',
        createdAt: r.createdAt,
        title: `Regulación: ${r.exerciseTitle}`,
        subtitle: `${r.category} · ${Math.max(1, Math.round(r.durationSeconds / 60))} min`,
        details: r.reflectionNote ? [`Apunte personal: ${r.reflectionNote}`] : [],
      });
    });

    checkIns.forEach((c) => {
      items.push({
        id: c.id,
        kind: 'chequeos',
        createdAt: c.createdAt,
        title: `Chequeo del día: ${c.moodLabel}`,
        subtitle: c.dateISO,
        details: c.note ? [`Apunte: ${c.note}`] : [],
      });
    });

    return items
      .filter((item) => filter === 'todos' || item.kind === filter)
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }, [trainings, bestSelfEntries, regulationLogs, checkIns, filter]);

  return (
    <div className="space-y-8 pb-8">
      <section className="rounded-3xl border border-[#E2DDD0] dark:border-[#24364B] bg-white dark:bg-[#152232] p-6 sm:p-8">
        <p className="text-xs font-medium text-[#4B7562] dark:text-[#6BA189]">
          Mi progreso e historial personal
        </p>
        <h1 className="mt-1 font-display text-2xl sm:text-3xl font-semibold text-[#182635] dark:text-[#F2EFE9]">
          Observa tu constancia sin calificaciones clínicas
        </h1>
        <p className="mt-2 text-sm text-[#4A5B6B] dark:text-[#C4D1DC] leading-relaxed max-w-2xl">
          Estos datos reflejan únicamente lo que tú has registrado en este dispositivo. No miden ni califican tu salud mental, ni constituyen evaluaciones psicológicas clínicas.
        </p>

        {/* Metrics Grid */}
        <div className="mt-6 grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="rounded-2xl bg-[#F8F5EE] dark:bg-[#0E1722] border border-[#E2DDD0] dark:border-[#24364B] p-4">
            <p className="font-mono-tabular text-3xl font-semibold text-[#1D3B58] dark:text-[#F2EFE9]">
              {stats.totalTrainings}
            </p>
            <p className="mt-1 text-xs text-[#4A5B6B] dark:text-[#9DB0C0]">
              Entrenamientos realizados
            </p>
          </div>
          <div className="rounded-2xl bg-[#F8F5EE] dark:bg-[#0E1722] border border-[#E2DDD0] dark:border-[#24364B] p-4">
            <p className="font-mono-tabular text-3xl font-semibold text-[#4B7562] dark:text-[#6BA189]">
              {stats.uniqueEmotions.length}
            </p>
            <p className="mt-1 text-xs text-[#4A5B6B] dark:text-[#9DB0C0]">
              Variedad de emociones reconocidas
            </p>
          </div>
          <div className="rounded-2xl bg-[#F8F5EE] dark:bg-[#0E1722] border border-[#E2DDD0] dark:border-[#24364B] p-4">
            <p className="font-mono-tabular text-3xl font-semibold text-[#1D3B58] dark:text-[#F2EFE9]">
              {stats.totalPractices}
            </p>
            <p className="mt-1 text-xs text-[#4A5B6B] dark:text-[#9DB0C0]">
              Estrategias practicadas
            </p>
          </div>
          <div className="rounded-2xl bg-[#F8F5EE] dark:bg-[#0E1722] border border-[#E2DDD0] dark:border-[#24364B] p-4">
            <p className="font-mono-tabular text-3xl font-semibold text-[#4B7562] dark:text-[#6BA189]">
              {stats.totalReflections}
            </p>
            <p className="mt-1 text-xs text-[#4A5B6B] dark:text-[#9DB0C0]">
              Reflexiones en Mi mejor yo
            </p>
          </div>
        </div>
      </section>

      {/* Weekly Summary & Patterns */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 rounded-3xl border border-[#E2DDD0] dark:border-[#24364B] bg-[#EBF2EE]/70 dark:bg-[#172836] p-6 space-y-4">
          <h2 className="font-display text-xl font-semibold text-[#182635] dark:text-[#F2EFE9]">
            Resumen de los últimos 7 días
          </h2>
          <div className="space-y-2.5 text-sm text-[#182635] dark:text-[#F2EFE9]">
            <div className="flex justify-between py-2 border-b border-[#D4E2DA] dark:border-[#263C4E]">
              <span>Entrenamientos completados</span>
              <span className="font-mono-tabular font-semibold">{stats.weeklyTrainingsCount}</span>
            </div>
            <div className="flex justify-between py-2 border-b border-[#D4E2DA] dark:border-[#263C4E]">
              <span>Ejercicios de regulación</span>
              <span className="font-mono-tabular font-semibold">{stats.weeklyPracticesCount}</span>
            </div>
            <div className="flex justify-between py-2">
              <span>Pausas en Mi mejor yo</span>
              <span className="font-mono-tabular font-semibold">{stats.weeklyBestSelfCount}</span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 rounded-3xl border border-[#E2DDD0] dark:border-[#24364B] bg-white dark:bg-[#152232] p-6 space-y-5">
          <h2 className="font-display text-xl font-semibold text-[#182635] dark:text-[#F2EFE9]">
            Emociones y estrategias más observadas
          </h2>

          {stats.emotionCounts.length === 0 && stats.strategyCounts.length === 0 ? (
            <div className="rounded-2xl bg-[#F8F5EE] dark:bg-[#0E1722] p-5 text-sm text-[#4A5B6B] dark:text-[#9DB0C0]">
              Todavía no hay registros suficientes para mostrar tus patrones reales.
              <div className="mt-3">
                <button
                  type="button"
                  onClick={onStartTraining}
                  className="rounded-xl bg-[#1D3B58] dark:bg-[#29537A] px-4 py-2 text-xs font-semibold text-white min-h-[40px]"
                >
                  Hacer mi primer entrenamiento
                </button>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <p className="text-xs font-semibold text-[#4A5B6B] dark:text-[#9DB0C0] mb-2.5">
                  Emociones identificadas
                </p>
                <div className="space-y-2">
                  {stats.emotionCounts.slice(0, 6).map(([name, count]) => (
                    <div key={name} className="flex items-center justify-between text-sm">
                      <span className="text-[#182635] dark:text-[#F2EFE9]">{name}</span>
                      <span className="font-mono-tabular text-xs text-[#4B7562] dark:text-[#6BA189]">
                        {count} {count === 1 ? 'vez' : 'veces'}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-xs font-semibold text-[#4A5B6B] dark:text-[#9DB0C0] mb-2.5">
                  Estrategias elegidas
                </p>
                <div className="space-y-2">
                  {stats.strategyCounts.slice(0, 6).map(([name, count]) => (
                    <div key={name} className="flex items-center justify-between text-sm">
                      <span className="text-[#182635] dark:text-[#F2EFE9]">{name}</span>
                      <span className="font-mono-tabular text-xs text-[#1D3B58] dark:text-[#6FA3D2]">
                        {count} {count === 1 ? 'vez' : 'veces'}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Full History Feed */}
      <section className="rounded-3xl border border-[#E2DDD0] dark:border-[#24364B] bg-white dark:bg-[#152232] p-6 sm:p-8 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-display text-xl font-semibold text-[#182635] dark:text-[#F2EFE9]">
            Mi historial real
          </h2>

          <div className="flex items-center gap-1.5 overflow-x-auto pb-1" role="tablist">
            {(
              [
                {id: 'todos', label: 'Todos'},
                {id: 'entrenamientos', label: 'Entrenamientos'},
                {id: 'mejor-yo', label: 'Mi mejor yo'},
                {id: 'regulacion', label: 'Regulación'},
                {id: 'chequeos', label: 'Chequeos'},
              ] as {id: HistoryFilter; label: string}[]
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={filter === tab.id}
                onClick={() => setFilter(tab.id)}
                className={`rounded-xl px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 min-h-[36px] border ${
                  filter === tab.id
                    ? 'bg-[#1D3B58] dark:bg-[#29537A] text-white border-[#1D3B58]'
                    : 'bg-[#F8F5EE] dark:bg-[#0E1722] text-[#4A5B6B] dark:text-[#C4D1DC] border-[#E2DDD0] dark:border-[#24364B]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {combinedTimeline.length === 0 ? (
          <div className="rounded-2xl bg-[#F8F5EE] dark:bg-[#0E1722] border border-[#E2DDD0] dark:border-[#24364B] p-8 text-center text-sm text-[#4A5B6B] dark:text-[#9DB0C0]">
            Aún no hay registros en esta categoría. Todo lo que completes en la aplicación aparecerá aquí automáticamente.
          </div>
        ) : (
          <div className="space-y-3">
            {combinedTimeline.map((item) => (
              <article
                key={item.id}
                className="rounded-2xl border border-[#E2DDD0] dark:border-[#24364B] bg-[#F8F5EE] dark:bg-[#0E1722] p-4 sm:p-5"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-xs text-[#4A5B6B] dark:text-[#9DB0C0]">
                      {new Date(item.createdAt).toLocaleString('es-ES', {
                        dateStyle: 'medium',
                        timeStyle: 'short',
                      })}
                      <span aria-hidden="true"> · </span>
                      <span>{item.subtitle}</span>
                    </p>
                    <h3 className="mt-1 font-semibold text-base text-[#182635] dark:text-[#F2EFE9]">
                      {item.title}
                    </h3>
                  </div>

                  {item.kind !== 'chequeos' && (
                    <button
                      type="button"
                      onClick={() => {
                        if (item.kind === 'entrenamientos') onDeleteTraining(item.id);
                        if (item.kind === 'mejor-yo') onDeleteBestSelf(item.id);
                        if (item.kind === 'regulacion') onDeleteRegulation(item.id);
                      }}
                      aria-label="Eliminar registro del historial"
                      className="min-h-[36px] min-w-[36px] flex items-center justify-center rounded-lg text-[#4A5B6B] hover:text-[#9B3B3B]"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>

                {item.details.length > 0 && (
                  <ul className="mt-2.5 space-y-1 text-xs text-[#4A5B6B] dark:text-[#C4D1DC] leading-relaxed">
                    {item.details.map((d, i) => (
                      <li key={i}>· {d}</li>
                    ))}
                  </ul>
                )}
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
