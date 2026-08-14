import React, { useState, useEffect } from 'react';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';

export interface ColumnDef<T> {
  header: string;
  accessorKey?: keyof T;
  cell?: (row: T) => React.ReactNode;
}

export interface DataTableProps<T> {
  data: T[];
  columns: ColumnDef<T>[];
  keyExtractor: (row: T) => string | number;
  pageSize?: number;
  enablePagination?: boolean;
}

export function DataTable<T>({
  data,
  columns,
  keyExtractor,
  pageSize = 10,
  enablePagination = true,
}: DataTableProps<T>) {
  const [currentPage, setCurrentPage] = useState(1);

  // Reset to page 1 whenever the dataset changes
  useEffect(() => {
    setCurrentPage(1);
  }, [data]);

  const totalItems = data.length;
  const totalPages = Math.ceil(totalItems / pageSize) || 1;

  // Clamp current page if total pages reduced
  const validCurrentPage = Math.min(Math.max(1, currentPage), totalPages);

  const startIndex = (validCurrentPage - 1) * pageSize;
  const endIndex = Math.min(startIndex + pageSize, totalItems);

  const visibleData = enablePagination ? data.slice(startIndex, endIndex) : data;

  const handlePrevPage = () => {
    if (validCurrentPage > 1) {
      setCurrentPage(validCurrentPage - 1);
    }
  };

  const handleNextPage = () => {
    if (validCurrentPage < totalPages) {
      setCurrentPage(validCurrentPage + 1);
    }
  };

  return (
    <div className="w-full rounded-xl border border-gray-200/50 dark:border-gray-700/50 bg-white/50 dark:bg-gray-900/50 backdrop-blur-xl shadow-lg flex flex-col overflow-hidden">
      <div className="w-full overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50/80 dark:bg-gray-800/80 border-b border-gray-200/80 dark:border-gray-700/80">
              {columns.map((col, index) => (
                <th
                  key={index}
                  className="px-6 py-4 text-sm font-semibold text-gray-700 dark:text-gray-200 tracking-wide whitespace-nowrap uppercase"
                >
                  {col.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 dark:divide-gray-800/50">
            {visibleData.length === 0 ? (
              <tr>
                <td colSpan={columns.length} className="px-6 py-12 text-center text-gray-500 dark:text-gray-400">
                  No hay datos disponibles
                </td>
              </tr>
            ) : (
              visibleData.map((row) => (
                <tr
                  key={keyExtractor(row)}
                  className="group hover:bg-indigo-50/50 dark:hover:bg-indigo-500/10 transition-all duration-200"
                >
                  {columns.map((col, colIndex) => (
                    <td
                      key={colIndex}
                      className="px-6 py-4 text-sm text-gray-600 dark:text-gray-300 whitespace-nowrap group-hover:text-gray-900 dark:group-hover:text-white transition-colors duration-200"
                    >
                      {col.cell ? col.cell(row) : col.accessorKey ? String(row[col.accessorKey] ?? '') : null}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination Footer */}
      {enablePagination && totalItems > 0 && (
        <div className="flex flex-col sm:flex-row items-center justify-between px-6 py-4 border-t border-gray-200/80 dark:border-gray-700/80 bg-gray-50/50 dark:bg-gray-800/50 gap-3">
          <div className="text-xs text-gray-500 dark:text-gray-400">
            Mostrando <span className="font-semibold text-gray-700 dark:text-gray-200">{startIndex + 1}</span> a{' '}
            <span className="font-semibold text-gray-700 dark:text-gray-200">{endIndex}</span> de{' '}
            <span className="font-semibold text-gray-700 dark:text-gray-200">{totalItems}</span> resultados
          </div>

          <div className="flex items-center space-x-3">
            <span className="text-xs text-gray-500 dark:text-gray-400 mr-2">
              Página <span className="font-semibold text-gray-700 dark:text-gray-200">{validCurrentPage}</span> de{' '}
              <span className="font-semibold text-gray-700 dark:text-gray-200">{totalPages}</span>
            </span>

            <button
              type="button"
              onClick={handlePrevPage}
              disabled={validCurrentPage === 1}
              className="flex items-center space-x-1 px-3 py-1.5 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-xs font-medium text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-600 disabled:opacity-40 disabled:cursor-not-allowed transition cursor-pointer"
            >
              <FiChevronLeft className="w-4 h-4" />
              <span>Anterior</span>
            </button>

            <button
              type="button"
              onClick={handleNextPage}
              disabled={validCurrentPage === totalPages}
              className="flex items-center space-x-1 px-3 py-1.5 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-xs font-medium text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-600 disabled:opacity-40 disabled:cursor-not-allowed transition cursor-pointer"
            >
              <span>Siguiente</span>
              <FiChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
