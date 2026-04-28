import React from 'react';
import { 
  Users, 
  ShieldCheck, 
  Lock, 
  Search, 
  Plus, 
  Settings2, 
  MoreHorizontal,
  Mail,
  Smartphone,
  Clock,
  CheckCircle2,
  XCircle,
  AlertCircle
} from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { motion } from 'motion/react';

const STATS = [
  { label: '全平台管理人员', value: '156', icon: Users, color: 'text-primary' },
  { label: '安全合规状态', value: '100%', icon: ShieldCheck, color: 'text-success' },
];

const USERS = [
  { id: 1, name: '管理员 (Admin)', role: '超级管理员', dept: '总控指挥中心', status: 'active', lastLogin: '10分钟前', email: 'admin@f-ant.gov.cn' },
  { id: 2, name: '陈建国', role: '运营经理', dept: '运营部', status: 'active', lastLogin: '2小时前', email: 'chen.jg@f-ant.gov.cn' },
  { id: 3, name: '李晓明', role: '审核专员', dept: '调度中心', status: 'active', lastLogin: '2024-04-27', email: 'li.xm@f-ant.gov.cn' },
  { id: 4, name: '张英', role: '财务审计', dept: '财务部', status: 'inactive', lastLogin: '2024-04-20', email: 'zhang.y@f-ant.gov.cn' },
  { id: 5, name: '周晓莉', role: '课程管理员', dept: '培训部', status: 'active', lastLogin: '昨天 15:42', email: 'zhou.xl@f-ant.gov.cn' },
];

