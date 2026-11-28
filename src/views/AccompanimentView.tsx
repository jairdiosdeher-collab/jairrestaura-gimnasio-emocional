import React, {useState} from 'react';
import {ChevronDown, ChevronUp, ExternalLink, HeartHandshake, MessageCircle, ShieldCheck} from 'lucide-react';
import {
  ACCOMPANIMENT_RESOURCES,
  OPTIONAL_PRAYERS,
  PASTORAL_REFLECTIONS,
  PASTOR_JAIR_WHATSAPP,
} from '../data/accompaniment';

interface AccompanimentViewProps {
  onOpenEmergency: () => void;
}

export const AccompanimentView: React.FC<AccompanimentViewProps> = ({onOpenEmergency}) => {
  const [showPrayers, setShowPrayers] = useState(false);
  const [imgError, setImgError] = useState(false);

  const whatsappUrl = `https://wa.me/${PASTOR_JAIR_WHATSAPP.phoneNumber}?text=${encodeURIComponent(
    PASTOR_JAIR_WHATSAPP.defaultMessage
  )}`;

  return (
    <div className="space-y-8 pb-8">
      {/* Banner */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch rounded-3xl border border-[#E2DDD0] dark:border-[#24364B] bg-white dark:bg-[#152232] overflow-hidden">
        <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between space-y-5">
          <div>
            <p className="text-xs font-medium text-[#4B7562] dark:text-[#6BA189]">
              Sección opcional · JairRestaura
            </p>
            <h1 className="mt-1.5 font-display text-2xl sm:text-3xl font-semibold text-[#182635] dark:text-[#F2EFE9]">
              Escucha · Orientación · Fe
            </h1>
            <p className="mt-2.5 text-sm text-[#4A5B6B] dark:text-[#C4D1DC] leading-relaxed">
              Este espacio es completamente voluntario. La fe nunca se impone y cada persona puede recorrer el gimnasio emocional según sus propias convicciones.
            </p>
          </div>

          <div className="rounded-2xl border border-[#D4E2DA] dark:border-[#263C4E] bg-[#EBF2EE]/75 dark:bg-[#172836] p-4 flex items-start gap-3">
            <ShieldCheck className="w-5 h-5 text-[#4B7562] dark:text-[#6BA189] shrink-0 mt-0.5" />
            <p className="text-xs text-[#182635] dark:text-[#F2EFE9] leading-relaxed">
              La oración y la reflexión espiritual acompañan el camino interior, pero{' '}
              <strong>nunca sustituyen la atención psicológica, psiquiátrica o médica</strong>{' '}
              cuando hay sufrimiento intenso o persistente.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-[#4B7562] dark:bg-[#53836E] px-5 py-3 text-sm font-semibold text-white hover:bg-[#3D6151] transition-colors min-h-[44px]"
            >
              <MessageCircle className="w-4 h-4" />
              <span>{PASTOR_JAIR_WHATSAPP.displayLabel}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>

            <button
              type="button"
              onClick={onOpenEmergency}
              className="rounded-xl border border-[#D4CEC1] dark:border-[#2C4057] bg-[#F8F5EE] dark:bg-[#0E1722] px-4 py-3 text-xs font-semibold text-[#1D3B58] dark:text-[#6FA3D2] min-h-[44px]"
            >
              Ver líneas de apoyo profesional
            </button>
          </div>
        </div>

        <div className="lg:col-span-5 min-h-[220px] bg-[#EFE9DC] dark:bg-[#1A2A3D]">
          {!imgError ? (
            <img
              src="/src/assets/images/illustration_calm_accompaniment_1795906695971.jpg"
              alt="Horizonte sereno al amanecer sobre colinas verdes y agua tranquila"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center p-6 text-center text-xs text-[#4A5B6B]">
              Escucha cercana, orientación serena y fe respetuosa
            </div>
          )}
        </div>
      </section>

      {/* Voluntary Pastoral Reflections */}
      <section className="space-y-4">
        <h2 className="font-display text-xl font-semibold text-[#182635] dark:text-[#F2EFE9]">
          Reflexiones pastorales voluntarias
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {PASTORAL_REFLECTIONS.map((ref) => (
            <article
              key={ref.id}
              className="rounded-2xl border border-[#E2DDD0] dark:border-[#24364B] bg-white dark:bg-[#152232] p-5 flex flex-col justify-between gap-4"
            >
              <div>
                <p className="text-[11px] text-[#4B7562] dark:text-[#6BA189]">
                  {ref.theme} · {ref.readingTime}
                </p>
                <h3 className="mt-1.5 font-semibold text-base text-[#182635] dark:text-[#F2EFE9]">
                  {ref.title}
                </h3>
                <p className="mt-2 text-xs text-[#4A5B6B] dark:text-[#C4D1DC] leading-relaxed">
                  {ref.body}
                </p>
              </div>
              <div className="pt-3 border-t border-[#E2DDD0] dark:border-[#24364B] text-xs text-[#1D3B58] dark:text-[#6FA3D2]">
                <strong>Paso sugerido:</strong> {ref.practicalStep}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Optional Prayers Toggleable Section */}
      <section className="rounded-3xl border border-[#E2DDD0] dark:border-[#24364B] bg-white dark:bg-[#152232] p-6">
        <button
          type="button"
          onClick={() => setShowPrayers((v) => !v)}
          aria-expanded={showPrayers}
          className="w-full flex items-center justify-between gap-4 text-left min-h-[44px]"
        >
          <div>
            <p className="text-xs text-[#4B7562] dark:text-[#6BA189] font-medium">
              Lectura opcional
            </p>
            <h2 className="font-display text-xl font-semibold text-[#182635] dark:text-[#F2EFE9]">
              Oraciones breves opcionales
            </h2>
          </div>
          {showPrayers ? (
            <ChevronUp className="w-5 h-5 text-[#4A5B6B]" />
          ) : (
            <ChevronDown className="w-5 h-5 text-[#4A5B6B]" />
          )}
        </button>

        {showPrayers && (
          <div className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t border-[#E2DDD0] dark:border-[#24364B]">
            {OPTIONAL_PRAYERS.map((prayer) => (
              <article
                key={prayer.id}
                className="rounded-2xl bg-[#F8F5EE] dark:bg-[#0E1722] border border-[#E2DDD0] dark:border-[#24364B] p-4 space-y-2"
              >
                <p className="text-[11px] text-[#4A5B6B] dark:text-[#9DB0C0]">{prayer.moment}</p>
                <h3 className="font-semibold text-sm text-[#182635] dark:text-[#F2EFE9]">
                  {prayer.title}
                </h3>
                <p className="text-xs text-[#4A5B6B] dark:text-[#C4D1DC] leading-relaxed italic">
                  “{prayer.text}”
                </p>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* Accompaniment Resources */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <HeartHandshake className="w-5 h-5 text-[#1D3B58] dark:text-[#6FA3D2]" />
          <h2 className="font-display text-xl font-semibold text-[#182635] dark:text-[#F2EFE9]">
            Recursos de acompañamiento
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {ACCOMPANIMENT_RESOURCES.map((res) => (
            <article
              key={res.id}
              className="rounded-2xl border border-[#E2DDD0] dark:border-[#24364B] bg-[#F8F5EE] dark:bg-[#0E1722] p-5 space-y-2"
            >
              <h3 className="font-semibold text-base text-[#182635] dark:text-[#F2EFE9]">
                {res.title}
              </h3>
              <p className="text-xs text-[#4A5B6B] dark:text-[#C4D1DC] leading-relaxed">
                {res.description}
              </p>
              <p className="text-xs text-[#4B7562] dark:text-[#6BA189] leading-relaxed pt-1">
                {res.guidance}
              </p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};
