import React from 'react';

export interface FloatingActionButtonProps {
  icon: React.ReactNode;
  tooltip: string;
  onClick: () => void;
}

export const FloatingActionButton: React.FC<FloatingActionButtonProps> = ({
  icon,
  tooltip,
  onClick
}) => {
  return (
    <div className="fixed bottom-8 right-8 z-50 group flex items-center justify-center">
      {/* Tooltip */}
      <div className="absolute right-full mr-4 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300 ease-in-out whitespace-nowrap">
        <div className="bg-gray-900 text-white text-sm font-medium py-1.5 px-3 rounded-lg shadow-lg">
          {tooltip}
          {/* Triángulo del tooltip apuntando a la derecha */}
          <div className="absolute top-1/2 -right-1 -mt-1 w-2 h-2 bg-gray-900 rotate-45"></div>
        </div>
      </div>
      
      {/* Botón */}
      <button
        onClick={onClick}
        className="flex items-center justify-center w-14 h-14 bg-indigo-600 hover:bg-indigo-700 text-white rounded-full shadow-lg shadow-indigo-500/30 transform transition-all duration-300 hover:scale-110 active:scale-95 focus:outline-none focus:ring-4 focus:ring-indigo-500/50"
        aria-label={tooltip}
      >
        <div className="text-2xl flex items-center justify-center">
          {icon}
        </div>
      </button>
    </div>
  );
};
