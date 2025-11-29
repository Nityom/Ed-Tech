import React from 'react';
import { Menu } from 'lucide-react';

const MobileHeader = ({ onOpenSidebar }) => {
  return (
    <header className="md:hidden bg-white border-b border-gray-200 p-4 flex items-center justify-between">
      <div className="flex items-center gap-2">
        <button onClick={onOpenSidebar} className="text-gray-600">
          <Menu size={24} />
        </button>
        <span className="font-bold text-indigo-600">Ed-Tech</span>
      </div>
    </header>
  );
};

export default MobileHeader;
