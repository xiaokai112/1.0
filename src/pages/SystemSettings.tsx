import React, { useState } from 'react';
import { 
  User as UserIcon, 
  Mail, 
  Shield, 
  Camera, 
  Save, 
  LogOut, 
  ChevronRight, 
  Lock,
  Bell,
  Smartphone,
  Moon,
  ShieldCheck
} from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { motion } from 'motion/react';

interface SystemSettingsProps {
  onLogout?: () => void;
}

export default function SystemSettings({ onLogout }: SystemSettingsProps) {
  return (
    <div className="max-w-5xl mx-auto space-y-10 py-6">
      <div className="flex items-center gap-6 mb-12">
        <div className="w-20 h-20 bg-primary/10 rounded-[24px] flex items-center justify-center text-primary shadow-soft">
          <UserIcon size={32} strokeWidth={2.5} />
        </div>
        <div>
          <h2 className="text-3xl font-black text-text-primary tracking-tight">个人账户设置</h2>
          <p className="text-sm text-text-secondary mt-1 font-medium opacity-70">Lily Admin · 管理您的私人规则与安全策略</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Left Col: Info */}
        <div className="lg:col-span-1 space-y-8">
            <div className="bg-white p-8 rounded-[32px] border border-gray-50 shadow-soft">
              <h4 className="text-[11px] font-black text-text-secondary mb-6 uppercase tracking-[0.2em] opacity-60">基本资料</h4>
              <div className="space-y-6 text-center">
                <div className="relative group mx-auto w-fit">
                  <div className="w-28 h-28 bg-primary rounded-[32px] flex items-center justify-center text-4xl font-black text-white shadow-xl shadow-primary/20 group-hover:scale-105 transition-transform">L</div>
                  <div className="absolute -bottom-2 -right-2 w-10 h-10 bg-white rounded-2xl shadow-lg flex items-center justify-center text-primary cursor-pointer border border-gray-50 scale-90 group-hover:scale-100 transition-transform">
                    <Camera size={18} />
                  </div>
                </div>
                <div>
                  <p className="text-xl font-black text-text-primary mt-4">Lily Admin</p>
                  <p className="text-xs text-text-secondary font-bold uppercase tracking-widest opacity-60 mt-1">Super Security Audit</p>
                </div>
                <div className="space-y-4 pt-6 border-t border-gray-50">
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-text-secondary font-bold uppercase">所属部门</span>
                    <span className="text-text-primary font-black">数字政务办</span>
                  </div>
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-text-secondary font-bold uppercase">用户序列</span>
                    <span className="text-text-primary font-black font-mono">#SN-99120</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white p-8 rounded-[32px] border border-gray-50 shadow-soft">
              <h4 className="text-[11px] font-black text-text-secondary mb-6 uppercase tracking-[0.2em] opacity-60">账号安全</h4>
              <div className="space-y-3">
                {[
                  { title: '修改密码', icon: Lock, color: 'bg-primary/5 text-primary' },
                  { title: '绑定微信 & 钉钉', icon: Smartphone, color: 'bg-success/5 text-success' },
                  { title: '双因子认证 (2FA)', icon: ShieldCheck, color: 'bg-warning/5 text-warning' },
                ].map((item, i) => (
                  <button key={i} className="w-full flex items-center justify-between p-4 rounded-2xl border border-gray-50 transition-all hover:bg-gray-50 hover:translate-x-1 group">
                    <div className="flex items-center gap-4">
                      <div className={cn("p-2.5 rounded-xl", item.color)}>
                        <item.icon size={16} />
                      </div>
                      <span className="text-sm font-black text-text-primary">{item.title}</span>
                    </div>
                    <ChevronRight size={14} className="text-gray-300 group-hover:text-primary transition-colors" />
                  </button>
                ))}
                
                <button 
                  onClick={onLogout}
                  className="w-full flex items-center justify-between p-4 rounded-2xl border border-danger/10 bg-danger/5 transition-all hover:bg-danger hover:text-white group mt-4 shadow-sm shadow-danger/5"
                >
                  <div className="flex items-center gap-4">
                    <div className="p-2.5 rounded-xl bg-white/20 text-danger group-hover:text-white">
                      <LogOut size={16} />
                    </div>
                    <span className="text-sm font-black">安全退出账号</span>
                  </div>
                  <ChevronRight size={14} className="text-danger/40 group-hover:text-white transition-colors" />
                </button>
              </div>
            </div>
        </div>

        {/* Right Col */}
        <div className="lg:col-span-2 space-y-8">
          <div className="bg-white p-10 rounded-[40px] border border-gray-50 shadow-soft space-y-10">
            <div className="flex items-center justify-between border-b border-gray-50 pb-6">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-warning/10 text-warning rounded-2xl"><Bell size={24} /></div>
                <h4 className="text-xl font-extrabold text-text-primary tracking-tight">业务通知规则</h4>
              </div>
            </div>
            
            <div className="space-y-12">
              <section className="space-y-6">
                <h5 className="text-[11px] font-black text-text-secondary uppercase tracking-[0.2em] flex items-center gap-3">
                  <div className="w-2 h-2 bg-primary rounded-full shadow-[0_0_8px_rgba(65,105,225,0.4)]" /> 核心业务通知设置
                </h5>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                   {[
                     { label: '蚁情上报实时提醒', sub: '发现新点位时即时触达' },
                     { label: '工单指派任务动态', sub: '任务被领取或完成时反馈' },
                     { label: '库存临界阈值预警', sub: '物资短缺时自动下发通知' },
                     { label: '培训考核通过反馈', sub: '证书核发时效通知' }
                   ].map(item => (
                      <div key={item.label} className="flex items-center justify-between p-6 bg-gray-50/50 rounded-[28px] border border-gray-50 hover:bg-white hover:shadow-sm transition-all duration-300 group">
                         <div>
                            <p className="text-xs font-black text-text-primary opacity-80 group-hover:opacity-100">{item.label}</p>
                            <p className="text-[10px] text-text-secondary mt-1 opacity-60">{item.sub}</p>
                         </div>
                         <div className="w-12 h-6 bg-success rounded-full relative flex items-center px-1.5"><div className="w-4 h-4 bg-white rounded-full translate-x-5" /></div>
                      </div>
                   ))}
                </div>
              </section>

              <section className="space-y-6">
                <h5 className="text-[11px] font-black text-text-secondary uppercase tracking-[0.2em] flex items-center gap-3">
                  <div className="w-2 h-2 bg-success rounded-full shadow-[0_0_8px_rgba(0,180,42,0.4)]" /> 消息推送触达渠道
                </h5>
                <div className="flex flex-wrap gap-4">
                   {['站内通知系统', '紧急短信短信', '微信小程序推送'].map(text => (
                      <div key={text} className="flex items-center gap-4 px-6 py-5 bg-gray-50/50 rounded-[24px] border border-gray-50 cursor-pointer hover:bg-white hover:shadow-sm transition-all group">
                         <div className="w-10 h-5 bg-gray-200 rounded-full relative flex items-center px-1 group-hover:bg-success transition-all"><div className="w-3 h-3 bg-white rounded-full" /></div>
                         <span className="text-xs font-black text-text-secondary group-hover:text-text-primary">{text}</span>
                      </div>
                   ))}
                </div>
              </section>
            </div>
          </div>

          <div className="bg-white p-10 rounded-[40px] border border-gray-50 shadow-soft">
            <div className="flex items-center gap-4 border-b border-gray-50 pb-6 mb-8">
              <div className="p-3 bg-primary/10 text-primary rounded-2xl"><Settings2 size={24} /></div>
              <h4 className="text-xl font-extrabold text-text-primary tracking-tight">个性化效率中心</h4>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
               <div className="space-y-3">
                 <label className="text-[11px] font-black text-text-secondary uppercase tracking-widest pl-1">列表每页默认载入</label>
                 <select className="w-full px-6 py-4 bg-gray-50 border border-transparent rounded-[24px] text-sm font-black text-text-primary outline-none focus:bg-white focus:border-primary/20 transition-all">
                    <option>50 条 / 次</option>
                    <option>100 条 / 次</option>
                 </select>
               </div>
               <div className="space-y-3">
                 <label className="text-[11px] font-black text-text-secondary uppercase tracking-widest pl-1">数据看板统计范围</label>
                 <select className="w-full px-6 py-4 bg-gray-50 border border-transparent rounded-[24px] text-sm font-black text-text-primary outline-none focus:bg-white focus:border-primary/20 transition-all">
                    <option>最近 30 天</option>
                    <option>最近 90 天</option>
                 </select>
               </div>
            </div>

            <div className="flex items-center justify-between p-6 bg-gray-50/50 border border-gray-50 rounded-[32px] hover:bg-white hover:shadow-sm transition-all duration-300">
               <div className="flex items-center gap-5">
                  <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-text-primary shadow-sm"><Moon size={24} /></div>
                  <div>
                    <h5 className="text-sm font-black text-text-primary">深色主题智能场景</h5>
                    <p className="text-[11px] text-text-secondary mt-1 font-bold opacity-60">自动感知环境光线及系统外观配置</p>
                  </div>
               </div>
               <div className="w-14 h-7 bg-gray-200 rounded-full relative flex items-center px-1.5"><div className="w-5 h-5 bg-white rounded-full shadow-md" /></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Settings2({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 7H4"/><path d="M20 12H4"/><path d="M20 17H4"/>
    </svg>
  );
}
