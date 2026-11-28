import React, {useRef, useState} from 'react';
import {Download, ShieldCheck, Trash2, Upload} from 'lucide-react';
import {EMERGENCY_RESOURCES} from '../data/emergencyResources';
import {PWAInstallButton} from '../components/PWAInstallButton';

interface PrivacyViewProps {
  countryCode: string;
  onChangeCountry: (code: string) => void;
  onExportJson: () => Promise<string>;
  onImportJson: (raw: string) => Promise<void>;
  onClearAllData: () => Promise<void>;
  onOpenEmergency: () => void;
}

export const PrivacyView: React.FC<PrivacyViewProps> = ({
  countryCode,
  onChangeCountry,
  onExportJson,
  onImportJson,
  onClearAllData,
  onOpenEmergency,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [confirmWipe, setConfirmWipe] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const handleExport = async () => {
    setErrorMessage('');
    const json = await onExportJson();
    const blob = new Blob([json], {type: 'application/json'});
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `jairrestaura-respaldo-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setStatusMessage('Respaldo descargado en formato JSON.');
  };

  const handleFileImport = async (e: React.ChangeEvent<HTMLInputElement>) => {
    setErrorMessage('');
    setStatusMessage('');
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      await onImportJson(text);
      setStatusMessage('Respaldo importado correctamente en este dispositivo.');
    } catch {
      setErrorMessage('El archivo seleccionado no es un respaldo válido de JairRestaura.');
    } finally {
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const handleConfirmWipe = async () => {
    await onClearAllData();
    setConfirmWipe(false);
    setStatusMessage('Todos tus registros locales han sido eliminados de este dispositivo.');
  };

  return (
    <div className="mx-auto max-w-4xl space-y-6 pb-8">
      <section className="rounded-3xl border border-[#E2DDD0] dark:border-[#24364B] bg-white dark:bg-[#152232] p-6 sm:p-8 space-y-4">
        <div className="flex items-center gap-2.5 text-[#4B7562] dark:text-[#6BA189]">
          <ShieldCheck className="w-5 h-5" />
          <span className="text-xs font-semibold">Privacidad y control total de tus datos</span>
        </div>

        <h1 className="font-display text-2xl sm:text-3xl font-semibold text-[#182635] dark:text-[#F2EFE9]">
          Tus emociones son privadas y permanecen contigo
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-[#4A5B6B] dark:text-[#C4D1DC] leading-relaxed pt-2">
          <div className="rounded-2xl bg-[#F8F5EE] dark:bg-[#0E1722] border border-[#E2DDD0] dark:border-[#24364B] p-4">
            <h2 className="font-semibold text-[#182635] dark:text-[#F2EFE9]">
              Almacenamiento 100% local
            </h2>
            <p className="mt-1.5 text-xs">
              Todo lo que escribes (chequeos, entrenamientos, reflexiones en Mi mejor yo y lecciones) se guarda únicamente en la base de datos local de tu navegador (IndexedDB). No se envía a servidores externos ni se usa para publicidad.
            </p>
          </div>
          <div className="rounded-2xl bg-[#F8F5EE] dark:bg-[#0E1722] border border-[#E2DDD0] dark:border-[#24364B] p-4">
            <h2 className="font-semibold text-[#182635] dark:text-[#F2EFE9]">
              Uso educativo, no clínico
            </h2>
            <p className="mt-1.5 text-xs">
              JairRestaura – Gimnasio Emocional no genera diagnósticos de ansiedad, depresión ni otros trastornos, ni sustituye psicoterapia o atención médica profesional.
            </p>
          </div>
        </div>
      </section>

      {/* Export / Import / Delete */}
      <section className="rounded-3xl border border-[#E2DDD0] dark:border-[#24364B] bg-white dark:bg-[#152232] p-6 sm:p-8 space-y-5">
        <h2 className="font-display text-xl font-semibold text-[#182635] dark:text-[#F2EFE9]">
          Exportar, restaurar o eliminar tus datos
        </h2>

        {statusMessage && (
          <p className="text-xs font-medium text-[#4B7562] dark:text-[#6BA189]" role="status">
            {statusMessage}
          </p>
        )}
        {errorMessage && (
          <p className="text-xs font-medium text-[#9B3B3B] dark:text-[#E59393]" role="alert">
            {errorMessage}
          </p>
        )}

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handleExport}
            className="inline-flex items-center gap-2 rounded-xl bg-[#1D3B58] dark:bg-[#29537A] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#162E46] transition-colors min-h-[44px]"
          >
            <Download className="w-4 h-4" />
            <span>Exportar mis datos (JSON)</span>
          </button>

          <input
            ref={fileInputRef}
            type="file"
            accept="application/json"
            onChange={handleFileImport}
            className="hidden"
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-2 rounded-xl border border-[#D4CEC1] dark:border-[#2C4057] bg-[#F8F5EE] dark:bg-[#0E1722] px-5 py-2.5 text-sm font-medium text-[#182635] dark:text-[#F2EFE9] min-h-[44px]"
          >
            <Upload className="w-4 h-4" />
            <span>Importar respaldo</span>
          </button>

          <PWAInstallButton />
        </div>

        <div className="pt-4 border-t border-[#E2DDD0] dark:border-[#24364B]">
          {!confirmWipe ? (
            <button
              type="button"
              onClick={() => setConfirmWipe(true)}
              className="inline-flex items-center gap-2 rounded-xl border border-[#9B3B3B]/40 px-4 py-2.5 text-xs font-semibold text-[#9B3B3B] dark:text-[#E59393] hover:bg-[#FDF5F5] dark:hover:bg-[#2D1A1D] min-h-[42px]"
            >
              <Trash2 className="w-4 h-4" />
              <span>Eliminar todos mis datos locales</span>
            </button>
          ) : (
            <div className="rounded-2xl border border-[#9B3B3B]/40 bg-[#FDF5F5] dark:bg-[#2D1A1D] p-4 space-y-3">
              <p className="text-xs text-[#182635] dark:text-[#F2EFE9]">
                Esta acción borrará permanentemente tu historial, entrenamientos y reflexiones guardadas en este navegador. Si deseas conservarlos, exporta primero un respaldo.
              </p>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={handleConfirmWipe}
                  className="rounded-xl bg-[#9B3B3B] px-4 py-2 text-xs font-semibold text-white min-h-[40px]"
                >
                  Sí, borrar todo ahora
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmWipe(false)}
                  className="rounded-xl border border-[#D4CEC1] dark:border-[#2C4057] bg-white dark:bg-[#152232] px-4 py-2 text-xs font-medium text-[#182635] dark:text-[#F2EFE9] min-h-[40px]"
                >
                  Cancelar
                </button>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Country Configuration for Emergency Helplines */}
      <section className="rounded-3xl border border-[#E2DDD0] dark:border-[#24364B] bg-white dark:bg-[#152232] p-6 sm:p-8 space-y-4">
        <h2 className="font-display text-xl font-semibold text-[#182635] dark:text-[#F2EFE9]">
          País para recursos de ayuda y emergencia
        </h2>
        <div className="flex flex-col sm:flex-row sm:items-center gap-3">
          <select
            aria-label="País configurado para líneas de emergencia"
            value={countryCode}
            onChange={(e) => onChangeCountry(e.target.value)}
            className="rounded-xl border border-[#D4CEC1] dark:border-[#2C4057] bg-[#F8F5EE] dark:bg-[#0E1722] px-4 py-2.5 text-sm text-[#182635] dark:text-[#F2EFE9] min-h-[44px]"
          >
            {EMERGENCY_RESOURCES.map((c) => (
              <option key={c.code} value={c.code}>
                {c.country}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={onOpenEmergency}
            className="rounded-xl border border-[#D4CEC1] dark:border-[#2C4057] bg-[#F8F5EE] dark:bg-[#0E1722] px-4 py-2.5 text-xs font-semibold text-[#1D3B58] dark:text-[#6FA3D2] min-h-[44px]"
          >
            Abrir directorio de líneas de ayuda
          </button>
        </div>
      </section>
    </div>
  );
};
