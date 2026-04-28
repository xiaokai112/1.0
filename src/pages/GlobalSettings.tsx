import React, { useState } from 'react';
import { 
  Settings, 
  Globe, 
  Zap, 
  GraduationCap, 
  Package, 
  Users, 
  ShieldCheck, 
  Cpu, 
  Star,
  ChevronRight,
  Info,
  Save,
  Plus,
  RefreshCw,
  Search,
  Filter
} from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { motion, AnimatePresence } from 'motion/react';

type SubPage = 'base' | 'orders' | 'training' | 'inventory' | 'users' | 'security' | 'ai' | 'special';

interface ConfigItemProps {
  title: string;
  desc?: string;
  children: React.ReactNode;
}

const ConfigSection = ({ title, desc, children }: ConfigItemProps) => (
  <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-[0_2px_12px_rgba(0,0,0,0.02)] space-y-6">
    <div className="flex items-center justify-between border-b border-gray-50 pb-4">
      <div>
        <h4 className="text-sm font-bold text-text-primary">{title}</h4>
        {desc && <p className="text-[11px] text-text-secondary mt-1">{desc}</p>}
      </div>
      <div className="p-1.5 bg-bg-light rounded text-gray-400"><Info size={14} /></div>
    </div>
    <div className="space-y-6">
      {children}
    </div>
  </div>
);

