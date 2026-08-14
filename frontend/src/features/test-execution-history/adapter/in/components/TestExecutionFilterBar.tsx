import React from 'react';
import { FiSearch, FiFilter, FiArchive } from 'react-icons/fi';
import type { TestExecutionFilterOptions } from '../../../domain/TestExecutionRecord';

interface TestExecutionFilterBarProps {
  filters: TestExecutionFilterOptions;
  onFilterChange: (updated: Partial<TestExecutionFilterOptions>) => void;
  isAdmin: boolean;
}

export const TestExecutionFilterBar: React.FC<TestExecutionFilterBarProps> = ({
  filters,
  onFilterChange,
  isAdmin
}) => {
  return (
    <div className="bg-slate-800/80 backdrop-blur border border-slate-700/60 rounded-xl p-4 mb-6 shadow-lg">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-center">
        {/* Search Query */}
        <div className="relative">
          <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
          <input
            type="text"
            placeholder="Buscar por ID, test u operador..."
            value={filters.searchQuery || ''}
            onChange={(e) => onFilterChange({ searchQuery: e.target.value })}
            className="w-full bg-slate-900/90 border border-slate-700/80 rounded-lg pl-9 pr-3 py-2 text-sm text-slate-200 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition"
          />
        </div>

        {/* Status Select */}
        <div className="relative">
          <FiFilter className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
          <select
            value={filters.status || ''}
            onChange={(e) => onFilterChange({ status: e.target.value })}
            className="w-full bg-slate-900/90 border border-slate-700/80 rounded-lg pl-9 pr-3 py-2 text-sm text-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition appearance-none cursor-pointer"
          >
            <option value="">Todos los Estados</option>
            <option value="PASSED">Pasados (PASSED)</option>
            <option value="FAILED">Fallados (FAILED)</option>
            <option value="ABORTED">Abortados (ABORTED)</option>
            <option value="IN_PROGRESS">En Progreso</option>
          </select>
        </div>

        {/* Date From */}
        <div>
          <input
            type="date"
            value={filters.dateFrom || ''}
            onChange={(e) => onFilterChange({ dateFrom: e.target.value })}
            className="w-full bg-slate-900/90 border border-slate-700/80 rounded-lg px-3 py-2 text-sm text-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition"
          />
        </div>

        {/* Include Archived Toggle (Admin or view mode) */}
        {isAdmin && (
          <div className="flex items-center space-x-2">
            <label className="flex items-center space-x-2 text-sm font-medium text-slate-300 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={filters.includeArchived || false}
                onChange={(e) => onFilterChange({ includeArchived: e.target.checked })}
                className="w-4 h-4 rounded border-slate-700 bg-slate-900 text-blue-600 focus:ring-blue-500/50 cursor-pointer"
              />
              <span className="flex items-center space-x-1">
                <FiArchive className="w-4 h-4 text-rose-400" />
                <span>Mostrar Archivados</span>
              </span>
            </label>
          </div>
        )}
      </div>
    </div>
  );
};
