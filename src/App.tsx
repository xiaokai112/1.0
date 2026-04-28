import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  ClipboardList, 
  GraduationCap, 
  Package, 
  ShieldCheck,
  ChevronRight,
  Bell,
  Search,
  User as UserIcon,
  LogOut,
  Maximize2
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/src/lib/utils';

// Page Components (to be implemented)
import Dashboard from './pages/Dashboard';
import OrderCenter from './pages/OrderCenter';
import TrainingSystem from './pages/TrainingSystem';
import InventoryManagement from './pages/InventoryManagement';
import UserPermissions from './pages/UserPermissions';
import SystemSettings from './pages/SystemSettings';
import GlobalSettings from './pages/GlobalSettings';
import Login from './pages/Login';

type NavItem = {
  id: string;
  label: string;
  icon: React.ElementType;
};

const NAV_ITEMS: NavItem[] = [
  { id: 'dashboard', label: '数据驾驶舱', icon: LayoutDashboard },
  { id: 'orders', label: '订单调度中心', icon: ClipboardList },
  { id: 'training', label: '培训管理系统', icon: GraduationCap },
  { id: 'inventory', label: '物资库存管理', icon: Package },
  { id: 'permissions', label: '用户权限管理', icon: ShieldCheck },
  { id: 'global_settings', label: '全局系统设置', icon: Settings },
  { id: 'settings', label: '系统个人设置', icon: UserIcon },
];

function Settings(props: any) {
  return <svg {...props} width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/></svg>
}

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(true); // Default true for demo flow
  const [activeTab, setActiveTab] = useState('dashboard');

  if (!isLoggedIn) {
    return <Login onLogin={() => setIsLoggedIn(true)} />;
  }

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard': return <Dashboard />;
      case 'orders': return <OrderCenter />;
      case 'training': return <TrainingSystem />;
      case 'inventory': return <InventoryManagement />;
      case 'permissions': return <UserPermissions />;
      case 'global_settings': return <GlobalSettings />;
      case 'settings': return <SystemSettings onLogout={() => setIsLoggedIn(false)} />;
      default: return <Dashboard />;
    }
  };

  const activeLabel = NAV_ITEMS.find(item => item.id === activeTab)?.label || 
                    (activeTab === 'settings' ? '系统个人设置' : activeTab === 'global_settings' ? '全局系统设置' : '数据驾驶舱');

  return (
    <div className="flex h-screen w-full bg-[#EAEEF6] p-4 lg:p-6 overflow-hidden gap-6">
      {/* Sidebar */}
      <aside className="w-68 bg-white rounded-[32px] flex flex-col shrink-0 shadow-soft">
        <div className="p-8 pb-6 flex items-center gap-3">
          <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center font-bold text-white shadow-lg shadow-primary/20">蚁</div>
          <span className="font-extrabold text-xl tracking-tight text-text-primary">智控红火蚁</span>
        </div>
        
        <nav className="flex-1 px-4 py-4 space-y-1">
          {NAV_ITEMS.filter(i => i.id !== 'settings' && i.id !== 'global_settings').map((item) => (
            <button
              id={`nav-${item.id}`}
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={cn(
                "w-full flex items-center gap-4 px-5 py-4 transition-all rounded-2xl group relative",
                activeTab === item.id 
                  ? "text-white bg-primary shadow-lg shadow-primary/30" 
                  : "text-text-secondary hover:text-text-primary hover:bg-primary/5"
              )}
            >
              <item.icon size={22} strokeWidth={activeTab === item.id ? 2.5 : 2} />
              <span className="text-sm font-bold tracking-wide">{item.label}</span>
              
              {activeTab === item.id && (
                <motion.div 
                  layoutId="sidebar-bubble"
                  className="absolute right-2 w-1.5 h-1.5 bg-white rounded-full"
                />
              )}
            </button>
          ))}
        </nav>

        <div className="p-4 mt-auto space-y-1 border-t border-gray-50 pt-6">
          <button 
            onClick={() => setActiveTab('global_settings')}
            className={cn(
              "w-full flex items-center gap-4 px-5 py-4 transition-all rounded-2xl",
              activeTab === 'global_settings' 
                ? "text-white bg-primary shadow-lg" 
                : "text-text-secondary hover:text-text-primary hover:bg-primary/5"
            )}
          >
            <Settings size={20} />
            <span className="text-sm font-bold">全局设置</span>
          </button>
          <button 
            onClick={() => setActiveTab('settings')}
            className={cn(
              "w-full flex items-center gap-4 px-5 py-4 transition-all rounded-2xl",
              activeTab === 'settings' 
                ? "text-white bg-primary shadow-lg" 
                : "text-text-secondary hover:text-text-primary hover:bg-primary/5"
            )}
          >
            <UserIcon size={20} />
            <span className="text-sm font-bold">个人设置</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col min-w-0 bg-white rounded-[32px] overflow-hidden shadow-soft relative">
        {/* Header */}
        <header className="h-20 px-10 flex items-center justify-between z-10">
          <div className="flex items-center gap-2">
            <h2 className="text-2xl font-extrabold text-text-primary tracking-tight">{activeLabel}</h2>
          </div>

          <div className="flex items-center gap-8">
            <div className="relative w-64 group">
               <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary group-focus-within:text-primary transition-colors" size={18} />
               <input 
                 type="text" 
                 placeholder="快速搜索业务..." 
                 className="w-full bg-gray-50 border-none rounded-2xl pl-12 pr-4 py-2.5 text-sm focus:ring-2 focus:ring-primary/20 transition-all"
               />
            </div>

            <div className="flex items-center gap-4">
              <button className="w-11 h-11 bg-gray-50 rounded-2xl flex items-center justify-center text-text-secondary hover:text-primary hover:bg-primary/5 transition-all relative">
                <Bell size={20} strokeWidth={2} />
                <span className="absolute top-3 right-3 w-2 h-2 bg-danger rounded-full border-2 border-white" />
              </button>
              
              <div 
                onClick={() => setActiveTab('settings')}
                className="flex items-center gap-3 cursor-pointer group pl-2 border-l border-gray-100"
              >
                <div className="text-right hidden sm:block">
                  <p className="text-sm font-extrabold text-text-primary group-hover:text-primary transition-colors">Lily Admin</p>
                  <p className="text-[10px] text-text-secondary font-bold uppercase tracking-widest opacity-60">Super Admin</p>
                </div>
                <div className={cn(
                  "w-11 h-11 rounded-2xl flex items-center justify-center overflow-hidden transition-all",
                  activeTab === 'settings' 
                    ? "bg-primary text-white shadow-lg" 
                    : "bg-gray-100 text-gray-500 group-hover:bg-primary/5 group-hover:text-primary"
                )}>
                  <UserIcon size={22} strokeWidth={2} />
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <div className="flex-1 overflow-y-auto px-10 pb-10 scroll-smooth">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.02 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
              {renderContent()}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}
