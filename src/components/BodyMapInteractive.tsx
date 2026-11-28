import React from 'react';
import {BODY_ZONES} from '../data/emotions';

interface BodyMapInteractiveProps {
  selectedZones: string[];
  onToggleZone: (zoneId: string) => void;
}

export const BodyMapInteractive: React.FC<BodyMapInteractiveProps> = ({
  selectedZones,
  onToggleZone,
}) => {
  const isSelected = (id: string) => selectedZones.includes(id);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <div className="lg:col-span-5 flex flex-col items-center justify-center rounded-2xl border border-[#E2DDD0] dark:border-[#24364B] bg-[#F8F5EE] dark:bg-[#0E1722] p-6">
        <p className="text-xs text-[#4A5B6B] dark:text-[#9DB0C0] mb-3 text-center">
          Toca o haz clic sobre las zonas donde notas alguna señal física
        </p>

        <svg
          viewBox="0 0 260 390"
          className="w-full max-w-[230px] h-auto select-none"
          role="img"
          aria-label="Figura corporal interactiva para señalar sensaciones"
        >
          {/* Subtle grounded aura */}
          <ellipse
            cx="130"
            cy="366"
            rx="62"
            ry="10"
            className="fill-[#E2DDD0]/60 dark:fill-[#24364B]/60"
          />

          {/* Base silhouette outline */}
          <g className="fill-[#EDE7D9] stroke-[#8B9AA7] dark:fill-[#1A2A3D] dark:stroke-[#4F657D]" strokeWidth="1.8">
            {/* Neck */}
            <rect x="117" y="76" width="26" height="22" rx="8" />
            {/* Torso */}
            <path d="M84 102 C84 94 102 92 130 92 C158 92 176 94 176 102 L170 218 C169 228 160 234 130 234 C100 234 91 228 90 218 Z" />
            {/* Left Arm */}
            <path d="M84 104 C66 112 58 148 54 190 L46 218 C44 226 55 230 60 222 L70 192 L82 140 Z" />
            {/* Right Arm */}
            <path d="M176 104 C194 112 202 148 206 190 L214 218 C216 226 205 230 200 222 L190 192 L178 140 Z" />
            {/* Legs */}
            <path d="M94 230 L88 346 C88 355 104 355 108 346 L124 252 L136 252 L152 346 C156 355 172 355 172 346 L166 230 Z" />
          </g>

          {/* Interactive Zone: Cabeza */}
          <g
            role="button"
            tabIndex={0}
            aria-pressed={isSelected('cabeza')}
            aria-label="Seleccionar cabeza"
            onClick={() => onToggleZone('cabeza')}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onToggleZone('cabeza');
              }
            }}
            className="cursor-pointer focus:outline-none"
          >
            <circle
              cx="130"
              cy="44"
              r="28"
              className={`transition-colors ${
                isSelected('cabeza')
                  ? 'fill-[#4B7562]/45 stroke-[#1D3B58] dark:fill-[#6BA189]/45 dark:stroke-[#9CC4B2]'
                  : 'fill-[#F5F0E6] stroke-[#7D8E9C] hover:fill-[#4B7562]/20 dark:fill-[#213347] dark:stroke-[#647B94]'
              }`}
              strokeWidth="2"
            />
            <text
              x="130"
              y="47"
              textAnchor="middle"
              className="text-[9px] font-semibold fill-[#182635] dark:fill-[#F2EFE9] pointer-events-none"
            >
              Cabeza
            </text>
          </g>

          {/* Interactive Zone: Mandíbula */}
          <g
            role="button"
            tabIndex={0}
            aria-pressed={isSelected('mandibula')}
            aria-label="Seleccionar mandíbula"
            onClick={() => onToggleZone('mandibula')}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onToggleZone('mandibula');
              }
            }}
            className="cursor-pointer focus:outline-none"
          >
            <ellipse
              cx="130"
              cy="69"
              rx="16"
              ry="8"
              className={`transition-colors ${
                isSelected('mandibula')
                  ? 'fill-[#1D3B58]/80 stroke-[#1D3B58] dark:fill-[#6FA3D2]/80 dark:stroke-[#F2EFE9]'
                  : 'fill-[#E7DFCF] stroke-[#7D8E9C] hover:fill-[#1D3B58]/25 dark:fill-[#293E56] dark:stroke-[#647B94]'
              }`}
              strokeWidth="1.6"
            />
          </g>

          {/* Interactive Zone: Garganta */}
          <g
            role="button"
            tabIndex={0}
            aria-pressed={isSelected('garganta')}
            aria-label="Seleccionar garganta"
            onClick={() => onToggleZone('garganta')}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onToggleZone('garganta');
              }
            }}
            className="cursor-pointer focus:outline-none"
          >
            <rect
              x="114"
              y="81"
              width="32"
              height="16"
              rx="7"
              className={`transition-colors ${
                isSelected('garganta')
                  ? 'fill-[#4B7562]/70 stroke-[#1D3B58] dark:fill-[#6BA189]/70 dark:stroke-[#F2EFE9]'
                  : 'fill-[#E7DFCF] stroke-[#7D8E9C] hover:fill-[#4B7562]/25 dark:fill-[#293E56] dark:stroke-[#647B94]'
              }`}
              strokeWidth="1.6"
            />
          </g>

          {/* Interactive Zone: Espalda y hombros */}
          <g
            role="button"
            tabIndex={0}
            aria-pressed={isSelected('espalda')}
            aria-label="Seleccionar espalda y hombros"
            onClick={() => onToggleZone('espalda')}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onToggleZone('espalda');
              }
            }}
            className="cursor-pointer focus:outline-none"
          >
            <path
              d="M78 106 C92 96 168 96 182 106 L176 122 C164 114 96 114 84 122 Z"
              className={`transition-colors ${
                isSelected('espalda')
                  ? 'fill-[#1D3B58]/75 stroke-[#1D3B58] dark:fill-[#6FA3D2]/65 dark:stroke-[#F2EFE9]'
                  : 'fill-[#DFD7C6] stroke-[#7D8E9C] hover:fill-[#1D3B58]/25 dark:fill-[#24384F] dark:stroke-[#647B94]'
              }`}
              strokeWidth="1.5"
            />
          </g>

          {/* Interactive Zone: Pecho */}
          <g
            role="button"
            tabIndex={0}
            aria-pressed={isSelected('pecho')}
            aria-label="Seleccionar pecho"
            onClick={() => onToggleZone('pecho')}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onToggleZone('pecho');
              }
            }}
            className="cursor-pointer focus:outline-none"
          >
            <ellipse
              cx="130"
              cy="142"
              rx="32"
              ry="22"
              className={`transition-colors ${
                isSelected('pecho')
                  ? 'fill-[#4B7562]/55 stroke-[#1D3B58] dark:fill-[#6BA189]/55 dark:stroke-[#F2EFE9]'
                  : 'fill-[#F5F0E6] stroke-[#7D8E9C] hover:fill-[#4B7562]/20 dark:fill-[#213347] dark:stroke-[#647B94]'
              }`}
              strokeWidth="1.8"
            />
            <text
              x="130"
              y="145"
              textAnchor="middle"
              className="text-[10px] font-semibold fill-[#182635] dark:fill-[#F2EFE9] pointer-events-none"
            >
              Pecho
            </text>
          </g>

          {/* Interactive Zone: Estómago */}
          <g
            role="button"
            tabIndex={0}
            aria-pressed={isSelected('estomago')}
            aria-label="Seleccionar estómago"
            onClick={() => onToggleZone('estomago')}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onToggleZone('estomago');
              }
            }}
            className="cursor-pointer focus:outline-none"
          >
            <ellipse
              cx="130"
              cy="194"
              rx="28"
              ry="22"
              className={`transition-colors ${
                isSelected('estomago')
                  ? 'fill-[#1D3B58]/45 stroke-[#1D3B58] dark:fill-[#6FA3D2]/50 dark:stroke-[#F2EFE9]'
                  : 'fill-[#F5F0E6] stroke-[#7D8E9C] hover:fill-[#1D3B58]/20 dark:fill-[#213347] dark:stroke-[#647B94]'
              }`}
              strokeWidth="1.8"
            />
            <text
              x="130"
              y="197"
              textAnchor="middle"
              className="text-[9.5px] font-semibold fill-[#182635] dark:fill-[#F2EFE9] pointer-events-none"
            >
              Estómago
            </text>
          </g>

          {/* Interactive Zone: Manos */}
          <g
            role="button"
            tabIndex={0}
            aria-pressed={isSelected('manos')}
            aria-label="Seleccionar manos y brazos"
            onClick={() => onToggleZone('manos')}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onToggleZone('manos');
              }
            }}
            className="cursor-pointer focus:outline-none"
          >
            <circle
              cx="51"
              cy="226"
              r="14"
              className={`transition-colors ${
                isSelected('manos')
                  ? 'fill-[#4B7562]/65 stroke-[#1D3B58] dark:fill-[#6BA189]/65 dark:stroke-[#F2EFE9]'
                  : 'fill-[#F5F0E6] stroke-[#7D8E9C] hover:fill-[#4B7562]/20 dark:fill-[#213347] dark:stroke-[#647B94]'
              }`}
              strokeWidth="1.8"
            />
            <circle
              cx="209"
              cy="226"
              r="14"
              className={`transition-colors ${
                isSelected('manos')
                  ? 'fill-[#4B7562]/65 stroke-[#1D3B58] dark:fill-[#6BA189]/65 dark:stroke-[#F2EFE9]'
                  : 'fill-[#F5F0E6] stroke-[#7D8E9C] hover:fill-[#4B7562]/20 dark:fill-[#213347] dark:stroke-[#647B94]'
              }`}
              strokeWidth="1.8"
            />
          </g>

          {/* Interactive Zone: Otras zonas (piernas/general) */}
          <g
            role="button"
            tabIndex={0}
            aria-pressed={isSelected('otras')}
            aria-label="Seleccionar otras zonas del cuerpo"
            onClick={() => onToggleZone('otras')}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onToggleZone('otras');
              }
            }}
            className="cursor-pointer focus:outline-none"
          >
            <rect
              x="92"
              y="265"
              width="76"
              height="30"
              rx="10"
              className={`transition-colors ${
                isSelected('otras')
                  ? 'fill-[#4B7562]/55 stroke-[#1D3B58] dark:fill-[#6BA189]/55 dark:stroke-[#F2EFE9]'
                  : 'fill-[#F5F0E6] stroke-[#7D8E9C] hover:fill-[#4B7562]/20 dark:fill-[#213347] dark:stroke-[#647B94]'
              }`}
              strokeWidth="1.6"
            />
            <text
              x="130"
              y="283"
              textAnchor="middle"
              className="text-[9px] font-semibold fill-[#182635] dark:fill-[#F2EFE9] pointer-events-none"
            >
              Otras zonas
            </text>
          </g>
        </svg>
      </div>

      <div className="lg:col-span-7 space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {BODY_ZONES.map((zone) => {
            const active = isSelected(zone.id);
            return (
              <button
                key={zone.id}
                type="button"
                onClick={() => onToggleZone(zone.id)}
                aria-pressed={active}
                className={`text-left rounded-xl border p-3.5 min-h-[48px] transition-colors ${
                  active
                    ? 'border-[#1D3B58] dark:border-[#6BA189] bg-[#EBF2EE] dark:bg-[#1E3345] text-[#182635] dark:text-[#F2EFE9]'
                    : 'border-[#E2DDD0] dark:border-[#24364B] bg-white dark:bg-[#152232] text-[#182635] dark:text-[#F2EFE9] hover:border-[#4B7562]/60'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-semibold">{zone.label}</span>
                  <span className="text-xs font-medium text-[#4B7562] dark:text-[#6BA189]">
                    {active ? 'Marcada' : 'Marcar'}
                  </span>
                </div>
                <p className="mt-1 text-xs text-[#4A5B6B] dark:text-[#9DB0C0] leading-relaxed">
                  {zone.description}
                </p>
              </button>
            );
          })}
        </div>

        <p className="text-xs text-[#4A5B6B] dark:text-[#9DB0C0] leading-relaxed pt-1">
          Nota educativa: No existe una sensación corporal única o universal para cada emoción. Cada persona percibe las señales físicas de manera distinta según su momento e historia.
        </p>
      </div>
    </div>
  );
};
