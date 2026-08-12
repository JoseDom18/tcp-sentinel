import React from 'react';
import type { TestCheckpoint } from '../../../domain/types';
import type { Plc } from '../../../../plc-management/domain/types';
import { CheckpointItem } from './CheckpointItem';
import { FiList } from 'react-icons/fi';

interface CheckpointListProps {
  checkpoints: TestCheckpoint[];
  assignedPlcs: Plc[];
  onMoveUp: (index: number) => void;
  onMoveDown: (index: number) => void;
  onDelete: (index: number) => void;
  onUpdate?: (index: number, updated: TestCheckpoint) => void;
  disabled?: boolean;
}

export const CheckpointList: React.FC<CheckpointListProps> = ({
  checkpoints,
  assignedPlcs,
  onMoveUp,
  onMoveDown,
  onDelete,
  onUpdate,
  disabled = false
}) => {
  if (checkpoints.length === 0) {
    return (
      <div className="p-8 text-center border-2 border-dashed border-gray-200 dark:border-gray-700 rounded-xl bg-gray-50/50 dark:bg-gray-800/30">
        <FiList className="w-8 h-8 mx-auto text-gray-400 dark:text-gray-500 mb-2" />
        <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
          No se han agregado checkpoints aún.
        </p>
        <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">
          Añada preguntas o instrucciones de inspección para este test.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {checkpoints.map((checkpoint, index) => (
        <CheckpointItem
          key={checkpoint.id || `chk-${index}`}
          checkpoint={checkpoint}
          index={index}
          total={checkpoints.length}
          assignedPlcs={assignedPlcs}
          onMoveUp={onMoveUp}
          onMoveDown={onMoveDown}
          onDelete={onDelete}
          onUpdate={onUpdate}
          disabled={disabled}
        />
      ))}
    </div>
  );
};
