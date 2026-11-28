import React, {useState} from 'react';
import {
  BookOpen,
  Compass,
  HeartHandshake,
  Home,
  Menu,
  Moon,
  ShieldCheck,
  Sparkles,
  Sun,
  TrendingUp,
  Wind,
  X,
} from 'lucide-react';
import {AppView} from '../types/emotion';
import {PWAInstallButton} from './PWAInstallButton';

interface TopNavAndMobileBarProps {
  currentView: AppView;
  onNavigate: (view: AppView) => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  onOpenEmergency: () => void;
}

export const TopNavAndMobileBar: React.FC<TopNavAndMobileBarProps> = ({
  currentView,
  onNavigate,
  theme,
  onToggleTheme,
  onOpenEmergency,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const desktopLinks: {view: AppView; label: string}[] = [
    {view: 'inicio', label: 'Inicio'},
    {view: 'biblioteca', label: 'Biblioteca'},
    {view: 'mejor-yo', label: 'Mi mejor yo'},
    {view: 'regulacion', label: 'Regulación'},
    {view: 'progreso', label: 'Mi progreso'},
  ];

  const secondarySections: {view: AppView; label: string; desc: string; icon: React.ReactNode}[] = [
    {
      view: 'escuela',
      label: 'Escuela Emocional',
      desc: '8 lecciones prácticas sobre emociones, cuerpo y vínculos.',
      icon: <BookOpen className="w-4 h-4 text-[#4B7562] dark:text-[#6BA189]" />,
    },
    {
      view: 'acompanamiento',
      label: 'Acompañamiento JairRestaura',
      desc: 'Espacio opcional: Escucha · Orientación · Fe.',
      icon: <HeartHandshake className="w-4 h-4 text-[#1D3B58] dark:text-[#6FA3D2]" />,
    },
    {
      view: 'privacidad',
      label: 'Privacidad, datos y respaldo',
      desc: 'Exporta, importa o borra tus registros 100% locales.',
      icon: <ShieldCheck className="w-4 h-4 text-[#4B7562] dark:text-[#6BA189]" />,
    },
  ];

  const handleNav = (view: AppView) => {
    onNavigate(view);
    setMobileMenuOpen(false);
  };

  return (
    <>
      {/* Desktop & Mobile Top Header — Strict 3-Zone Contract */}
      <header className="sticky top-0 z-30 h-14 border-b border-[#E2DDD0] dark:border-[#24364B] bg-[#F8F5EE]/95 dark:bg-[#0E1722]/95 backdrop-blur-md">
        <div className="mx-auto flex h-full max-w-6xl items-center justify-between gap-8 px-4 sm:px-6">
          {/* Zone 1: Single-line Brand Wordmark */}
          <button
            type="button"
            onClick={() => handleNav('inicio')}
            className="font-display text-lg font-semibold tracking-tight text-[#1D3B58] dark:text-[#F2EFE9] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D3B58]"
          >
            JairRestaura
          </button>

          {/* Zone 2: 5 concise single-line nav links (desktop) */}
          <nav className="hidden md:flex items-center gap-6" aria-label="Navegación principal">
            {desktopLinks.map((item) => {
              const active = currentView === item.view;
              return (
                <button
                  key={item.view}
                  type="button"
                  onClick={() => handleNav(item.view)}
                  className={`text-sm font-medium whitespace-nowrap shrink-0 transition-colors py-1 border-b-2 ${
                    active
                      ? 'border-[#1D3B58] dark:border-[#6BA189] text-[#1D3B58] dark:text-[#F2EFE9]'
                      : 'border-transparent text-[#4A5B6B] dark:text-[#9DB0C0] hover:text-[#182635] dark:hover:text-[#F2EFE9]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 Primary Action (Desktop) / Compact Menu trigger (Mobile) */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => handleNav('entrenamiento')}
              className="hidden md:inline-flex items-center justify-center rounded-xl bg-[#1D3B58] dark:bg-[#29537A] px-4 py-2 text-xs font-semibold text-white hover:bg-[#162E46] dark:hover:bg-[#326492] transition-colors whitespace-nowrap shrink-0"
            >
              Entrenar ahora
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Abrir menú completo y opciones"
              className="md:hidden min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-[#182635] dark:text-[#F2EFE9] hover:bg-[#EFE9DC] dark:hover:bg-[#1A293B]"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Secondary Workspace Toolbar (Desktop & Tablet: Theme, Escuela, Acompañamiento, Emergencia, PWA) */}
      <div className="hidden md:block border-b border-[#E2DDD0]/70 dark:border-[#24364B]/70 bg-[#F1ECE1]/65 dark:bg-[#152232]/65">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-2">
          <div className="flex items-center gap-5 text-xs font-medium text-[#4A5B6B] dark:text-[#9DB0C0]">
            <button
              type="button"
              onClick={() => handleNav('escuela')}
              className={`whitespace-nowrap shrink-0 transition-colors hover:text-[#182635] dark:hover:text-[#F2EFE9] ${
                currentView === 'escuela' ? 'text-[#1D3B58] dark:text-[#6BA189] font-semibold' : ''
              }`}
            >
              Escuela Emocional
            </button>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={() => handleNav('acompanamiento')}
              className={`whitespace-nowrap shrink-0 transition-colors hover:text-[#182635] dark:hover:text-[#F2EFE9] ${
                currentView === 'acompanamiento'
                  ? 'text-[#1D3B58] dark:text-[#6BA189] font-semibold'
                  : ''
              }`}
            >
              Escucha · Orientación · Fe
            </button>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={() => handleNav('privacidad')}
              className={`whitespace-nowrap shrink-0 transition-colors hover:text-[#182635] dark:hover:text-[#F2EFE9] ${
                currentView === 'privacidad' ? 'text-[#1D3B58] dark:text-[#6BA189] font-semibold' : ''
              }`}
            >
              Privacidad y respaldo
            </button>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <PWAInstallButton compact />
            <button
              type="button"
              onClick={onOpenEmergency}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#D4CEC1] dark:border-[#2C4057] bg-white dark:bg-[#152232] px-3 py-1.5 text-xs font-medium text-[#182635] dark:text-[#F2EFE9] hover:bg-[#F8F5EE] dark:hover:bg-[#1E3045] transition-colors whitespace-nowrap shrink-0"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-[#4B7562] dark:text-[#6BA189]" />
              <span>Líneas de ayuda</span>
            </button>
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={theme === 'light' ? 'Cambiar a modo noche' : 'Cambiar a modo día'}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#D4CEC1] dark:border-[#2C4057] bg-white dark:bg-[#152232] px-3 py-1.5 text-xs font-medium text-[#182635] dark:text-[#F2EFE9] hover:bg-[#F8F5EE] dark:hover:bg-[#1E3045] transition-colors whitespace-nowrap shrink-0"
            >
              {theme === 'light' ? (
                <>
                  <Moon className="w-3.5 h-3.5 text-[#1D3B58]" />
                  <span>Modo noche</span>
                </>
              ) : (
                <>
                  <Sun className="w-3.5 h-3.5 text-[#E8C87A]" />
                  <span>Modo día</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Bottom Tab Bar — Compact 56px height to keep total fixed bars well below 15% */}
      <nav
        aria-label="Barra de navegación móvil"
        className="md:hidden fixed bottom-0 left-0 right-0 z-30 h-14 border-t border-[#E2DDD0] dark:border-[#24364B] bg-[#F8F5EE]/95 dark:bg-[#0E1722]/95 backdrop-blur-md grid grid-cols-5 items-center"
      >
        {[
          {view: 'inicio' as AppView, label: 'Inicio', icon: Home},
          {view: 'entrenamiento' as AppView, label: 'Entrenar', icon: Compass},
          {view: 'biblioteca' as AppView, label: 'Biblioteca', icon: BookOpen},
          {view: 'mejor-yo' as AppView, label: 'Mejor yo', icon: Sparkles},
          {view: 'progreso' as AppView, label: 'Progreso', icon: TrendingUp},
        ].map((tab) => {
          const Icon = tab.icon;
          const active = currentView === tab.view;
          return (
            <button
              key={tab.view}
              type="button"
              onClick={() => handleNav(tab.view)}
              className={`flex flex-col items-center justify-center h-full min-h-[44px] transition-colors ${
                active
                  ? 'text-[#1D3B58] dark:text-[#6BA189] font-semibold'
                  : 'text-[#4A5B6B] dark:text-[#9DB0C0]'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="text-[10px] mt-0.5 whitespace-nowrap">{tab.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Mobile Full Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex justify-end md:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Menú de secciones"
        >
          <div className="w-full max-w-xs h-full bg-[#F8F5EE] dark:bg-[#0E1722] border-l border-[#E2DDD0] dark:border-[#24364B] p-5 overflow-y-auto flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-[#E2DDD0] dark:border-[#24364B]">
                <div>
                  <p className="font-display text-lg font-semibold text-[#1D3B58] dark:text-[#F2EFE9]">
                    JairRestaura
                  </p>
                  <p className="text-xs text-[#4A5B6B] dark:text-[#9DB0C0]">Gimnasio Emocional</p>
                </div>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Cerrar menú"
                  className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-[#4A5B6B] dark:text-[#9DB0C0]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="mt-4 space-y-1.5">
                <button
                  type="button"
                  onClick={() => handleNav('regulacion')}
                  className="w-full flex items-center gap-3 rounded-xl border border-[#E2DDD0] dark:border-[#24364B] bg-white dark:bg-[#152232] p-3.5 text-left min-h-[48px]"
                >
                  <Wind className="w-4 h-4 text-[#4B7562] dark:text-[#6BA189] shrink-0" />
                  <div>
                    <p className="text-sm font-semibold text-[#182635] dark:text-[#F2EFE9]">
                      Regulación Emocional
                    </p>
                    <p className="text-xs text-[#4A5B6B] dark:text-[#9DB0C0]">
                      22 ejercicios guiados y respiraciones suaves
                    </p>
                  </div>
                </button>

                {secondarySections.map((sec) => (
                  <button
                    key={sec.view}
                    type="button"
                    onClick={() => handleNav(sec.view)}
                    className="w-full flex items-center gap-3 rounded-xl border border-[#E2DDD0] dark:border-[#24364B] bg-white dark:bg-[#152232] p-3.5 text-left min-h-[48px]"
                  >
                    <span className="shrink-0">{sec.icon}</span>
                    <div>
                      <p className="text-sm font-semibold text-[#182635] dark:text-[#F2EFE9]">
                        {sec.label}
                      </p>
                      <p className="text-xs text-[#4A5B6B] dark:text-[#9DB0C0]">{sec.desc}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-5 mt-5 border-t border-[#E2DDD0] dark:border-[#24364B] space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={onToggleTheme}
                  className="flex-1 flex items-center justify-center gap-2 rounded-xl border border-[#D4CEC1] dark:border-[#2C4057] bg-white dark:bg-[#152232] py-2.5 text-xs font-medium text-[#182635] dark:text-[#F2EFE9] min-h-[44px]"
                >
                  {theme === 'light' ? (
                    <>
                      <Moon className="w-4 h-4" />
                      <span>Modo noche</span>
                    </>
                  ) : (
                    <>
                      <Sun className="w-4 h-4 text-[#E8C87A]" />
                      <span>Modo día</span>
                    </>
                  )}
                </button>
                <PWAInstallButton compact />
              </div>

              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenEmergency();
                }}
                className="w-full flex items-center justify-center gap-2 rounded-xl bg-[#1D3B58] dark:bg-[#29537A] py-3 text-xs font-semibold text-white min-h-[44px]"
              >
                <ShieldCheck className="w-4 h-4" />
                <span>Recursos de ayuda y emergencia</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
