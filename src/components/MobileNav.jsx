import React from 'react';
import { LayoutDashboard, ListOrdered, PieChart, BarChart3, Plus } from 'lucide-react';

export const MobileNav = ({
  activeTab,
  onTabChange,
  onOpenAddModal
}) => {
  const tabs = [
    { id: 'dashboard', label: 'Overview', icon: LayoutDashboard },
    { id: 'transactions', label: 'Records', icon: ListOrdered },
    { id: 'breakdown', label: 'Breakdown', icon: PieChart },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
  ];

  return (
    <div className="sm:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200 px-4 py-1.5 pb-3 shadow-lg">
      <div className="flex items-center justify-around relative">
        {tabs.slice(0, 2).map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={`flex flex-col items-center justify-center py-1 px-3 rounded-xl transition ${
                isActive ? 'text-indigo-600 font-bold' : 'text-slate-500 font-medium'
              }`}
            >
              <Icon className={`h-4.5 w-4.5 ${isActive ? 'scale-110 text-indigo-600' : ''} transition`} />
              <span className="text-[10px] mt-0.5">{tab.label}</span>
            </button>
          );
        })}

        {/* Center Floating Action Button */}
        <div className="relative -top-4">
          <button
            onClick={onOpenAddModal}
            aria-label="Add transaction"
            className="w-11 h-11 rounded-full bg-gradient-to-tr from-indigo-600 to-indigo-500 text-white flex items-center justify-center shadow-md shadow-indigo-600/40 border-3 border-white active:scale-95 transition transform"
          >
            <Plus className="h-5 w-5 stroke-[2.5]" />
          </button>
        </div>

        {tabs.slice(2, 4).map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={`flex flex-col items-center justify-center py-1 px-3 rounded-xl transition ${
                isActive ? 'text-indigo-600 font-bold' : 'text-slate-500 font-medium'
              }`}
            >
              <Icon className={`h-4.5 w-4.5 ${isActive ? 'scale-110 text-indigo-600' : ''} transition`} />
              <span className="text-[10px] mt-0.5">{tab.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
