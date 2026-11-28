import React, {useMemo, useState} from 'react';
import {ArrowRight, Search, X} from 'lucide-react';
import {EMOTIONS_LIBRARY} from '../data/emotions';
import {EmotionCard, EmotionFamily} from '../types/emotion';

interface LibraryViewProps {
  onTrainWithEmotion: (emotionId: string) => void;
}

const FAMILIES: ('Todas' | EmotionFamily)[] = [
  'Todas',
  'Calma y gratitud',
  'Alegría y conexión',
  'Tristeza y pérdida',
  'Miedo e incertidumbre',
  'Enojo y límites',
  'Vergüenza y culpa',
  'Complejas y cotidianas',
];

export const LibraryView: React.FC<LibraryViewProps> = ({onTrainWithEmotion}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFamily, setSelectedFamily] = useState<'Todas' | EmotionFamily>('Todas');
  const [activeEmotion, setActiveEmotion] = useState<EmotionCard | null>(EMOTIONS_LIBRARY[0]);
  const [imgError, setImgError] = useState(false);

  const filteredEmotions = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return EMOTIONS_LIBRARY.filter((emo) => {
      const matchesFamily = selectedFamily === 'Todas' || emo.family === selectedFamily;
      const matchesQuery =
        !q ||
        emo.name.toLowerCase().includes(q) ||
        emo.shortDescription.toLowerCase().includes(q) ||
        emo.nuances.some((n) => n.word.toLowerCase().includes(q));
      return matchesFamily && matchesQuery;
    });
  }, [searchQuery, selectedFamily]);

  const jumpToEmotionByName = (name: string) => {
    const found = EMOTIONS_LIBRARY.find(
      (e) => e.name.toLowerCase() === name.toLowerCase()
    );
    if (found) {
      setActiveEmotion(found);
    }
  };

  return (
    <div className="space-y-6 pb-8">
      {/* Header Banner */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch rounded-3xl border border-[#E2DDD0] dark:border-[#24364B] bg-white dark:bg-[#152232] overflow-hidden">
        <div className="lg:col-span-8 p-6 sm:p-8 flex flex-col justify-center">
          <p className="text-xs font-medium text-[#4B7562] dark:text-[#6BA189]">
            Biblioteca Emocional · {EMOTIONS_LIBRARY.length} fichas educativas
          </p>
          <h1 className="mt-1.5 font-display text-2xl sm:text-3xl font-semibold text-[#182635] dark:text-[#F2EFE9]">
            Aprende a distinguir lo que sientes con claridad
          </h1>
          <p className="mt-2 text-sm text-[#4A5B6B] dark:text-[#C4D1DC] leading-relaxed max-w-2xl">
            Explora cada emoción con ejemplos cotidianos de familia, pareja, trabajo e iglesia. Ninguna emoción tiene una sensación corporal única universal: usa estas fichas como guía de observación, no como regla rígida.
          </p>

          <div className="mt-5 relative max-w-md">
            <Search className="w-4 h-4 text-[#4A5B6B] dark:text-[#9DB0C0] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar emoción o matiz (ej. culpa, alivio, nostalgia)..."
              className="w-full rounded-xl border border-[#D4CEC1] dark:border-[#2C4057] bg-[#F8F5EE] dark:bg-[#0E1722] pl-10 pr-4 py-2.5 text-sm text-[#182635] dark:text-[#F2EFE9] min-h-[44px]"
            />
          </div>
        </div>

        <div className="lg:col-span-4 min-h-[180px] bg-[#EFE9DC] dark:bg-[#1A2A3D]">
          {!imgError ? (
            <img
              src="/src/assets/images/illustration_emotional_library_1795906694794.jpg"
              alt="Cuaderno abierto con acuarelas en tonos azul profundo, salvia y crema"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center p-6 text-center text-xs text-[#4A5B6B]">
              Diccionario práctico de vocabulario emocional
            </div>
          )}
        </div>
      </section>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1" role="tablist" aria-label="Filtrar por familia emocional">
        {FAMILIES.map((family) => {
          const active = selectedFamily === family;
          return (
            <button
              key={family}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelectedFamily(family)}
              className={`rounded-xl px-3.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 min-h-[40px] transition-colors border ${
                active
                  ? 'bg-[#1D3B58] dark:bg-[#29537A] text-white border-[#1D3B58] dark:border-[#29537A]'
                  : 'bg-white dark:bg-[#152232] text-[#4A5B6B] dark:text-[#C4D1DC] border-[#E2DDD0] dark:border-[#24364B] hover:border-[#4B7562]'
              }`}
            >
              {family}
            </button>
          );
        })}
      </div>

      {/* Main Split: Grid + Selected Ficha */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5 max-h-[680px] overflow-y-auto pr-1">
          {filteredEmotions.length === 0 ? (
            <div className="rounded-2xl border border-[#E2DDD0] dark:border-[#24364B] bg-white dark:bg-[#152232] p-6 text-center text-sm text-[#4A5B6B] dark:text-[#9DB0C0]">
              No encontramos emociones que coincidan con "{searchQuery}".
            </div>
          ) : (
            filteredEmotions.map((emo) => {
              const selected = activeEmotion?.id === emo.id;
              return (
                <button
                  key={emo.id}
                  type="button"
                  onClick={() => setActiveEmotion(emo)}
                  className={`text-left rounded-2xl border p-4 transition-colors ${
                    selected
                      ? 'border-[#1D3B58] dark:border-[#6BA189] bg-[#EBF2EE] dark:bg-[#1E3345]'
                      : 'border-[#E2DDD0] dark:border-[#24364B] bg-white dark:bg-[#152232] hover:border-[#4B7562]/70'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="font-semibold text-base text-[#182635] dark:text-[#F2EFE9]">
                      {emo.name}
                    </h2>
                    <span className="text-[11px] text-[#4A5B6B] dark:text-[#9DB0C0] whitespace-nowrap">
                      {emo.family}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-[#4A5B6B] dark:text-[#C4D1DC] line-clamp-2 leading-relaxed">
                    {emo.shortDescription}
                  </p>
                </button>
              );
            })
          )}
        </div>

        {/* Selected Emotion Card Details */}
        <div className="lg:col-span-7">
          {activeEmotion ? (
            <article className="rounded-3xl border border-[#E2DDD0] dark:border-[#24364B] bg-white dark:bg-[#152232] p-6 sm:p-8 space-y-6">
              <div className="flex flex-wrap items-start justify-between gap-4 pb-4 border-b border-[#E2DDD0] dark:border-[#24364B]">
                <div>
                  <p className="text-xs font-medium text-[#4B7562] dark:text-[#6BA189]">
                    Ficha emocional · {activeEmotion.family}
                  </p>
                  <h2 className="mt-1 font-display text-2xl sm:text-3xl font-semibold text-[#182635] dark:text-[#F2EFE9]">
                    {activeEmotion.name}
                  </h2>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onTrainWithEmotion(activeEmotion.id)}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#1D3B58] dark:bg-[#29537A] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#162E46] transition-colors min-h-[40px] whitespace-nowrap"
                  >
                    <span>Entrenar con esta emoción</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveEmotion(null)}
                    aria-label="Cerrar ficha en móvil"
                    className="lg:hidden min-h-[40px] min-w-[40px] flex items-center justify-center rounded-xl text-[#4A5B6B]"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div>
                <h3 className="text-xs font-semibold text-[#4A5B6B] dark:text-[#9DB0C0]">
                  Descripción sencilla
                </h3>
                <p className="mt-1.5 text-sm sm:text-base text-[#182635] dark:text-[#F2EFE9] leading-relaxed">
                  {activeEmotion.shortDescription}
                </p>
              </div>

              {/* Related Emotions */}
              <div>
                <h3 className="text-xs font-semibold text-[#4A5B6B] dark:text-[#9DB0C0]">
                  Emociones relacionadas
                </h3>
                <div className="mt-2 flex flex-wrap gap-2">
                  {activeEmotion.relatedEmotions.map((rel) => (
                    <button
                      key={rel}
                      type="button"
                      onClick={() => jumpToEmotionByName(rel)}
                      className="rounded-xl border border-[#D4CEC1] dark:border-[#2C4057] bg-[#F8F5EE] dark:bg-[#0E1722] px-3 py-1.5 text-xs font-medium text-[#1D3B58] dark:text-[#6FA3D2] hover:border-[#4B7562] min-h-[36px]"
                    >
                      {rel}
                    </button>
                  ))}
                </div>
              </div>

              {/* Differences with similar emotions */}
              <div className="space-y-2">
                <h3 className="text-xs font-semibold text-[#4A5B6B] dark:text-[#9DB0C0]">
                  Diferencias con emociones similares
                </h3>
                <div className="space-y-2">
                  {activeEmotion.differences.map((diff) => (
                    <div
                      key={diff.similarEmotion}
                      className="rounded-xl bg-[#F8F5EE] dark:bg-[#0E1722] p-3.5 border border-[#E2DDD0]/70 dark:border-[#24364B]"
                    >
                      <p className="text-xs font-semibold text-[#182635] dark:text-[#F2EFE9]">
                        Diferencia con {diff.similarEmotion}
                      </p>
                      <p className="mt-1 text-xs text-[#4A5B6B] dark:text-[#C4D1DC] leading-relaxed">
                        {diff.explanation}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Body sensations (with explicit non-universal note) */}
              <div>
                <h3 className="text-xs font-semibold text-[#4A5B6B] dark:text-[#9DB0C0]">
                  Sensaciones corporales frecuentes
                </h3>
                <ul className="mt-2 space-y-1.5 text-sm text-[#182635] dark:text-[#F2EFE9]">
                  {activeEmotion.bodySensations.map((s) => (
                    <li key={s} className="text-sm text-[#4A5B6B] dark:text-[#C4D1DC]">
                      · {s}
                    </li>
                  ))}
                </ul>
                <p className="mt-2 text-[11px] text-[#4A5B6B] dark:text-[#9DB0C0] italic">
                  Estas señales varían mucho entre personas y momentos; ninguna emoción tiene una única sensación corporal universal.
                </p>
              </div>

              {/* Realistic triggers */}
              <div>
                <h3 className="text-xs font-semibold text-[#4A5B6B] dark:text-[#9DB0C0]">
                  Posibles desencadenantes cotidianos
                </h3>
                <div className="mt-2 space-y-2">
                  {activeEmotion.triggers.map((trig, idx) => (
                    <div
                      key={`${trig.context}-${idx}`}
                      className="rounded-xl border border-[#E2DDD0] dark:border-[#24364B] p-3 text-xs text-[#4A5B6B] dark:text-[#C4D1DC] leading-relaxed"
                    >
                      <span className="font-semibold text-[#1D3B58] dark:text-[#6FA3D2]">
                        {trig.context}:{' '}
                      </span>
                      {trig.example}
                    </div>
                  ))}
                </div>
              </div>

              {/* Reflection & Practical Exercise */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-[#E2DDD0] dark:border-[#24364B]">
                <div className="rounded-2xl bg-[#F8F5EE] dark:bg-[#0E1722] p-4 border border-[#E2DDD0] dark:border-[#24364B]">
                  <p className="text-xs font-semibold text-[#1D3B58] dark:text-[#6FA3D2]">
                    Pregunta de reflexión
                  </p>
                  <p className="mt-1.5 text-sm text-[#182635] dark:text-[#F2EFE9] leading-relaxed">
                    {activeEmotion.reflectionQuestion}
                  </p>
                </div>

                <div className="rounded-2xl bg-[#EBF2EE]/75 dark:bg-[#172836] p-4 border border-[#D4E2DA] dark:border-[#263C4E]">
                  <p className="text-xs font-semibold text-[#4B7562] dark:text-[#6BA189]">
                    Ejercicio práctico
                  </p>
                  <p className="mt-1.5 text-sm text-[#182635] dark:text-[#F2EFE9] leading-relaxed">
                    {activeEmotion.practicalExercise}
                  </p>
                </div>
              </div>
            </article>
          ) : (
            <div className="rounded-3xl border border-[#E2DDD0] dark:border-[#24364B] bg-white dark:bg-[#152232] p-8 text-center text-sm text-[#4A5B6B] dark:text-[#9DB0C0]">
              Selecciona cualquier emoción de la lista para ver su ficha completa.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
