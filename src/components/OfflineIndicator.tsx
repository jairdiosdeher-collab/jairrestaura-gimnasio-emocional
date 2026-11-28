import React from 'react';
import {WifiOff} from 'lucide-react';
import {useOnlineStatus} from '../hooks/useOnlineStatus';

export const OfflineIndicator: React.FC = () => {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div
      role="status"
      className="fixed bottom-20 md:bottom-5 left-4 z-40 flex items-center gap-2 rounded-xl border border-[#D4CEC1] dark:border-[#2C4057] bg-[#FFFFFF] dark:bg-[#152232] px-3.5 py-2 text-xs font-medium text-[#182635] dark:text-[#F2EFE9] shadow-md"
    >
      <WifiOff className="w-3.5 h-3.5 text-[#4B7562] dark:text-[#6BA189] shrink-0" />
      <span>Modo sin conexión · Tus datos locales siguen disponibles</span>
    </div>
  );
};