export default function GlobalSettings() {
  const [activeSub, setActiveSub] = useState<SubPage>('base');

  const menuItems = [
    { id: 'base', label: '平台基础规则', icon: Globe },
    { id: 'orders', label: '智能派单调度', icon: Zap },
    { id: 'training', label: '培训证书管理', icon: GraduationCap },
    { id: 'inventory', label: '物资商城体系', icon: Package },
    { id: 'users', label: '用户权限架构', icon: Users },
    { id: 'security', label: '安全合规审计', icon: ShieldCheck },
    { id: 'ai', label: 'AI与地图感知', icon: Cpu },
    { id: 'special', label: '定制特色业务', icon: Star },
  ];

  const renderSubPage = () => {
    switch (activeSub) {
      case 'base':
        return (
          <div className="space-y-8">
            <ConfigSection title="平台基础元信息" desc="定制平台品牌展示要素及合规公示信息。">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <label className="text-[11px] font-black text-text-secondary uppercase tracking-widest pl-1">平台显示名称</label>
                  <input type="text" defaultValue="红火蚁智慧防控运营管理平台" className="w-full px-6 py-4 bg-gray-50 border border-transparent focus:bg-white focus:border-primary/20 rounded-[20px] text-sm font-bold text-text-primary outline-none transition-all" />
                </div>
                <div className="space-y-3">
                  <label className="text-[11px] font-black text-text-secondary uppercase tracking-widest pl-1">版权与备案公示</label>
                  <input type="text" defaultValue="© 2024 南宁市农业农村局 版权所有" className="w-full px-6 py-4 bg-gray-50 border border-transparent focus:bg-white focus:border-primary/20 rounded-[20px] text-sm font-bold text-text-primary outline-none transition-all" />
                </div>
              </div>
            </ConfigSection>
            <ConfigSection title="公益消杀核心业务逻辑" desc="配置免费服务的准入标准与自动化流转引擎。">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  { label: '日均消杀配额', val: '500', unit: '次/日' },
                  { label: '自动审核半径', val: '15', unit: 'KM' },
                  { label: '风险等级阈值', val: 'LV.4', unit: 'Score' },
                ].map(stat => (
                  <div key={stat.label} className="p-6 bg-gray-50/50 rounded-[24px] border border-gray-50 text-center group hover:bg-white hover:shadow-sm transition-all duration-300">
                    <p className="text-[10px] font-black text-text-secondary uppercase tracking-wider mb-2">{stat.label}</p>
                    <div className="text-2xl font-black text-text-primary tracking-tight">
                      {stat.val} <span className="text-xs font-bold text-text-secondary ml-1">{stat.unit}</span>
                    </div>
                  </div>
                ))}
              </div>
              <div className="flex items-center justify-between p-6 bg-primary/[0.03] border border-primary/5 rounded-[28px] mt-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-primary shadow-sm"><RefreshCw size={20} /></div>
                  <div>
                    <h5 className="text-sm font-black text-text-primary">开启 AI 自动准核引擎</h5>
                    <p className="text-[11px] text-text-secondary mt-1 font-medium">符合条件的公益订单将跳过人工干预直达调度池。</p>
                  </div>
                </div>
                <div className="w-12 h-6 bg-success rounded-full relative flex items-center px-1">
                   <div className="w-4 h-4 bg-white rounded-full shadow-sm translate-x-6" />
                </div>
              </div>
            </ConfigSection>
          </div>
        );
      case 'ai':
        return (
          <div className="space-y-8">
            <ConfigSection title="AI 识别内核配置" desc="调节红火蚁图片智能识别精度与服务器算力配比。">
              <div className="space-y-6">
                <div className="p-6 bg-gray-50 rounded-2xl border border-gray-100 flex items-center justify-between">
                  <div>
                    <p className="text-xs font-black text-text-primary">全局识别阈值 (Confidence Score)</p>
                    <p className="text-[10px] text-text-secondary mt-1">低于此数值将转入人工审核流程</p>
                  </div>
                  <div className="w-48 h-2 bg-primary/10 rounded-full relative">
                    <div className="absolute top-0 left-0 h-full w-[85%] bg-primary rounded-full" />
                    <div className="absolute -top-1.5 left-[85%] w-5 h-5 bg-white border-2 border-primary rounded-full shadow-md cursor-pointer" />
                  </div>
                </div>
              </div>
            </ConfigSection>
            <ConfigSection title="GIS 地图能力配置" desc="配置高德/腾讯地图数据源及 3D 热力图层规则。">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-6 border border-gray-100 rounded-2xl">
                  <p className="text-[10px] font-black text-text-secondary uppercase mb-3">地图服务提供商</p>
                  <select className="w-full bg-transparent text-sm font-black outline-none cursor-pointer">
                    <option>高德地图 (AMAP v2.0)</option>
                    <option>腾讯地图 (TMap SDK)</option>
                  </select>
                </div>
              </div>
            </ConfigSection>
          </div>
        );
      case 'security':
        return (
          <div className="space-y-8">
            <ConfigSection title="系统安全防护规则" desc="配置 IP 白名单及异常登录风控策略。">
              <div className="space-y-4">
                {['强制启用 2FA 双因子认证', '敏感信息全量脱敏展示', '定期自动备份数据库 (每日 03:00)'].map(item => (
                  <div key={item} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                    <span className="text-xs font-black text-text-primary tracking-tight">{item}</span>
                    <div className="w-10 h-5 bg-success rounded-full flex items-center px-1"><div className="w-3 h-3 bg-white rounded-full translate-x-5" /></div>
                  </div>
                ))}
              </div>
            </ConfigSection>
          </div>
        );
      case 'orders':
        return (
          <div className="space-y-8">
            <ConfigSection title="派单调度算法引擎" desc="动态调整算法对不同维度的敏感度。">
              <div className="space-y-10 py-6">
                {[
                  { label: '近距优先系数 (Spatial)', val: '92%', color: 'bg-primary' },
                  { label: '人员资质评分 (Expertise)', val: '80%', color: 'bg-success' },
                  { label: '时效响应紧急度 (Urgency)', val: '65%', color: 'bg-warning' },
                ].map(item => (
                  <div key={item.label} className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-xs font-black text-text-primary uppercase tracking-wide">{item.label}</span>
                      <span className="text-sm font-black text-text-primary">{item.val}</span>
                    </div>
                    <div className="w-full h-3 bg-gray-50 rounded-full overflow-hidden p-0.5 border border-gray-100">
                      <div className={cn("h-full rounded-full shadow-lg", item.color)} style={{ width: item.val }} />
                    </div>
                  </div>
                ))}
              </div>
            </ConfigSection>
          </div>
        );
      default:
        return (
          <div className="h-[500px] bg-gray-50/50 rounded-[40px] flex flex-col items-center justify-center text-center p-12 border border-dashed border-gray-200">
            <div className="w-20 h-20 bg-white rounded-[24px] flex items-center justify-center text-gray-200 shadow-soft mb-8">
               <Settings size={40} className="animate-spin-slow" />
            </div>
            <h4 className="text-xl font-black text-text-primary tracking-tight">业务模块联调中</h4>
            <p className="text-xs text-text-secondary mt-3 max-w-xs leading-relaxed font-medium">该子模块的功能逻辑正在与行业政务平台标准接口进行闭环测试，预计下个版本正式开放配置。</p>
          </div>
        );
    }
  };

  return (
    <div className="space-y-10 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-6">
           <div className="w-16 h-16 bg-white rounded-[20px] shadow-soft flex items-center justify-center text-primary border border-gray-50">
              <Settings size={28} />
           </div>
           <div>
             <h2 className="text-3xl font-black text-text-primary tracking-tight">全局系统设置</h2>
             <p className="text-sm text-text-secondary mt-1 font-medium opacity-70 tracking-wide">系统控制中心 · 仅限最高审计权限访问</p>
           </div>
        </div>
        <button className="flex items-center gap-3 px-8 py-4 bg-primary text-white rounded-[24px] text-sm font-black hover:shadow-2xl hover:translate-y-[-2px] active:scale-95 transition-all shadow-xl shadow-primary/20">
          <Save size={18} /> 同步全局策略
        </button>
      </div>

      <div className="flex gap-10 min-h-[640px]">
        {/* Sub Navigation */}
        <aside className="w-72 shrink-0 space-y-2">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveSub(item.id as SubPage)}
              className={cn(
                "w-full flex items-center justify-between px-6 py-5 rounded-[24px] text-sm font-black transition-all group",
                activeSub === item.id 
                  ? "bg-white text-primary shadow-soft border border-gray-50 translate-x-2" 
                  : "text-text-secondary hover:bg-white/80 hover:text-text-primary hover:shadow-sm"
              )}
            >
              <div className="flex items-center gap-4">
                <div className={cn(
                  "w-10 h-10 rounded-xl flex items-center justify-center transition-colors",
                  activeSub === item.id ? "bg-primary/5" : "bg-gray-50 group-hover:bg-white"
                )}>
                  <item.icon size={20} strokeWidth={activeSub === item.id ? 2.5 : 2} />
                </div>
                <span>{item.label}</span>
              </div>
              <ChevronRight size={14} className={cn(
                "transition-transform",
                activeSub === item.id ? "translate-x-1 opacity-100" : "opacity-0 group-hover:opacity-40"
              )} />
            </button>
          ))}
        </aside>

        {/* Sub Content */}
        <div className="flex-1 min-w-0">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSub}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            >
              {renderSubPage()}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
