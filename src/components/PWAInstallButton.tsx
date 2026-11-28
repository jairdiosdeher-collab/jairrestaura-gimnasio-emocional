import React, {useState} from 'react';
import {Download, Share, X} from 'lucide-react';
import {usePWAInstall} from '../hooks/usePWAInstall';

interface PWAInstallButtonProps {
  compact?: boolean;
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({compact = false}) => {
  const {isInstallable, isInstalled, isIOS, install} = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  if (isInstalled) {
    return null;
  }

  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={install}
        className="inline-flex items-center gap-2 rounded-xl bg-[#4B7562] px-3.5 py-2 min-h-[40px] text-xs font-medium text-white hover:bg-[#3d6151] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D3B58]"
      >
        <Download className="w-4 h-4 shrink-0" />
        <span>{compact ? 'Instalar' : 'Instalar aplicación'}</span>
      </button>
    );
  }

  if (isIOS) {
    return (
      <>
        <button
          type="button"
          onClick={() => setShowIOSGuide(true)}
          className="inline-flex items-center gap-2 rounded-xl border border-[#D4CEC1] dark:border-[#2C4057] bg-white dark:bg-[#152232] px-3 py-2 min-h-[40px] text-xs font-medium text-[#1D3B58] dark:text-[#E5EDF5] hover:bg-[#F1ECE1] dark:hover:bg-[#1E3045] transition-colors whitespace-nowrap shrink-0"
        >
          <Share className="w-4 h-4 shrink-0" />
          <span>{compact ? 'Instalar iOS' : 'Instalar en iPhone/iPad'}</span>
        </button>

        {showIOSGuide && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="ios-install-title"
          >
            <div className="w-full max-w-sm rounded-2xl bg-[#FFFFFF] dark:bg-[#152232] border border-[#E2DDD0] dark:border-[#24364B] p-6 shadow-xl">
              <div className="flex items-start justify-between gap-4">
                <h3
                  id="ios-install-title"
                  className="font-display text-lg font-semibold text-[#182635] dark:text-[#F2EFE9]"
                >
                  Instalar en iPhone o iPad
                </h3>
                <button
                  type="button"
                  onClick={() => setShowIOSGuide(false)}
                  aria-label="Cerrar guía de instalación"
                  className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-lg text-[#4A5B6B] dark:text-[#9DB0C0] hover:bg-[#F1ECE1] dark:hover:bg-[#1E3045]"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <ol className="mt-4 space-y-2.5 text-sm text-[#4A5B6B] dark:text-[#C4D1DC]">
                <li>1. Toca el botón Compartir en la barra de Safari.</li>
                <li>2. Desliza hacia abajo y selecciona Añadir a pantalla de inicio.</li>
                <li>3. Confirma con Añadir para usar JairRestaura incluso sin conexión.</li>
              </ol>
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                className="mt-5 w-full rounded-xl bg-[#1D3B58] dark:bg-[#29537A] py-2.5 text-sm font-medium text-white hover:bg-[#162E46] transition-colors"
              >
                Entendido
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  return null;
};
