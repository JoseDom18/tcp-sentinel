import React from 'react';
import { FiCheckCircle, FiXCircle, FiMinusCircle, FiClock } from 'react-icons/fi';

interface ResultBadgeProps {
  result?: string | null;
  className?: string;
  size?: 'sm' | 'md';
}

export const ResultBadge: React.FC<ResultBadgeProps> = ({
  result,
  className = '',
  size = 'md'
}) => {
  const normalized = (result || '').toUpperCase();
  const px = size === 'sm' ? 'px-2 py-0.5 text-[11px]' : 'px-2.5 py-1 text-xs';
  const iconSize = size === 'sm' ? 'w-3 h-3' : 'w-3.5 h-3.5';

  switch (normalized) {
    case 'PASSED':
    case 'EXITOSO':
    case 'APROBADO':
      return (
        <span
          className={`inline-flex items-center ${px} rounded-lg font-bold bg-emerald-950/90 text-emerald-300 border-2 border-emerald-500 shadow-md shadow-emerald-950/80 ${className}`}
        >
          <FiCheckCircle className={`${iconSize} mr-1.5 text-emerald-400 shrink-0`} />
          <span>APROBADO</span>
        </span>
      );

    case 'FAILED':
    case 'FALLIDO':
      return (
        <span
          className={`inline-flex items-center ${px} rounded-lg font-bold bg-rose-950/90 text-rose-300 border-2 border-rose-500 shadow-md shadow-rose-950/80 ${className}`}
        >
          <FiXCircle className={`${iconSize} mr-1.5 text-rose-400 shrink-0`} />
          <span>FALLIDO</span>
        </span>
      );

    case 'ABORTED':
    case 'CANCELADO':
    case 'ABORTADO':
      return (
        <span
          className={`inline-flex items-center ${px} rounded-lg font-bold bg-amber-950/90 text-amber-300 border-2 border-amber-500 shadow-md shadow-amber-950/80 ${className}`}
        >
          <FiMinusCircle className={`${iconSize} mr-1.5 text-amber-400 shrink-0`} />
          <span>CANCELADO</span>
        </span>
      );

    case 'IN_PROGRESS':
    case 'EN_PROGRESO':
    case 'EN PROGRESO':
      return (
        <span
          className={`inline-flex items-center ${px} rounded-lg font-bold bg-sky-950/90 text-sky-300 border-2 border-sky-500 shadow-md shadow-sky-950/80 ${className}`}
        >
          <FiClock className={`${iconSize} mr-1.5 text-sky-400 shrink-0 animate-spin`} />
          <span>EN PROGRESO</span>
        </span>
      );

    case 'SKIPPED':
    case 'OMITIDO':
      return (
        <span
          className={`inline-flex items-center ${px} rounded-lg font-bold bg-slate-800 text-slate-300 border-2 border-slate-600 shadow-sm ${className}`}
        >
          <FiMinusCircle className={`${iconSize} mr-1.5 text-slate-400 shrink-0`} />
          <span>OMITIDO</span>
        </span>
      );

    default:
      return (
        <span
          className={`inline-flex items-center ${px} rounded-lg font-bold bg-slate-800 text-slate-200 border-2 border-slate-600 shadow-sm ${className}`}
        >
          <span>{result || 'N/A'}</span>
        </span>
      );
  }
};
