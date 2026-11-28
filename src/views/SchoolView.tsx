import React, {useState} from 'react';
import {BookOpen, Check, CheckCircle2} from 'lucide-react';
import {SCHOOL_LESSONS} from '../data/lessons';
import {LessonProgress, SchoolLesson} from '../types/emotion';

interface SchoolViewProps {
  lessonProgress: LessonProgress[];
  onSaveLessonProgress: (progress: LessonProgress) => Promise<void>;
}

export const SchoolView: React.FC<SchoolViewProps> = ({
  lessonProgress,
  onSaveLessonProgress,
}) => {
  const [activeLesson, setActiveLesson] = useState<SchoolLesson>(SCHOOL_LESSONS[0]);
  const existingNote =
    lessonProgress.find((p) => p.lessonId === activeLesson.id)?.personalNote || '';
  const [noteDraft, setNoteDraft] = useState(existingNote);
  const [savedNotice, setSavedNotice] = useState(false);

  const selectLesson = (lesson: SchoolLesson) => {
    setActiveLesson(lesson);
    const saved = lessonProgress.find((p) => p.lessonId === lesson.id);
    setNoteDraft(saved?.personalNote || '');
    setSavedNotice(false);
  };

  const isCompleted = (id: string) => lessonProgress.some((p) => p.lessonId === id);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    await onSaveLessonProgress({
      lessonId: activeLesson.id,
      completedAt: new Date().toISOString(),
      personalNote: noteDraft.trim(),
    });
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 3000);
  };

  return (
    <div className="space-y-6 pb-8">
      <section className="rounded-3xl border border-[#E2DDD0] dark:border-[#24364B] bg-white dark:bg-[#152232] p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-medium text-[#4B7562] dark:text-[#6BA189]">
              Escuela Emocional · {lessonProgress.length} de {SCHOOL_LESSONS.length} lecciones completadas
            </p>
            <h1 className="mt-1 font-display text-2xl sm:text-3xl font-semibold text-[#182635] dark:text-[#F2EFE9]">
              Aprender para comprender lo que vives
            </h1>
          </div>
          <BookOpen className="w-6 h-6 text-[#1D3B58] dark:text-[#6FA3D2]" />
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Lesson List */}
        <aside className="lg:col-span-4 space-y-2.5">
          {SCHOOL_LESSONS.map((lesson) => {
            const active = activeLesson.id === lesson.id;
            const done = isCompleted(lesson.id);
            return (
              <button
                key={lesson.id}
                type="button"
                onClick={() => selectLesson(lesson)}
                className={`w-full text-left rounded-2xl border p-4 transition-colors ${
                  active
                    ? 'border-[#1D3B58] dark:border-[#6BA189] bg-[#EBF2EE] dark:bg-[#1E3345]'
                    : 'border-[#E2DDD0] dark:border-[#24364B] bg-white dark:bg-[#152232] hover:border-[#4B7562]/70'
                }`}
              >
                <div className="flex items-center justify-between gap-2 text-xs text-[#4A5B6B] dark:text-[#9DB0C0]">
                  <span className="font-mono-tabular">
                    Lección 0{lesson.order} · {lesson.readMinutes} min
                  </span>
                  {done && (
                    <span className="inline-flex items-center gap-1 text-[#4B7562] dark:text-[#6BA189] font-medium">
                      <Check className="w-3.5 h-3.5" />
                      <span>Leída</span>
                    </span>
                  )}
                </div>
                <h2 className="mt-1 font-semibold text-sm text-[#182635] dark:text-[#F2EFE9]">
                  {lesson.title}
                </h2>
              </button>
            );
          })}
        </aside>

        {/* Active Lesson Reader */}
        <article className="lg:col-span-8 rounded-3xl border border-[#E2DDD0] dark:border-[#24364B] bg-white dark:bg-[#152232] p-6 sm:p-8 space-y-6">
          <div className="pb-4 border-b border-[#E2DDD0] dark:border-[#24364B]">
            <p className="text-xs font-medium text-[#4B7562] dark:text-[#6BA189]">
              Lección 0{activeLesson.order} · {activeLesson.readMinutes} min de lectura
            </p>
            <h2 className="mt-1 font-display text-2xl sm:text-3xl font-semibold text-[#182635] dark:text-[#F2EFE9]">
              {activeLesson.title}
            </h2>
            <p className="mt-2 text-sm text-[#4A5B6B] dark:text-[#C4D1DC]">
              {activeLesson.subtitle}
            </p>
          </div>

          <div className="rounded-2xl bg-[#EBF2EE]/75 dark:bg-[#172836] border border-[#D4E2DA] dark:border-[#263C4E] p-4">
            <p className="text-xs font-semibold text-[#4B7562] dark:text-[#6BA189]">Idea clave</p>
            <p className="mt-1 text-sm sm:text-base text-[#182635] dark:text-[#F2EFE9] leading-relaxed">
              {activeLesson.keyIdea}
            </p>
          </div>

          <div className="space-y-5">
            {activeLesson.sections.map((sec) => (
              <div key={sec.heading}>
                <h3 className="font-semibold text-base text-[#182635] dark:text-[#F2EFE9]">
                  {sec.heading}
                </h3>
                <p className="mt-1.5 text-sm text-[#4A5B6B] dark:text-[#C4D1DC] leading-relaxed">
                  {sec.body}
                </p>
              </div>
            ))}
          </div>

          <div className="rounded-2xl bg-[#F8F5EE] dark:bg-[#0E1722] border border-[#E2DDD0] dark:border-[#24364B] p-4">
            <p className="text-xs font-semibold text-[#1D3B58] dark:text-[#6FA3D2]">
              Ejemplo cotidiano · {activeLesson.realisticExample.context}
            </p>
            <p className="mt-1.5 text-sm text-[#4A5B6B] dark:text-[#C4D1DC] leading-relaxed">
              {activeLesson.realisticExample.scenario}
            </p>
          </div>

          <form onSubmit={handleSave} className="pt-4 border-t border-[#E2DDD0] dark:border-[#24364B] space-y-3">
            <label
              htmlFor="lesson-reflection-note"
              className="block text-sm font-semibold text-[#182635] dark:text-[#F2EFE9]"
            >
              Reflexión personal: {activeLesson.reflectionPrompt}
            </label>
            <textarea
              id="lesson-reflection-note"
              rows={3}
              value={noteDraft}
              onChange={(e) => setNoteDraft(e.target.value)}
              placeholder="Escribe tu apunte personal (opcional, se guarda solo en tu dispositivo)..."
              className="w-full rounded-xl border border-[#D4CEC1] dark:border-[#2C4057] bg-[#F8F5EE] dark:bg-[#0E1722] px-4 py-2.5 text-sm text-[#182635] dark:text-[#F2EFE9]"
            />
            {savedNotice && (
              <p className="text-xs font-medium text-[#4B7562] dark:text-[#6BA189]" role="status">
                Lección marcada como completada y apunte guardado.
              </p>
            )}
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-xl bg-[#1D3B58] dark:bg-[#29537A] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#162E46] transition-colors min-h-[44px]"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>
                {isCompleted(activeLesson.id)
                  ? 'Actualizar apunte y mantener completada'
                  : 'Marcar lección como completada'}
              </span>
            </button>
          </form>
        </article>
      </div>
    </div>
  );
};
