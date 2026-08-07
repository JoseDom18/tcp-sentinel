import React from 'react';
import { PageHeader } from './PageHeader';

interface PageProps {
  title: string;
  description?: string;
  actionElement?: React.ReactNode;
  children: React.ReactNode;
}

export const Page: React.FC<PageProps> = ({ title, description, actionElement, children }) => {
  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <PageHeader 
        title={title} 
        description={description} 
        actionElement={actionElement} 
      />
      
      <div className="w-full">
        {children}
      </div>
    </div>
  );
};
