import React from 'react';
import {ExternalLink, Phone, ShieldAlert, X} from 'lucide-react';
import {EMERGENCY_RESOURCES} from '../data/emergencyResources';

interface EmergencyModalProps {
  isOpen: boolean;
  onClose: () => void;
  countryCode: string;
  onChangeCountry: (code: string) => void;
}

export const EmergencyModal: React.FC<EmergencyModalProps> = ({
  isOpen,
  onClose,
  countryCode,
  onChangeCountry,
}) => {
  if (!isOpen) return null;

  const selected =
    EMERGENCY_RESOURCES.find((r) => r.code === countryCode) || EMERGENCY_RESOURCES[0];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="emergency-modal-title"
    >
      <div className="w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-2xl border border-[#E2DDD0] dark:border-[#24364B] bg-white dark:bg-[#152232] p-6 shadow-2xl">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <ShieldAlert className="w-5 h-5 text-[#1D3B58] dark:text-[#6FA3D2] shrink-0" />
            <h2
              id="emergency-modal-title"
              className="font-display text-xl font-semibold text-[#182635] dark:text-[#F2EFE9]"
            >
              Orientación profesional y líneas de ayuda
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar recursos de ayuda"
            className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-xl text-[#4A5B6B] dark:text-[#9DB0C0] hover:bg-[#F1ECE1] dark:hover:bg-[#1E3045]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <p className="mt-3 text-sm text-[#4A5B6B] dark:text-[#C4D1DC] leading-relaxed">
          Este gimnasio emocional es un espacio educativo y de autoconocimiento. No sustituye psicoterapia, evaluación médica ni atención en crisis. Si el malestar emocional es persistente, intenso o sientes riesgo de hacerte daño, busca apoyo profesional inmediato.
        </p>

        <div className="mt-5">
          <label
            htmlFor="emergency-country-select"
            className="block text-xs font-semibold text-[#182635] dark:text-[#F2EFE9] mb-1.5"
          >
            Selecciona tu país para ver recursos locales
          </label>
          <select
            id="emergency-country-select"
            value={selected.code}
            onChange={(e) => onChangeCountry(e.target.value)}
            className="w-full rounded-xl border border-[#D4CEC1] dark:border-[#2C4057] bg-[#F8F5EE] dark:bg-[#0E1722] px-3.5 py-2.5 text-sm text-[#182635] dark:text-[#F2EFE9] min-h-[44px]"
          >
            {EMERGENCY_RESOURCES.map((item) => (
              <option key={item.code} value={item.code}>
                {item.country}
              </option>
            ))}
          </select>
        </div>

        <div className="mt-4 rounded-2xl border border-[#E2DDD0] dark:border-[#24364B] bg-[#F8F5EE] dark:bg-[#0E1722] p-4 space-y-3">
          <div>
            <p className="text-xs text-[#4A5B6B] dark:text-[#9DB0C0]">
              Emergencias generales ({selected.country})
            </p>
            <p className="font-mono-tabular text-lg font-semibold text-[#1D3B58] dark:text-[#F2EFE9]">
              {selected.generalEmergency}
            </p>
          </div>

          <div className="pt-3 border-t border-[#E2DDD0] dark:border-[#24364B]">
            <p className="text-xs text-[#4A5B6B] dark:text-[#9DB0C0]">
              {selected.mentalHealthLineName}
            </p>
            <p className="mt-0.5 flex items-center gap-2 font-mono-tabular text-base font-semibold text-[#4B7562] dark:text-[#6BA189]">
              <Phone className="w-4 h-4 shrink-0" />
              <span>{selected.mentalHealthNumber}</span>
            </p>
            <p className="mt-1 text-xs text-[#4A5B6B] dark:text-[#9DB0C0]">{selected.availability}</p>
            <p className="mt-1.5 text-xs text-[#4A5B6B] dark:text-[#C4D1DC] leading-relaxed">
              {selected.notes}
            </p>
          </div>

          {selected.externalUrl && (
            <a
              href={selected.externalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1D3B58] dark:text-[#6FA3D2] underline underline-offset-4"
            >
              <span>Consultar directorio internacional</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          )}
        </div>

        <div className="mt-5 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl bg-[#1D3B58] dark:bg-[#29537A] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#162E46] transition-colors min-h-[44px]"
          >
            Cerrar
          </button>
        </div>
      </div>
    </div>
  );
};
