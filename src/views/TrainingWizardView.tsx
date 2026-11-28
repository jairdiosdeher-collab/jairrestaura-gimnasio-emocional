import React, {useEffect, useMemo, useState} from 'react';
import {ArrowLeft, ArrowRight, CheckCircle2, Sparkles} from 'lucide-react';
import {BODY_ZONES, EMOTIONS_LIBRARY, RESPONSE_STRATEGIES} from '../data/emotions';
import {BodyMapInteractive} from '../components/BodyMapInteractive';
import {TrainingEntry} from '../types/emotion';

interface TrainingWizardViewProps {
  initialEmotionId?: string;
  onSaveTraining: (entry: TrainingEntry) => Promise<void>;
  onFinishToProgress: () => void;
  onOpenRegulation: () => void;
}

export const TrainingWizardView: React.FC<TrainingWizardViewProps> = ({
  initialEmotionId,
  onSaveTraining,
  onFinishToProgress,
  onOpenRegulation,
}) => {
  const [step, setStep] = useState(1);
  const [showAllEmotions, setShowAllEmotions] = useState(false);

  const [selectedEmotionId, setSelectedEmotionId] = useState<string>(initialEmotionId || '');
  const [selectedNuances, setSelectedNuances] = useState<string[]>([]);
  const [customNuance, setCustomNuance] = useState('');
  const [selectedBodyZones, setSelectedBodyZones] = useState<string[]>([]);
  const [bodySensationNote, setBodySensationNote] = useState('');

  const [eventText, setEventText] = useState('');
  const [thoughtText, setThoughtText] = useState('');
  const [needText, setNeedText] = useState('');
  const [meaningText, setMeaningText] = useState('');

  const [chosenStrategies, setChosenStrategies] = useState<string[]>([]);
  const [nextAction, setNextAction] = useState('');

  const [errorMsg, setErrorMsg] = useState('');
  const [savedEntry, setSavedEntry] = useState<TrainingEntry | null>(null);

  useEffect(() => {
    if (initialEmotionId) {
      setSelectedEmotionId(initialEmotionId);
      const found = EMOTIONS_LIBRARY.find((e) => e.id === initialEmotionId);
      if (found && !found.isPrimaryWizardOption) {
        setShowAllEmotions(true);
      }
    }
  }, [initialEmotionId]);

  const primaryEmotions = useMemo(
    () => EMOTIONS_LIBRARY.filter((e) => e.isPrimaryWizardOption),
    []
  );
  const otherEmotions = useMemo(
    () => EMOTIONS_LIBRARY.filter((e) => !e.isPrimaryWizardOption),
    []
  );

  const selectedEmotion = useMemo(
    () => EMOTIONS_LIBRARY.find((e) => e.id === selectedEmotionId) || null,
    [selectedEmotionId]
  );

  const handleSelectEmotion = (id: string) => {
    setSelectedEmotionId(id);
    setSelectedNuances([]);
    setErrorMsg('');
  };

  const toggleNuance = (word: string) => {
    setErrorMsg('');
    setSelectedNuances((prev) =>
      prev.includes(word) ? prev.filter((w) => w !== word) : [...prev, word]
    );
  };

  const handleAddCustomNuance = () => {
    const clean = customNuance.trim();
    if (!clean) return;
    if (!selectedNuances.includes(clean)) {
      setSelectedNuances((prev) => [...prev, clean]);
    }
    setCustomNuance('');
    setErrorMsg('');
  };

  const toggleBodyZone = (zoneId: string) => {
    setErrorMsg('');
    setSelectedBodyZones((prev) =>
      prev.includes(zoneId) ? prev.filter((z) => z !== zoneId) : [...prev, zoneId]
    );
  };

  const toggleStrategy = (strategyLabel: string) => {
    setErrorMsg('');
    setChosenStrategies((prev) =>
      prev.includes(strategyLabel)
        ? prev.filter((s) => s !== strategyLabel)
        : [...prev, strategyLabel]
    );
  };

  const validateAndNext = () => {
    setErrorMsg('');
    if (step === 1) {
      if (!selectedEmotionId) {
        setErrorMsg('Selecciona una emoción principal para continuar.');
        return;
      }
      setStep(2);
    } else if (step === 2) {
      if (selectedNuances.length < 2) {
        setErrorMsg('Elige al menos dos palabras emocionales para afinar lo que sientes.');
        return;
      }
      setStep(3);
    } else if (step === 3) {
      if (selectedBodyZones.length === 0) {
        setErrorMsg('Marca al menos una zona corporal (o elige "Otras zonas") para registrar cómo lo nota tu cuerpo.');
        return;
      }
      setStep(4);
    } else if (step === 4) {
      if (!eventText.trim() || !thoughtText.trim() || !needText.trim() || !meaningText.trim()) {
        setErrorMsg('Completa los cuatro campos breves para comprender qué activó esta emoción.');
        return;
      }
      setStep(5);
    }
  };

  const educationalConclusion = useMemo(() => {
    if (!selectedEmotion) return '';
    const zoneNames = selectedBodyZones
      .map((id) => BODY_ZONES.find((z) => z.id === id)?.label || id)
      .join(', ');
    const strategiesTxt =
      chosenStrategies.length > 0 ? chosenStrategies.join(', ') : 'una pausa consciente';

    return `Hoy reconociste ${selectedEmotion.name.toLowerCase()} con matices de ${selectedNuances
      .slice(0, 3)
      .join(', ')
      .toLowerCase()}. Escuchaste señales en ${zoneNames.toLowerCase()} e identificaste una necesidad importante: "${needText.trim()}". Elegir ${strategiesTxt.toLowerCase()} transforma una reacción automática en una respuesta consciente.`;
  }, [selectedEmotion, selectedBodyZones, selectedNuances, needText, chosenStrategies]);

  const handleCompleteTraining = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    if (chosenStrategies.length === 0) {
      setErrorMsg('Selecciona al menos una estrategia saludable para responder.');
      return;
    }
    if (!selectedEmotion) return;

    const entry: TrainingEntry = {
      id: `trn_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
      createdAt: new Date().toISOString(),
      primaryEmotionId: selectedEmotion.id,
      primaryEmotionName: selectedEmotion.name,
      nuanceWords: selectedNuances,
      bodyZones: selectedBodyZones,
      bodySensationNote: bodySensationNote.trim(),
      trigger: {
        event: eventText.trim(),
        thought: thoughtText.trim(),
        need: needText.trim(),
        meaning: meaningText.trim(),
      },
      chosenStrategies,
      nextAction: nextAction.trim() || 'Practicar la estrategia elegida con serenidad.',
      educationalConclusion,
    };

    await onSaveTraining(entry);
    setSavedEntry(entry);
  };

  const resetWizard = () => {
    setStep(1);
    setSelectedEmotionId('');
    setSelectedNuances([]);
    setSelectedBodyZones([]);
    setBodySensationNote('');
    setEventText('');
    setThoughtText('');
    setNeedText('');
    setMeaningText('');
    setChosenStrategies([]);
    setNextAction('');
    setErrorMsg('');
    setSavedEntry(null);
  };

  if (savedEntry) {
    return (
      <div className="mx-auto max-w-3xl rounded-3xl border border-[#E2DDD0] dark:border-[#24364B] bg-white dark:bg-[#152232] p-6 sm:p-8 space-y-6">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="w-7 h-7 text-[#4B7562] dark:text-[#6BA189] shrink-0 mt-0.5" />
          <div>
            <p className="text-xs font-medium text-[#4B7562] dark:text-[#6BA189]">
              Entrenamiento completado y guardado localmente
            </p>
            <h1 className="mt-1 font-display text-2xl sm:text-3xl font-semibold text-[#182635] dark:text-[#F2EFE9]">
              Conclusión de tu entrenamiento
            </h1>
          </div>
        </div>

        <div className="rounded-2xl border border-[#D4E2DA] dark:border-[#263C4E] bg-[#EBF2EE]/75 dark:bg-[#172836] p-5">
          <p className="text-sm sm:text-base text-[#182635] dark:text-[#F2EFE9] leading-relaxed">
            {savedEntry.educationalConclusion}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
          <div className="rounded-2xl bg-[#F8F5EE] dark:bg-[#0E1722] p-4 border border-[#E2DDD0] dark:border-[#24364B]">
            <p className="text-xs text-[#4A5B6B] dark:text-[#9DB0C0]">Emoción y matices</p>
            <p className="mt-1 font-semibold text-[#182635] dark:text-[#F2EFE9]">
              {savedEntry.primaryEmotionName}
            </p>
            <p className="mt-1 text-xs text-[#4A5B6B] dark:text-[#C4D1DC]">
              {savedEntry.nuanceWords.join(' · ')}
            </p>
          </div>
          <div className="rounded-2xl bg-[#F8F5EE] dark:bg-[#0E1722] p-4 border border-[#E2DDD0] dark:border-[#24364B]">
            <p className="text-xs text-[#4A5B6B] dark:text-[#9DB0C0]">Respuesta elegida</p>
            <p className="mt-1 font-semibold text-[#182635] dark:text-[#F2EFE9]">
              {savedEntry.chosenStrategies.join(', ')}
            </p>
            <p className="mt-1 text-xs text-[#4A5B6B] dark:text-[#C4D1DC]">{savedEntry.nextAction}</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <button
            type="button"
            onClick={onOpenRegulation}
            className="rounded-xl bg-[#1D3B58] dark:bg-[#29537A] px-5 py-3 text-sm font-semibold text-white hover:bg-[#162E46] transition-colors min-h-[44px]"
          >
            Practicar ejercicio guiado ahora
          </button>
          <button
            type="button"
            onClick={onFinishToProgress}
            className="rounded-xl border border-[#D4CEC1] dark:border-[#2C4057] bg-[#F8F5EE] dark:bg-[#0E1722] px-5 py-3 text-sm font-medium text-[#182635] dark:text-[#F2EFE9] min-h-[44px]"
          >
            Ir a Mi progreso
          </button>
          <button
            type="button"
            onClick={resetWizard}
            className="rounded-xl px-4 py-3 text-sm font-medium text-[#4B7562] dark:text-[#6BA189] hover:underline underline-offset-4 min-h-[44px]"
          >
            Hacer otro entrenamiento
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6 pb-8">
      {/* Header & Step Progress */}
      <div className="rounded-3xl border border-[#E2DDD0] dark:border-[#24364B] bg-white dark:bg-[#152232] p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-medium text-[#4B7562] dark:text-[#6BA189]">
              Entrenamiento emocional · Paso {step} de 5
            </p>
            <h1 className="mt-1 font-display text-2xl sm:text-3xl font-semibold text-[#182635] dark:text-[#F2EFE9]">
              {step === 1 && '¿Qué emoción estoy sintiendo?'}
              {step === 2 && '¿Qué palabras describen mejor mi estado?'}
              {step === 3 && '¿Dónde siento esta emoción en mi cuerpo?'}
              {step === 4 && '¿Qué activó esta emoción?'}
              {step === 5 && '¿Cómo quiero responder?'}
            </h1>
          </div>
          <div className="flex items-center gap-1.5" aria-label="Progreso de pasos">
            {[1, 2, 3, 4, 5].map((s) => (
              <span
                key={s}
                className={`h-2 rounded-full transition-all ${
                  s === step
                    ? 'w-7 bg-[#1D3B58] dark:bg-[#6BA189]'
                    : s < step
                      ? 'w-3 bg-[#4B7562] dark:bg-[#6BA189]/60'
                      : 'w-3 bg-[#E2DDD0] dark:bg-[#24364B]'
                }`}
              />
            ))}
          </div>
        </div>

        {/* PASO 1 */}
        {step === 1 && (
          <div className="mt-6 space-y-5">
            <p className="text-sm text-[#4A5B6B] dark:text-[#C4D1DC]">
              Elige la emoción principal que más se acerca a lo que estás viviendo en este momento.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
              {primaryEmotions.map((emo) => {
                const active = selectedEmotionId === emo.id;
                return (
                  <button
                    key={emo.id}
                    type="button"
                    onClick={() => handleSelectEmotion(emo.id)}
                    aria-pressed={active}
                    className={`rounded-2xl border p-4 text-left min-h-[72px] transition-colors ${
                      active
                        ? 'border-[#1D3B58] dark:border-[#6BA189] bg-[#EBF2EE] dark:bg-[#1E3345]'
                        : 'border-[#E2DDD0] dark:border-[#24364B] bg-[#F8F5EE] dark:bg-[#0E1722] hover:border-[#4B7562]'
                    }`}
                  >
                    <p className="font-semibold text-sm text-[#182635] dark:text-[#F2EFE9]">
                      {emo.name}
                    </p>
                    <p className="mt-1 text-[11px] text-[#4A5B6B] dark:text-[#9DB0C0] line-clamp-2">
                      {emo.family}
                    </p>
                  </button>
                );
              })}
            </div>

            <div>
              <button
                type="button"
                onClick={() => setShowAllEmotions((v) => !v)}
                className="text-xs font-semibold text-[#1D3B58] dark:text-[#6FA3D2] hover:underline underline-offset-4 min-h-[36px]"
              >
                {showAllEmotions
                  ? 'Ocultar otras emociones'
                  : `Explorar otras emociones (${otherEmotions.length} más de la biblioteca)`}
              </button>

              {showAllEmotions && (
                <div className="mt-3 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2.5">
                  {otherEmotions.map((emo) => {
                    const active = selectedEmotionId === emo.id;
                    return (
                      <button
                        key={emo.id}
                        type="button"
                        onClick={() => handleSelectEmotion(emo.id)}
                        aria-pressed={active}
                        className={`rounded-xl border p-3 text-left min-h-[56px] transition-colors ${
                          active
                            ? 'border-[#1D3B58] dark:border-[#6BA189] bg-[#EBF2EE] dark:bg-[#1E3345]'
                            : 'border-[#E2DDD0] dark:border-[#24364B] bg-white dark:bg-[#152232] hover:border-[#4B7562]'
                        }`}
                      >
                        <p className="text-sm font-medium text-[#182635] dark:text-[#F2EFE9]">
                          {emo.name}
                        </p>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {selectedEmotion && (
              <div className="rounded-2xl border border-[#E2DDD0] dark:border-[#24364B] bg-[#F8F5EE] dark:bg-[#0E1722] p-4">
                <p className="text-xs font-semibold text-[#1D3B58] dark:text-[#6FA3D2]">
                  {selectedEmotion.name}
                </p>
                <p className="mt-1 text-sm text-[#4A5B6B] dark:text-[#C4D1DC]">
                  {selectedEmotion.shortDescription}
                </p>
              </div>
            )}
          </div>
        )}

        {/* PASO 2 */}
        {step === 2 && selectedEmotion && (
          <div className="mt-6 space-y-6">
            <p className="text-sm text-[#4A5B6B] dark:text-[#C4D1DC]">
              Elige <strong>al menos dos palabras</strong> que afinen el matiz de tu{' '}
              <span className="font-semibold text-[#182635] dark:text-[#F2EFE9]">
                {selectedEmotion.name.toLowerCase()}
              </span>
              . Nombrar con precisión reduce la confusión interna.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {selectedEmotion.nuances.map((nuance) => {
                const active = selectedNuances.includes(nuance.word);
                return (
                  <button
                    key={nuance.word}
                    type="button"
                    onClick={() => toggleNuance(nuance.word)}
                    aria-pressed={active}
                    className={`rounded-2xl border p-4 text-left transition-colors min-h-[60px] ${
                      active
                        ? 'border-[#1D3B58] dark:border-[#6BA189] bg-[#EBF2EE] dark:bg-[#1E3345]'
                        : 'border-[#E2DDD0] dark:border-[#24364B] bg-[#F8F5EE] dark:bg-[#0E1722] hover:border-[#4B7562]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-semibold text-[#182635] dark:text-[#F2EFE9]">
                        {nuance.word}
                      </span>
                      <span className="text-xs font-medium text-[#4B7562] dark:text-[#6BA189]">
                        {active ? 'Seleccionada' : 'Elegir'}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-[#4A5B6B] dark:text-[#9DB0C0]">{nuance.hint}</p>
                  </button>
                );
              })}
            </div>

            {/* Custom nuance word */}
            <div className="flex flex-col sm:flex-row gap-2">
              <input
                type="text"
                value={customNuance}
                onChange={(e) => setCustomNuance(e.target.value)}
                placeholder="Agregar otra palabra propia (opcional)"
                className="flex-1 rounded-xl border border-[#D4CEC1] dark:border-[#2C4057] bg-[#F8F5EE] dark:bg-[#0E1722] px-4 py-2.5 text-sm text-[#182635] dark:text-[#F2EFE9] min-h-[44px]"
              />
              <button
                type="button"
                onClick={handleAddCustomNuance}
                className="rounded-xl border border-[#D4CEC1] dark:border-[#2C4057] bg-white dark:bg-[#152232] px-4 py-2.5 text-sm font-medium text-[#1D3B58] dark:text-[#F2EFE9] min-h-[44px]"
              >
                Añadir palabra
              </button>
            </div>

            {/* Educational comparison */}
            {selectedEmotion.differences.length > 0 && (
              <div className="rounded-2xl border border-[#E2DDD0] dark:border-[#24364B] bg-[#F8F5EE] dark:bg-[#0E1722] p-4 space-y-2.5">
                <p className="text-xs font-semibold text-[#1D3B58] dark:text-[#6FA3D2]">
                  Matices útiles: diferencias con emociones parecidas
                </p>
                {selectedEmotion.differences.map((diff) => (
                  <p key={diff.similarEmotion} className="text-xs text-[#4A5B6B] dark:text-[#C4D1DC] leading-relaxed">
                    <strong className="text-[#182635] dark:text-[#F2EFE9]">
                      Frente a {diff.similarEmotion}:
                    </strong>{' '}
                    {diff.explanation}
                  </p>
                ))}
              </div>
            )}
          </div>
        )}

        {/* PASO 3 */}
        {step === 3 && (
          <div className="mt-6 space-y-5">
            <BodyMapInteractive
              selectedZones={selectedBodyZones}
              onToggleZone={toggleBodyZone}
            />

            <div>
              <label
                htmlFor="body-sensation-note"
                className="block text-xs font-semibold text-[#182635] dark:text-[#F2EFE9] mb-1.5"
              >
                ¿Cómo describirías esa sensación física? (opcional)
              </label>
              <input
                id="body-sensation-note"
                type="text"
                value={bodySensationNote}
                onChange={(e) => setBodySensationNote(e.target.value)}
                placeholder="Ej. Nudo suave, calor en las mejillas, hombros altos, respiración corta..."
                className="w-full rounded-xl border border-[#D4CEC1] dark:border-[#2C4057] bg-[#F8F5EE] dark:bg-[#0E1722] px-4 py-2.5 text-sm text-[#182635] dark:text-[#F2EFE9] min-h-[44px]"
              />
            </div>
          </div>
        )}

        {/* PASO 4 */}
        {step === 4 && (
          <div className="mt-6 space-y-4">
            <p className="text-sm text-[#4A5B6B] dark:text-[#C4D1DC]">
              Separar el hecho de lo que pensaste y lo que necesitabas te ayuda a comprender la raíz del momento.
            </p>

            <div>
              <label
                htmlFor="trigger-event"
                className="block text-xs font-semibold text-[#182635] dark:text-[#F2EFE9] mb-1.5"
              >
                1. ¿Qué ocurrió concretamente?
              </label>
              <textarea
                id="trigger-event"
                rows={2}
                value={eventText}
                onChange={(e) => setEventText(e.target.value)}
                placeholder="Ej. En la reunión familiar o del trabajo, me interrumpieron cuando explicaba mi idea..."
                className="w-full rounded-xl border border-[#D4CEC1] dark:border-[#2C4057] bg-[#F8F5EE] dark:bg-[#0E1722] px-4 py-2.5 text-sm text-[#182635] dark:text-[#F2EFE9]"
              />
            </div>

            <div>
              <label
                htmlFor="trigger-thought"
                className="block text-xs font-semibold text-[#182635] dark:text-[#F2EFE9] mb-1.5"
              >
                2. ¿Qué pensé en ese instante?
              </label>
              <textarea
                id="trigger-thought"
                rows={2}
                value={thoughtText}
                onChange={(e) => setThoughtText(e.target.value)}
                placeholder="Ej. Pensé que no valoran mi aporte o que nunca me escuchan..."
                className="w-full rounded-xl border border-[#D4CEC1] dark:border-[#2C4057] bg-[#F8F5EE] dark:bg-[#0E1722] px-4 py-2.5 text-sm text-[#182635] dark:text-[#F2EFE9]"
              />
            </div>

            <div>
              <label
                htmlFor="trigger-need"
                className="block text-xs font-semibold text-[#182635] dark:text-[#F2EFE9] mb-1.5"
              >
                3. ¿Qué necesitaba yo en ese momento?
              </label>
              <input
                id="trigger-need"
                type="text"
                value={needText}
                onChange={(e) => setNeedText(e.target.value)}
                placeholder="Ej. Ser escuchado con respeto, claridad de acuerdos, descanso..."
                className="w-full rounded-xl border border-[#D4CEC1] dark:border-[#2C4057] bg-[#F8F5EE] dark:bg-[#0E1722] px-4 py-2.5 text-sm text-[#182635] dark:text-[#F2EFE9] min-h-[44px]"
              />
            </div>

            <div>
              <label
                htmlFor="trigger-meaning"
                className="block text-xs font-semibold text-[#182635] dark:text-[#F2EFE9] mb-1.5"
              >
                4. ¿Qué significado le di a lo ocurrido?
              </label>
              <textarea
                id="trigger-meaning"
                rows={2}
                value={meaningText}
                onChange={(e) => setMeaningText(e.target.value)}
                placeholder="Ej. Lo interpreté como falta de aprecio hacia mí, aunque quizá solo había prisa..."
                className="w-full rounded-xl border border-[#D4CEC1] dark:border-[#2C4057] bg-[#F8F5EE] dark:bg-[#0E1722] px-4 py-2.5 text-sm text-[#182635] dark:text-[#F2EFE9]"
              />
            </div>
          </div>
        )}

        {/* PASO 5 */}
        {step === 5 && (
          <form onSubmit={handleCompleteTraining} className="mt-6 space-y-5">
            <p className="text-sm text-[#4A5B6B] dark:text-[#C4D1DC]">
              Elige una o varias estrategias prácticas que quieras aplicar ahora mismo para cuidar tu respuesta.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {RESPONSE_STRATEGIES.map((strategy) => {
                const active = chosenStrategies.includes(strategy.label);
                return (
                  <button
                    key={strategy.id}
                    type="button"
                    onClick={() => toggleStrategy(strategy.label)}
                    aria-pressed={active}
                    className={`rounded-2xl border p-4 text-left transition-colors min-h-[64px] ${
                      active
                        ? 'border-[#1D3B58] dark:border-[#6BA189] bg-[#EBF2EE] dark:bg-[#1E3345]'
                        : 'border-[#E2DDD0] dark:border-[#24364B] bg-[#F8F5EE] dark:bg-[#0E1722] hover:border-[#4B7562]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-semibold text-[#182635] dark:text-[#F2EFE9]">
                        {strategy.label}
                      </span>
                      <span className="text-xs font-medium text-[#4B7562] dark:text-[#6BA189]">
                        {active ? 'Elegida' : 'Elegir'}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-[#4A5B6B] dark:text-[#9DB0C0]">
                      {strategy.description}
                    </p>
                  </button>
                );
              })}
            </div>

            <div>
              <label
                htmlFor="next-action-plan"
                className="block text-xs font-semibold text-[#182635] dark:text-[#F2EFE9] mb-1.5"
              >
                Mi siguiente paso concreto (opcional)
              </label>
              <input
                id="next-action-plan"
                type="text"
                value={nextAction}
                onChange={(e) => setNextAction(e.target.value)}
                placeholder="Ej. Tomar un vaso de agua y esperar a esta tarde para conversar con calma..."
                className="w-full rounded-xl border border-[#D4CEC1] dark:border-[#2C4057] bg-[#F8F5EE] dark:bg-[#0E1722] px-4 py-2.5 text-sm text-[#182635] dark:text-[#F2EFE9] min-h-[44px]"
              />
            </div>

            <div className="rounded-2xl border border-[#D4E2DA] dark:border-[#263C4E] bg-[#EBF2EE]/65 dark:bg-[#172836] p-4">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#4B7562] dark:text-[#6BA189]">
                <Sparkles className="w-4 h-4" />
                <span>Vista previa de tu conclusión educativa</span>
              </div>
              <p className="mt-2 text-sm text-[#182635] dark:text-[#F2EFE9] leading-relaxed">
                {educationalConclusion}
              </p>
            </div>

            {errorMsg && (
              <p className="text-xs font-medium text-[#9B3B3B] dark:text-[#E59393]" role="alert">
                {errorMsg}
              </p>
            )}

            <div className="flex items-center justify-between pt-3 border-t border-[#E2DDD0] dark:border-[#24364B]">
              <button
                type="button"
                onClick={() => setStep(4)}
                className="inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-sm font-medium text-[#4A5B6B] dark:text-[#C4D1DC] hover:bg-[#F1ECE1] dark:hover:bg-[#1E3045] min-h-[44px]"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Anterior</span>
              </button>
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-xl bg-[#4B7562] dark:bg-[#53836E] px-6 py-3 text-sm font-semibold text-white hover:bg-[#3D6151] transition-colors min-h-[44px]"
              >
                <span>Guardar entrenamiento</span>
              </button>
            </div>
          </form>
        )}

        {/* Navigation Footer for Steps 1–4 */}
        {step < 5 && (
          <div className="mt-6 pt-4 border-t border-[#E2DDD0] dark:border-[#24364B] space-y-3">
            {errorMsg && (
              <p className="text-xs font-medium text-[#9B3B3B] dark:text-[#E59393]" role="alert">
                {errorMsg}
              </p>
            )}
            <div className="flex items-center justify-between">
              <button
                type="button"
                disabled={step === 1}
                onClick={() => {
                  setErrorMsg('');
                  setStep((s) => Math.max(1, s - 1));
                }}
                className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-sm font-medium min-h-[44px] ${
                  step === 1
                    ? 'opacity-40 cursor-not-allowed text-[#4A5B6B]'
                    : 'text-[#4A5B6B] dark:text-[#C4D1DC] hover:bg-[#F1ECE1] dark:hover:bg-[#1E3045]'
                }`}
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Anterior</span>
              </button>
              <button
                type="button"
                onClick={validateAndNext}
                className="inline-flex items-center gap-2 rounded-xl bg-[#1D3B58] dark:bg-[#29537A] px-6 py-3 text-sm font-semibold text-white hover:bg-[#162E46] transition-colors min-h-[44px]"
              >
                <span>Continuar</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
