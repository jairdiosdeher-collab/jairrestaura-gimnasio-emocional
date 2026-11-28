import React, {useEffect, useState} from 'react';
import {Check, Clock, Pause, Play, RotateCcw, Sparkles, Trash2} from 'lucide-react';
import {BestSelfEntry} from '../types/emotion';

interface BestSelfViewProps {
  entries: BestSelfEntry[];
  onSaveEntry: (entry: BestSelfEntry) => Promise<void>;
  onDeleteEntry: (id: string) => Promise<void>;
}

const VALUE_OPTIONS = [
  'Respeto',
  'Paciencia',
  'Honestidad',
  'Cuidado propio',
  'Amor',
  'Humildad',
  'Justicia',
  'Paz',
];

const PAUSE_SUGGESTIONS = [
  'Tomar agua fresca y respirar suave',
  'Cambiar de habitación por unos minutos',
  'Caminar brevemente sin mirar el teléfono',
  'Escribir lo que siento antes de hablar',
  'Posponer la respuesta hasta sentir calma',
];

export const BestSelfView: React.FC<BestSelfViewProps> = ({
  entries,
  onSaveEntry,
  onDeleteEntry,
}) => {
  const [situation, setSituation] = useState('');
  const [feeling, setFeeling] = useState('');
  const [impulse, setImpulse] = useState('');
  const [pauseAction, setPauseAction] = useState('');
  const [bestVersionResponse, setBestVersionResponse] = useState('');
  const [alignedValues, setAlignedValues] = useState<string[]>([]);
  const [customValue, setCustomValue] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [savedNotice, setSavedNotice] = useState(false);

  // Optional 20-minute educational pause timer
  const [pausePresetMinutes, setPausePresetMinutes] = useState(20);
  const [secondsRemaining, setSecondsRemaining] = useState(20 * 60);
  const [timerRunning, setTimerRunning] = useState(false);

  // Review state for saved entries
  const [reviewingId, setReviewingId] = useState<string | null>(null);
  const [reviewNote, setReviewNote] = useState('');

  useEffect(() => {
    if (!timerRunning) return;
    const interval = window.setInterval(() => {
      setSecondsRemaining((prev) => {
        if (prev <= 1) {
          setTimerRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(interval);
  }, [timerRunning]);

  const selectPreset = (mins: number) => {
    setTimerRunning(false);
    setPausePresetMinutes(mins);
    setSecondsRemaining(mins * 60);
  };

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const toggleValue = (val: string) => {
    setErrorMsg('');
    setAlignedValues((prev) =>
      prev.includes(val) ? prev.filter((v) => v !== val) : [...prev, val]
    );
  };

  const addCustomValue = () => {
    const clean = customValue.trim();
    if (!clean) return;
    if (!alignedValues.includes(clean)) {
      setAlignedValues((prev) => [...prev, clean]);
    }
    setCustomValue('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (
      !situation.trim() ||
      !feeling.trim() ||
      !impulse.trim() ||
      !pauseAction.trim() ||
      !bestVersionResponse.trim()
    ) {
      setErrorMsg('Completa cada paso del recorrido para construir tu respuesta consciente.');
      return;
    }

    if (alignedValues.length === 0) {
      setErrorMsg('Elige al menos un valor personal con el que quieras alinear tu respuesta.');
      return;
    }

    const entry: BestSelfEntry = {
      id: `bsy_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
      createdAt: new Date().toISOString(),
      situation: situation.trim(),
      feeling: feeling.trim(),
      impulse: impulse.trim(),
      pauseAction: pauseAction.trim(),
      pauseMinutesUsed: pausePresetMinutes,
      bestVersionResponse: bestVersionResponse.trim(),
      alignedValues,
      reviewed: false,
    };

    await onSaveEntry(entry);
    setSituation('');
    setFeeling('');
    setImpulse('');
    setPauseAction('');
    setBestVersionResponse('');
    setAlignedValues([]);
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 4000);
  };

  const handleSaveReview = async (entry: BestSelfEntry) => {
    await onSaveEntry({
      ...entry,
      reviewed: true,
      reviewReflection: reviewNote.trim() || 'Revisado después del momento difícil.',
    });
    setReviewingId(null);
    setReviewNote('');
  };

  return (
    <div className="space-y-8 pb-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Guided 6-step tool */}
        <section className="lg:col-span-7 rounded-3xl border border-[#E2DDD0] dark:border-[#24364B] bg-white dark:bg-[#152232] p-6 sm:p-8">
          <p className="text-xs font-medium text-[#4B7562] dark:text-[#6BA189]">
            Herramienta para situaciones emocionalmente difíciles
          </p>
          <h1 className="mt-1 font-display text-2xl sm:text-3xl font-semibold text-[#182635] dark:text-[#F2EFE9]">
            Mi mejor yo
          </h1>
          <p className="mt-2 text-sm text-[#4A5B6B] dark:text-[#C4D1DC] leading-relaxed">
            Cuando algo te duele o enoja mucho, el impulso inmediato busca protegerte rápido, pero no siempre cuida tus valores. Usa esta guía para pausar y elegir una respuesta digna.
          </p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-5">
            <div>
              <label
                htmlFor="bsy-situation"
                className="block text-xs font-semibold text-[#182635] dark:text-[#F2EFE9] mb-1.5"
              >
                1. ¿Qué ocurrió?
              </label>
              <textarea
                id="bsy-situation"
                rows={2}
                value={situation}
                onChange={(e) => setSituation(e.target.value)}
                placeholder="Ej. Recibí un mensaje cortante de un familiar o una crítica injusta en el trabajo..."
                className="w-full rounded-xl border border-[#D4CEC1] dark:border-[#2C4057] bg-[#F8F5EE] dark:bg-[#0E1722] px-4 py-2.5 text-sm text-[#182635] dark:text-[#F2EFE9]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="bsy-feeling"
                  className="block text-xs font-semibold text-[#182635] dark:text-[#F2EFE9] mb-1.5"
                >
                  2. ¿Qué estoy sintiendo?
                </label>
                <input
                  id="bsy-feeling"
                  type="text"
                  value={feeling}
                  onChange={(e) => setFeeling(e.target.value)}
                  placeholder="Ej. Enojo, decepción, herida..."
                  className="w-full rounded-xl border border-[#D4CEC1] dark:border-[#2C4057] bg-[#F8F5EE] dark:bg-[#0E1722] px-4 py-2.5 text-sm text-[#182635] dark:text-[#F2EFE9] min-h-[44px]"
                />
              </div>

              <div>
                <label
                  htmlFor="bsy-impulse"
                  className="block text-xs font-semibold text-[#182635] dark:text-[#F2EFE9] mb-1.5"
                >
                  3. ¿Qué impulso tengo?
                </label>
                <input
                  id="bsy-impulse"
                  type="text"
                  value={impulse}
                  onChange={(e) => setImpulse(e.target.value)}
                  placeholder="Ej. Contestar con sarcasmo o cerrar la conversación..."
                  className="w-full rounded-xl border border-[#D4CEC1] dark:border-[#2C4057] bg-[#F8F5EE] dark:bg-[#0E1722] px-4 py-2.5 text-sm text-[#182635] dark:text-[#F2EFE9] min-h-[44px]"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="bsy-pause"
                className="block text-xs font-semibold text-[#182635] dark:text-[#F2EFE9] mb-1.5"
              >
                4. ¿Qué puedo hacer para tomar una pausa?
              </label>
              <div className="flex flex-wrap gap-1.5 mb-2">
                {PAUSE_SUGGESTIONS.map((sug) => (
                  <button
                    key={sug}
                    type="button"
                    onClick={() => setPauseAction(sug)}
                    className="rounded-lg border border-[#D4CEC1] dark:border-[#2C4057] bg-[#F8F5EE] dark:bg-[#0E1722] px-2.5 py-1.5 text-xs text-[#4A5B6B] dark:text-[#C4D1DC] hover:border-[#4B7562]"
                  >
                    {sug}
                  </button>
                ))}
              </div>
              <input
                id="bsy-pause"
                type="text"
                value={pauseAction}
                onChange={(e) => setPauseAction(e.target.value)}
                placeholder="Elige o escribe tu forma concreta de pausar..."
                className="w-full rounded-xl border border-[#D4CEC1] dark:border-[#2C4057] bg-[#F8F5EE] dark:bg-[#0E1722] px-4 py-2.5 text-sm text-[#182635] dark:text-[#F2EFE9] min-h-[44px]"
              />
            </div>

            <div>
              <label
                htmlFor="bsy-best-response"
                className="block text-xs font-semibold text-[#182635] dark:text-[#F2EFE9] mb-1.5"
              >
                5. ¿Cómo respondería mi mejor versión?
              </label>
              <textarea
                id="bsy-best-response"
                rows={3}
                value={bestVersionResponse}
                onChange={(e) => setBestVersionResponse(e.target.value)}
                placeholder="Ej. Esperar a estar sereno y decir: 'Quiero hablar de esto con respeto cuando ambos podamos escucharnos'..."
                className="w-full rounded-xl border border-[#D4CEC1] dark:border-[#2C4057] bg-[#F8F5EE] dark:bg-[#0E1722] px-4 py-2.5 text-sm text-[#182635] dark:text-[#F2EFE9]"
              />
            </div>

            <div>
              <p className="text-xs font-semibold text-[#182635] dark:text-[#F2EFE9] mb-2">
                6. ¿Qué respuesta está alineada con mis valores?
              </p>
              <div className="flex flex-wrap gap-2">
                {VALUE_OPTIONS.map((val) => {
                  const active = alignedValues.includes(val);
                  return (
                    <button
                      key={val}
                      type="button"
                      onClick={() => toggleValue(val)}
                      aria-pressed={active}
                      className={`rounded-xl px-3 py-2 text-xs font-medium border transition-colors min-h-[38px] ${
                        active
                          ? 'bg-[#1D3B58] dark:bg-[#29537A] text-white border-[#1D3B58] dark:border-[#29537A]'
                          : 'bg-[#F8F5EE] dark:bg-[#0E1722] text-[#182635] dark:text-[#F2EFE9] border-[#E2DDD0] dark:border-[#24364B]'
                      }`}
                    >
                      {val}
                    </button>
                  );
                })}
              </div>

              <div className="mt-2.5 flex gap-2">
                <input
                  type="text"
                  value={customValue}
                  onChange={(e) => setCustomValue(e.target.value)}
                  placeholder="Otro valor personal (opcional)"
                  className="flex-1 rounded-xl border border-[#D4CEC1] dark:border-[#2C4057] bg-[#F8F5EE] dark:bg-[#0E1722] px-3 py-2 text-xs text-[#182635] dark:text-[#F2EFE9] min-h-[40px]"
                />
                <button
                  type="button"
                  onClick={addCustomValue}
                  className="rounded-xl border border-[#D4CEC1] dark:border-[#2C4057] px-3 py-2 text-xs font-medium text-[#1D3B58] dark:text-[#F2EFE9] min-h-[40px]"
                >
                  Agregar
                </button>
              </div>
            </div>

            {errorMsg && (
              <p className="text-xs font-medium text-[#9B3B3B] dark:text-[#E59393]" role="alert">
                {errorMsg}
              </p>
            )}
            {savedNotice && (
              <p className="text-xs font-medium text-[#4B7562] dark:text-[#6BA189]" role="status">
                Respuesta guardada. Puedes revisarla más tarde en la lista de abajo.
              </p>
            )}

            <button
              type="submit"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-[#4B7562] dark:bg-[#53836E] px-6 py-3 text-sm font-semibold text-white hover:bg-[#3D6151] transition-colors min-h-[48px]"
            >
              <Sparkles className="w-4 h-4" />
              <span>Guardar respuesta personal</span>
            </button>
          </form>
        </section>

        {/* Right: Optional 20-minute educational pause timer */}
        <aside className="lg:col-span-5 space-y-6">
          <div className="rounded-3xl border border-[#E2DDD0] dark:border-[#24364B] bg-[#EBF2EE]/75 dark:bg-[#172836] p-6">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#4B7562] dark:text-[#6BA189]">
              <Clock className="w-4 h-4" />
              <span>Temporizador de pausa sugerida</span>
            </div>

            <h2 className="mt-2 font-display text-xl font-semibold text-[#182635] dark:text-[#F2EFE9]">
              Pausa de 20 minutos (opcional)
            </h2>
            <p className="mt-1.5 text-xs text-[#4A5B6B] dark:text-[#C4D1DC] leading-relaxed">
              Sugerencia educativa: tomar alrededor de 20 minutos suele ayudar a que el pulso y la tensión bajen antes de contestar. No es una regla clínica obligatoria; elige el tiempo que te haga bien o detenlo cuando quieras.
            </p>

            <div className="mt-4 flex items-center gap-2">
              {[5, 10, 20].map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => selectPreset(m)}
                  className={`flex-1 rounded-xl py-2 text-xs font-semibold border transition-colors min-h-[40px] ${
                    pausePresetMinutes === m
                      ? 'bg-[#1D3B58] dark:bg-[#29537A] text-white border-[#1D3B58]'
                      : 'bg-white dark:bg-[#152232] text-[#182635] dark:text-[#F2EFE9] border-[#D4CEC1] dark:border-[#2C4057]'
                  }`}
                >
                  {m} min
                </button>
              ))}
            </div>

            <div className="mt-5 rounded-2xl bg-white dark:bg-[#0E1722] border border-[#E2DDD0] dark:border-[#24364B] p-6 text-center">
              <p className="font-mono-tabular text-4xl font-semibold text-[#1D3B58] dark:text-[#F2EFE9]">
                {formatTime(secondsRemaining)}
              </p>
              <p className="mt-1 text-xs text-[#4A5B6B] dark:text-[#9DB0C0]">
                {secondsRemaining === 0
                  ? 'Pausa completada. Revisa si ya sientes mayor calma.'
                  : timerRunning
                    ? 'Pausa en curso · Toma agua o camina un poco'
                    : 'Listo para iniciar cuando lo necesites'}
              </p>

              <div className="mt-4 flex items-center justify-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setTimerRunning((r) => !r)}
                  disabled={secondsRemaining === 0}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#1D3B58] dark:bg-[#29537A] px-4 py-2.5 text-xs font-semibold text-white min-h-[42px] disabled:opacity-40"
                >
                  {timerRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                  <span>{timerRunning ? 'Pausar' : 'Iniciar pausa'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => selectPreset(pausePresetMinutes)}
                  aria-label="Reiniciar temporizador"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#D4CEC1] dark:border-[#2C4057] bg-[#F8F5EE] dark:bg-[#152232] px-3.5 py-2.5 text-xs font-medium text-[#182635] dark:text-[#F2EFE9] min-h-[42px]"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reiniciar</span>
                </button>
              </div>
            </div>
          </div>
        </aside>
      </div>

      {/* Saved Responses Archive for Later Review */}
      <section className="rounded-3xl border border-[#E2DDD0] dark:border-[#24364B] bg-white dark:bg-[#152232] p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
          <div>
            <h2 className="font-display text-xl font-semibold text-[#182635] dark:text-[#F2EFE9]">
              Respuestas guardadas para revisar después
            </h2>
            <p className="text-xs text-[#4A5B6B] dark:text-[#9DB0C0]">
              Vuelve a tus planes cuando haya pasado la tensión y registra cómo resultó.
            </p>
          </div>
          <span className="font-mono-tabular text-xs text-[#4A5B6B] dark:text-[#9DB0C0]">
            {entries.length} guardadas
          </span>
        </div>

        {entries.length === 0 ? (
          <div className="rounded-2xl bg-[#F8F5EE] dark:bg-[#0E1722] border border-[#E2DDD0] dark:border-[#24364B] p-6 text-center text-sm text-[#4A5B6B] dark:text-[#9DB0C0]">
            Aún no tienes respuestas guardadas en Mi mejor yo. Cuando enfrentes una situación retadora, podrás registrarla arriba.
          </div>
        ) : (
          <div className="space-y-4">
            {entries.map((entry) => (
              <article
                key={entry.id}
                className="rounded-2xl border border-[#E2DDD0] dark:border-[#24364B] bg-[#F8F5EE] dark:bg-[#0E1722] p-5 space-y-3"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div className="text-xs text-[#4A5B6B] dark:text-[#9DB0C0]">
                    <span>{new Date(entry.createdAt).toLocaleDateString('es-ES', {dateStyle: 'medium'})}</span>
                    <span aria-hidden="true"> · </span>
                    <span>Sentía: {entry.feeling}</span>
                    <span aria-hidden="true"> · </span>
                    <span>Valores: {entry.alignedValues.join(', ')}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    {entry.reviewed && (
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-[#4B7562] dark:text-[#6BA189]">
                        <Check className="w-3.5 h-3.5" />
                        <span>Revisada</span>
                      </span>
                    )}
                    <button
                      type="button"
                      onClick={() => onDeleteEntry(entry.id)}
                      aria-label="Eliminar registro"
                      className="min-h-[36px] min-w-[36px] flex items-center justify-center rounded-lg text-[#4A5B6B] hover:text-[#9B3B3B]"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <p className="text-sm font-medium text-[#182635] dark:text-[#F2EFE9]">
                  Situación: {entry.situation}
                </p>
                <p className="text-sm text-[#1D3B58] dark:text-[#6FA3D2]">
                  Respuesta de mi mejor versión: {entry.bestVersionResponse}
                </p>
                <p className="text-xs text-[#4A5B6B] dark:text-[#C4D1DC]">
                  Impulso inicial: {entry.impulse} · Pausa elegida: {entry.pauseAction}
                </p>

                {entry.reviewReflection ? (
                  <div className="pt-2 border-t border-[#E2DDD0] dark:border-[#24364B] text-xs text-[#4B7562] dark:text-[#6BA189]">
                    Aprendizaje posterior: {entry.reviewReflection}
                  </div>
                ) : reviewingId === entry.id ? (
                  <div className="pt-2 border-t border-[#E2DDD0] dark:border-[#24364B] space-y-2">
                    <input
                      type="text"
                      value={reviewNote}
                      onChange={(e) => setReviewNote(e.target.value)}
                      placeholder="¿Cómo funcionó esta respuesta en la práctica?"
                      className="w-full rounded-xl border border-[#D4CEC1] dark:border-[#2C4057] bg-white dark:bg-[#152232] px-3 py-2 text-xs text-[#182635] dark:text-[#F2EFE9]"
                    />
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => handleSaveReview(entry)}
                        className="rounded-xl bg-[#4B7562] px-3.5 py-1.5 text-xs font-medium text-white min-h-[36px]"
                      >
                        Guardar revisión
                      </button>
                      <button
                        type="button"
                        onClick={() => setReviewingId(null)}
                        className="rounded-xl px-3 py-1.5 text-xs text-[#4A5B6B] min-h-[36px]"
                      >
                        Cancelar
                      </button>
                    </div>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      setReviewingId(entry.id);
                      setReviewNote('');
                    }}
                    className="text-xs font-semibold text-[#1D3B58] dark:text-[#6FA3D2] hover:underline underline-offset-4 min-h-[32px]"
                  >
                    Revisar cómo resultó después
                  </button>
                )}
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