export default function UserPermissions() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 py-4">
      {/* Sidebar Info Cards */}
      <div className="lg:col-span-3 space-y-8">
        {STATS.map((stat, i) => (
          <div key={i} className="bg-white p-8 rounded-[32px] border border-gray-50 shadow-soft group hover:bg-primary transition-all duration-500 overflow-hidden relative">
             <div className="absolute -right-4 -bottom-4 opacity-5 scale-150 group-hover:scale-110 transition-transform">
               <stat.icon size={120} />
             </div>
             <div className="flex flex-col gap-4 relative z-10">
                <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center shadow-sm group-hover:bg-white/20 transition-colors", 
                  i === 0 ? "bg-primary/5 text-primary group-hover:text-white" : "bg-success/5 text-success group-hover:text-white"
                )}>
                   <stat.icon size={26} strokeWidth={2.5} />
                </div>
                <div>
                   <p className="text-[10px] font-black text-text-secondary uppercase tracking-[0.2em] group-hover:text-white/60 transition-colors">{stat.label}</p>
                   <div className="flex items-baseline gap-2 mt-1">
                     <h3 className="text-4xl font-black text-text-primary group-hover:text-white transition-colors tracking-tight">{stat.value}</h3>
                     <span className="text-xs font-black text-success group-hover:text-white/80 transition-colors">+8.5%</span>
                   </div>
                </div>
             </div>
          </div>
        ))}

        <div className="bg-primary text-white p-10 rounded-[40px] relative overflow-hidden group shadow-2xl shadow-primary/20 hover:scale-[1.02] transition-all cursor-pointer">
           <div className="absolute top-[-40px] right-[-40px] opacity-10 group-hover:rotate-12 transition-transform">
             <ShieldCheck size={200} />
           </div>
           <h4 className="text-2xl font-black mb-4 relative z-10 tracking-tight">安全权限矩阵</h4>
           <p className="text-xs text-white/70 mb-8 relative z-10 leading-relaxed font-bold">基于全维度的 RBAC 安全控制模型，实现千人千面的精准权限分发。</p>
           <button className="w-full py-5 bg-white text-primary rounded-[24px] text-sm font-black flex items-center justify-center gap-3 relative z-10 shadow-xl hover:shadow-2xl active:scale-95 transition-all">
              <Settings2 size={18} /> 架构配置管理
           </button>
        </div>
      </div>

      {/* Main Table Area */}
      <div className="lg:col-span-9 bg-white rounded-[40px] border border-gray-50 overflow-hidden flex flex-col shadow-soft">
        <div className="px-10 py-6 border-b border-gray-50 flex items-center gap-10 bg-gray-50/30">
          {['人员名录', '权限矩阵', '操作审计日志'].map((tab, i) => (
            <button key={tab} className={cn(
              "py-4 text-xs font-black uppercase tracking-widest relative",
              i === 0 ? "text-primary" : "text-text-secondary hover:text-text-primary"
            )}>
              {tab}
              {i === 0 && <motion.div layoutId="permTab" className="absolute bottom-0 left-0 right-0 h-1 bg-primary rounded-full shadow-[0_0_12px_rgba(65,105,225,0.4)]" />}
            </button>
          ))}
        </div>
        <div className="p-10 border-b border-gray-50 flex items-center justify-between">
           <div className="flex items-center gap-6">
              <div className="w-16 h-16 bg-primary/5 text-primary rounded-2xl flex items-center justify-center">
                <Users size={28} />
              </div>
              <div>
                <h4 className="text-xl font-black text-text-primary tracking-tight">全平台运营人员名录</h4>
                <div className="flex items-center gap-2 mt-1 px-4 py-1.5 bg-success/5 rounded-full border border-success/10 w-fit">
                   <div className="w-2 h-2 bg-success rounded-full animate-pulse shadow-[0_0_8px_rgba(0,180,42,0.6)]" />
                   <span className="text-[10px] font-black text-success uppercase tracking-widest leading-none">Safe Network Core</span>
                </div>
              </div>
           </div>
           
           <div className="flex items-center gap-4">
              <div className="relative group">
                 <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary transition-colors" size={16} />
                 <input type="text" placeholder="搜索姓名、邮箱、部门..." className="pl-12 pr-6 py-4 bg-gray-50 border border-transparent rounded-[24px] text-xs w-72 focus:bg-white focus:border-primary/20 outline-none transition-all font-black text-text-primary" />
              </div>
              <button className="flex items-center gap-3 px-8 py-4 bg-primary text-white rounded-[24px] text-sm font-black hover:shadow-2xl hover:translate-y-[-2px] active:scale-95 transition-all shadow-xl shadow-primary/20">
                 <Plus size={18} /> 新增管理员
              </button>
           </div>
        </div>

        <div className="flex-1 overflow-x-auto hscroll">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50/50 border-b border-gray-50">
                 <th className="px-8 py-6 text-[10px] font-black text-text-secondary uppercase tracking-[0.2em] pl-10">核心人员信息</th>
                 <th className="px-8 py-6 text-[10px] font-black text-text-secondary uppercase tracking-[0.2em]">职位权限 / 部门</th>
                 <th className="px-8 py-6 text-[10px] font-black text-text-secondary uppercase tracking-[0.2em] text-center">系统激活状态</th>
                 <th className="px-8 py-6 text-[10px] font-black text-text-secondary uppercase tracking-[0.2em]">最后审计时间</th>
                 <th className="px-8 py-6 text-[10px] font-black text-text-secondary uppercase tracking-[0.2em] text-right">后台管控</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
               {USERS.map((user, idx) => (
                 <motion.tr 
                   key={user.id} 
                   initial={{ opacity: 0, x: -10 }}
                   animate={{ opacity: 1, x: 0 }}
                   transition={{ delay: idx * 0.05 }}
                   className="hover:bg-primary/[0.02] transition-colors group cursor-pointer"
                 >
                    <td className="px-8 py-6 pl-10">
                       <div className="flex items-center gap-6">
                          <div className={cn(
                            "w-14 h-14 rounded-[20px] flex items-center justify-center text-white font-black text-lg shadow-xl shadow-primary/10 group-hover:scale-110 transition-transform",
                            user.id === 1 ? "bg-primary" : "bg-gray-100 text-gray-400"
                          )}>
                             {user.id === 1 ? <ShieldCheck size={24} /> : user.name[0]}
                          </div>
                          <div>
                             <p className="text-base font-black text-text-primary group-hover:text-primary transition-colors">{user.name}</p>
                             <div className="flex items-center gap-2 mt-1.5 opacity-60">
                                <Mail size={12} className="text-text-secondary" />
                                <span className="text-[10px] font-black text-text-secondary font-mono">{user.email}</span>
                             </div>
                          </div>
                       </div>
                    </td>
                    <td className="px-8 py-6">
                       <div className="space-y-1">
                         <p className="text-sm font-black text-text-primary">{user.role}</p>
                         <p className="text-[10px] font-bold text-text-secondary uppercase tracking-widest opacity-60">{user.dept}</p>
                       </div>
                    </td>
                    <td className="px-8 py-6 text-center">
                       <div className="flex items-center justify-center">
                          {user.status === 'active' ? (
                            <div className="flex items-center gap-2 px-3 py-1.5 bg-success/5 text-success rounded-full text-[10px] font-black border border-success/10 uppercase tracking-widest">
                               <div className="w-1.5 h-1.5 bg-success rounded-full shadow-[0_0_8px_rgba(0,180,42,0.6)]" /> Active
                            </div>
                          ) : (
                            <div className="flex items-center gap-2 px-3 py-1.5 bg-gray-50 text-text-secondary rounded-full text-[10px] font-black border border-gray-100 uppercase tracking-widest">
                               <XCircle size={10} /> Locked
                            </div>
                          )}
                       </div>
                    </td>
                    <td className="px-8 py-6">
                       <div className="flex items-center gap-2.5 text-text-secondary font-black">
                         <Clock size={14} />
                         <span className="text-xs font-mono">{user.lastLogin}</span>
                       </div>
                    </td>
                    <td className="px-8 py-6 text-right">
                       <div className="flex items-center justify-end gap-3 translate-x-4 opacity-0 group-hover:opacity-100 group-hover:translate-x-0 transition-all">
                          <button className="p-3 bg-gray-50 text-text-secondary hover:bg-primary hover:text-white rounded-xl transition-all shadow-sm">
                             <Settings2 size={16} />
                          </button>
                          <button className="p-3 bg-gray-50 text-text-secondary hover:bg-danger hover:text-white rounded-xl transition-all shadow-sm">
                             <Lock size={16} />
                          </button>
                          <button className="p-3 bg-gray-50 text-text-secondary hover:bg-text-primary hover:text-white rounded-xl transition-all shadow-sm">
                             <MoreHorizontal size={16} />
                          </button>
                       </div>
                    </td>
                 </motion.tr>
               ))}
            </tbody>
          </table>
        </div>
        
        <div className="p-10 bg-gray-50/50 border-t border-gray-50 flex items-center gap-4">
           <div className="p-2 bg-white rounded-lg shadow-sm">
             <AlertCircle size={16} className="text-text-secondary" />
           </div>
           <p className="text-[10px] font-black text-text-secondary uppercase tracking-[0.1em]">Security Note: 全新账号建立后，系统将自动触发 SSL 多级安全验证邮件，请至预设网关查看初始安全密匙。</p>
        </div>
      </div>
    </div>
  );
}
