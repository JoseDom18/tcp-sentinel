import React from 'react';
import { PageHeader } from './PageHeader';
import { FloatingActionButton } from './FloatingActionButton';

export interface PageActionConfig {
  icon: React.ReactNode;
  label: string;
  onClick: () => void;
}

interface PageProps {
  title: string;
  description?: string;
  action?: PageActionConfig;
  variant?: 'default' | 'red-fade' | 'indigo-fade';
  children: React.ReactNode;
}

export const Page: React.FC<PageProps> = ({ title, description, action, variant = 'red-fade', children }) => {
  return (
    <div className="space-y-6 animate-in fade-in duration-500 relative">
      <PageHeader 
        title={title} 
        description={description} 
        variant={variant}
      />

      
      <div className={`w-full ${action ? 'pb-24' : ''}`}>
        {children}
      </div>

      {action && (
        <FloatingActionButton
          icon={action.icon}
          tooltip={action.label}
          onClick={action.onClick}
        />
      )}
    </div>
  );
};
