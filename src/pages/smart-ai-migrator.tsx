
import React from 'react';
import Header from '@/components/bigrator/Header';
import MigrationTool from '@/components/bigrator/MigrationTool';
import TryForFreeRedirectButton from '@/components/home/BackButton';
import LayoutHeader from '@/components/layout/header';

const BigratorIndex: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col bg-secondary">
      <LayoutHeader />
      <Header />
      <main className="flex-1 py-[75px]">
        <MigrationTool />
      </main>
      <footer className="bg-white p-3 text-center text-sm text-gray-500 border-t border-gray-200">
       
         &copy; {new Date().getFullYear()} REPOZ.AI. All rights reserved.
      </footer>
    </div>
  );
};

export default BigratorIndex;
