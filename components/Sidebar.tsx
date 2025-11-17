import React, { useState } from 'react';
import { MenuItem } from '../types';
import { 
  ChevronRight, 
  ChevronDown, 
  LayoutGrid, 
  Trees, 
  Activity, 
  FilePieChart, 
  Settings,
  Menu,
  Sprout
} from 'lucide-react';

interface SidebarProps {
  items: MenuItem[];
  onNavigate: (item: MenuItem) => void;
  isCollapsed: boolean;
  toggleCollapse: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ items, onNavigate, isCollapsed, toggleCollapse }) => {
  const [openMenus, setOpenMenus] = useState<string[]>(['net8x8', 'veille']);

  const toggleMenu = (id: string) => {
    if (openMenus.includes(id)) {
      setOpenMenus(openMenus.filter(m => m !== id));
    } else {
      setOpenMenus([...openMenus, id]);
    }
  };

  const getIcon = (iconName?: string) => {
    switch (iconName) {
      case 'Grid': return <LayoutGrid size={20} />;
      case 'Grid2X2': return <LayoutGrid size={20} />;
      case 'Activity': return <Activity size={20} />;
      case 'FileText': return <FilePieChart size={20} />;
      case 'Settings': return <Settings size={20} />;
      default: return <Trees size={20} />;
    }
  };

  return (
    <div className={`
      h-full bg-white border-r border-slate-200 shadow-xl
      transition-all duration-300 ease-in-out flex flex-col z-30
      ${isCollapsed ? 'w-20' : 'w-72'}
    `}>
      {/* Logo Area - Official Branding Style */}
      <div className={`h-28 flex flex-col items-center justify-center border-b border-slate-100 relative ${isCollapsed ? 'px-0' : 'px-4'}`}>
        {!isCollapsed ? (
           <div className="flex flex-col items-center text-center animate-fade-in">
             {/* Official Emblem Simulation */}
             <div className="w-12 h-12 mb-2 relative">
                <div className="absolute inset-0 bg-red-700 transform rotate-45 rounded-sm shadow-lg flex items-center justify-center">
                   <div className="w-8 h-8 border-2 border-yellow-400 flex items-center justify-center">
                      <Sprout className="text-yellow-400" size={20} fill="currentColor" />
                   </div>
                </div>
             </div>
             <div className="flex flex-col leading-tight">
                <span className="text-[9px] font-serif font-bold text-slate-500 uppercase tracking-widest">Royaume du Maroc</span>
                <span className="font-extrabold text-emerald-900 tracking-tight text-sm uppercase mt-0.5">Eaux et Forêts</span>
             </div>
           </div>
        ) : (
          <div className="w-10 h-10 bg-red-700 rotate-45 rounded-sm flex items-center justify-center shadow-md">
             <Sprout className="text-yellow-400 -rotate-45" size={20} fill="currentColor" />
          </div>
        )}
        
        <button 
          onClick={toggleCollapse}
          className="absolute top-2 right-2 p-1.5 rounded-lg hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition-colors"
        >
          <Menu size={16} />
        </button>
      </div>

      {/* Menu Items */}
      <div className="flex-1 overflow-y-auto py-6 px-3 space-y-1 custom-scrollbar">
        {items.map((item) => {
          const isOpen = openMenus.includes(item.id);
          const hasChildren = item.children && item.children.length > 0;

          return (
            <div key={item.id} className="mb-1">
              <button
                onClick={() => hasChildren ? toggleMenu(item.id) : onNavigate(item)}
                className={`
                  w-full flex items-center justify-between px-3 py-3.5 rounded-xl transition-all duration-200
                  ${hasChildren ? 'text-slate-700 hover:bg-slate-50' : 'text-slate-700 hover:bg-emerald-50 hover:text-emerald-800 hover:shadow-sm'}
                  group font-bold
                `}
              >
                <div className="flex items-center gap-3.5">
                  <span className={`p-2 rounded-lg ${isOpen ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-100 text-slate-500 group-hover:bg-emerald-100 group-hover:text-emerald-700'} transition-colors shadow-sm`}>
                    {getIcon(item.icon)}
                  </span>
                  {!isCollapsed && <span className="text-sm tracking-wide">{item.label}</span>}
                </div>
                {!isCollapsed && hasChildren && (
                  <span className="text-slate-400 group-hover:text-slate-600">
                    {isOpen ? <ChevronDown size={16} strokeWidth={3} /> : <ChevronRight size={16} strokeWidth={3} />}
                  </span>
                )}
              </button>

              {!isCollapsed && isOpen && hasChildren && (
                <div className="mt-1 ml-4 pl-4 border-l-2 border-slate-100 space-y-1">
                  {item.children?.map((child) => (
                    <button
                      key={child.id}
                      onClick={() => onNavigate(child)}
                      className="w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm text-slate-500 hover:text-emerald-800 hover:bg-emerald-50 transition-all font-semibold"
                    >
                       <div className="w-1.5 h-1.5 rounded-full bg-slate-300 group-hover:bg-emerald-500 transition-colors"></div>
                       {child.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
      
      {/* Footer Info */}
      {!isCollapsed && (
        <div className="p-4 border-t border-slate-200 bg-slate-50 text-center">
           <p className="text-[10px] text-slate-400 font-medium">© 2025 CNGRCF - v2.1</p>
        </div>
      )}
    </div>
  );
};

export default Sidebar;