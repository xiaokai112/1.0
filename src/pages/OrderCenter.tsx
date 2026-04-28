import React, { useState } from 'react';
import { 
  Search, 
  Filter, 
  MoreHorizontal, 
  Eye, 
  MapPin, 
  Phone, 
  Clock,
  ArrowRight,
  ShieldCheck,
  Zap,
  CheckCircle2,
  AlertCircle,
  Users
} from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { motion, AnimatePresence } from 'motion/react';

const ORDERS = [
  { id: 'ORD-20240428-001', location: '南宁市西乡塘区大学东路', type: '紧急处置', priority: 'high', time: '12:05', status: 'pending', user: '张文明 (市民)', aiResult: '98% 概率红火蚁' },
  { id: 'ORD-20240428-002', location: '青秀区民族大道沿线绿化带', type: '公益消杀', priority: 'medium', time: '11:30', status: 'processing', user: '王建国 (市政)', worker: '李队长团队' },
  { id: 'ORD-20240428-003', location: '江南区友谊路南航基地', type: '农林防控', priority: 'low', time: '10:45', status: 'completed', user: '南航基地后勤', worker: '陈工' },
  { id: 'ORD-20240428-004', location: '良庆区五象总部基地', type: '紧急处置', priority: 'high', time: '09:20', status: 'pending', user: '周女士 (市民)', aiResult: '疑似等级: 高' },
  { id: 'ORD-20240428-005', location: '兴宁区昆仑大道155号', type: '常规消杀', priority: 'medium', time: '08:55', status: 'processing', user: '社区办', worker: '黄工' },
];

export default function OrderCenter() {
  const [selectedOrder, setSelectedOrder] = useState<typeof ORDERS[0] | null>(null);

  return (
    <div className="space-y-10 py-4">
      {/* Filters Area */}
      <div className="bg-white p-6 rounded-[32px] border border-gray-50 flex flex-col gap-6 shadow-soft">
        <div className="flex items-center gap-8 border-b border-gray-50 pb-4">
           {['全量工单', '公益消杀', '商业服务', '政府项目', '投诉与售后'].map((cat, i) => (
             <button key={cat} className={cn(
               "pb-2 text-xs font-black uppercase tracking-widest transition-all relative",
               i === 0 ? "text-primary" : "text-text-secondary hover:text-text-primary"
             )}>
               {cat}
               {i === 0 && <motion.div layoutId="catTab" className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary rounded-full" />}
             </button>
           ))}
        </div>
        <div className="flex flex-wrap items-center justify-between gap-6">
          <div className="flex items-center gap-6 flex-1 min-w-[300px]">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary transition-colors" size={18} />
            <input 
              type="text" 
              placeholder="搜索订单编号、位置或人员..." 
              className="w-full pl-12 pr-6 py-3.5 bg-gray-50 border border-transparent focus:bg-white focus:border-primary/20 rounded-[20px] text-sm font-bold text-text-primary outline-none transition-all"
            />
          </div>
          <button className="flex items-center gap-3 px-6 py-3.5 bg-gray-50 text-text-secondary rounded-[20px] text-sm font-black hover:bg-gray-100 active:scale-95 transition-all">
            <Filter size={18} />
            高级筛选
          </button>
        </div>
        
        <div className="flex items-center gap-4">
          <button className="px-6 py-3.5 border border-primary/20 text-primary rounded-[20px] text-sm font-black hover:bg-primary/5 active:scale-95 transition-all">
            批量智能审核
          </button>
          <button className="flex items-center gap-3 px-8 py-3.5 bg-primary text-white rounded-[20px] text-sm font-black hover:shadow-xl hover:translate-y-[-2px] active:scale-95 transition-all shadow-lg shadow-primary/20">
            <Zap size={18} fill="white" className="animate-pulse" />
            一键智能派单
          </button>
        </div>
      </div>
    </div>

      {/* Main Table Area */}
      <div className="bg-white rounded-[40px] border border-gray-50 overflow-hidden shadow-soft">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50/50 border-b border-gray-50">
                <th className="px-8 py-6 text-[10px] font-black text-text-secondary uppercase tracking-[0.2em]">订单编号</th>
                <th className="px-8 py-6 text-[10px] font-black text-text-secondary uppercase tracking-[0.2em]">现场位置</th>
                <th className="px-8 py-6 text-[10px] font-black text-text-secondary uppercase tracking-[0.2em]">订单类型</th>
                <th className="px-8 py-6 text-[10px] font-black text-text-secondary uppercase tracking-[0.2em]">风险程度</th>
                <th className="px-8 py-6 text-[10px] font-black text-text-secondary uppercase tracking-[0.2em]">时间流控</th>
                <th className="px-8 py-6 text-[10px] font-black text-text-secondary uppercase tracking-[0.2em]">实时状态</th>
                <th className="px-8 py-6 text-[10px] font-black text-text-secondary uppercase tracking-[0.2em] text-right">管理操作</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {ORDERS.map((order) => (
                <tr key={order.id} className="hover:bg-primary/[0.02] transition-colors group cursor-pointer">
                  <td className="px-8 py-6">
                    <span className="text-sm font-black text-text-primary group-hover:text-primary transition-colors">#{order.id.split('-').pop()}</span>
                    <p className="text-[10px] text-text-secondary font-mono mt-1 opacity-60">{order.id}</p>
                  </td>
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gray-50 rounded-xl flex items-center justify-center text-text-secondary group-hover:bg-primary/10 group-hover:text-primary transition-all">
                        <MapPin size={18} />
                      </div>
                      <div className="max-w-[200px]">
                        <p className="text-sm font-black text-text-primary truncate">{order.location}</p>
                        <p className="text-[10px] text-text-secondary font-medium mt-0.5 opacity-60">南宁市 · 重点防控区</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <span className="text-xs font-black text-text-primary bg-gray-50 px-3 py-1.5 rounded-lg border border-gray-100">{order.type}</span>
                  </td>
                  <td className="px-8 py-6">
                     <div className={cn(
                       "inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-[10px] font-black border uppercase tracking-wider",
                       order.priority === 'high' ? 'bg-danger/5 text-danger border-danger/10' : 
                       order.priority === 'medium' ? 'bg-warning/5 text-warning border-warning/10' : 'bg-primary/5 text-primary border-primary/10'
                     )}>
                        <div className={cn("w-1.5 h-1.5 rounded-full", 
                          order.priority === 'high' ? 'bg-danger' : 
                          order.priority === 'medium' ? 'bg-warning' : 'bg-primary'
                        )} />
                        {order.priority === 'high' ? 'Critical' : order.priority === 'medium' ? 'Urgent' : 'Normal'}
                     </div>
                  </td>
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-2 text-text-secondary font-black">
                      <Clock size={14} />
                      <span className="text-xs font-mono">{order.time}</span>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-2">
                      <div className={cn(
                        "w-2 h-2 rounded-full shadow-lg",
                        order.status === 'pending' ? 'bg-warning shadow-warning/40 animate-pulse' : 
                        order.status === 'processing' ? 'bg-primary shadow-primary/40' : 'bg-success shadow-success/40'
                      )} />
                      <span className="text-xs font-black text-text-primary">
                        {order.status === 'pending' ? '待审核' : order.status === 'processing' ? '派单中' : '已完结'}
                      </span>
                    </div>
                  </td>
                  <td className="px-8 py-6 text-right">
                    <button 
                      onClick={() => setSelectedOrder(order)}
                      className="px-6 py-2.5 bg-gray-50 text-text-primary rounded-xl text-xs font-black hover:bg-primary hover:text-white hover:shadow-lg hover:shadow-primary/20 transition-all active:scale-95"
                    >
                      详细审阅
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <AnimatePresence>
        {selectedOrder && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedOrder(null)}
              className="fixed inset-0 bg-text-primary/40 backdrop-blur-md z-[100]"
            />
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 220 }}
              className="fixed right-0 top-0 bottom-0 w-full max-w-xl bg-[#F8FAFD] z-[101] shadow-2xl overflow-hidden flex flex-col"
            >
              <div className="p-8 pb-4 flex items-center justify-between">
                <div>
                   <h3 className="text-2xl font-black text-text-primary tracking-tight">蚁情工单指挥室</h3>
                   <p className="text-[11px] text-text-secondary font-bold uppercase tracking-[0.2em] mt-1 opacity-60">Operations Intelligence Command</p>
                </div>
                <button onClick={() => setSelectedOrder(null)} className="w-12 h-12 bg-white rounded-2xl shadow-soft flex items-center justify-center text-text-secondary hover:text-danger hover:rotate-90 transition-all">
                   <AlertCircle size={24} className="rotate-45" />
                </button>
              </div>
              
              <div className="px-8 pb-10 space-y-10 overflow-y-auto flex-1 hscroll">
                {/* ID Card */}
                <div className="bg-white p-8 rounded-[40px] border border-gray-50 shadow-soft space-y-8 mt-4">
                  <div className="flex items-center justify-between">
                     <span className="px-5 py-2 bg-primary/10 text-primary text-[10px] font-black rounded-full border border-primary/5 tracking-widest uppercase">
                        {selectedOrder.priority} Level
                     </span>
                     <span className="text-xs font-mono font-black text-text-secondary"># {selectedOrder.id}</span>
                  </div>
                  
                  <div className="aspect-[4/3] bg-gray-100 rounded-[32px] overflow-hidden relative group">
                      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
                      <div className="absolute inset-0 flex flex-col items-center justify-center text-gray-400">
                          <Eye size={48} strokeWidth={1} className="opacity-40 mb-4" />
                          <p className="text-xs font-black uppercase tracking-widest opacity-40">现场上报实时影像</p>
                      </div>
                      <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between">
                         <div className="px-4 py-2 bg-black/40 backdrop-blur-md rounded-xl text-[10px] font-black text-white">上报时间: {selectedOrder.time}</div>
                         <div className="px-4 py-2 bg-success text-white rounded-xl text-[10px] font-black shadow-lg shadow-success/30">AI 概率: 99.2%</div>
                      </div>
                  </div>

                  <div className="grid grid-cols-2 gap-6 pt-4">
                      <div className="space-y-2">
                        <label className="text-[10px] font-black text-text-secondary uppercase tracking-widest pl-1">地理位置</label>
                        <div className="p-5 bg-gray-50 rounded-[24px] border border-gray-100 flex items-center gap-3">
                           <MapPin size={18} className="text-primary" />
                           <span className="text-xs font-black text-text-primary leading-tight">{selectedOrder.location}</span>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-black text-text-secondary uppercase tracking-widest pl-1">申报人员</label>
                        <div className="p-5 bg-gray-50 rounded-[24px] border border-gray-100 flex items-center gap-3">
                           <Phone size={18} className="text-primary" />
                           <span className="text-xs font-black text-text-primary leading-tight">{selectedOrder.user}</span>
                        </div>
                      </div>
                  </div>
                </div>

                {/* Dispatch */}
                <div className="space-y-6">
                   <h4 className="text-sm font-black text-text-primary flex items-center gap-3 uppercase tracking-widest pl-2">
                      <Zap size={18} fill="#4169E1" className="text-primary" />
                      智能辅助调度建议
                   </h4>
                   <div className="space-y-4">
                      {[
                        { name: '市级数字化消杀一队', time: '12min 到达', cert: '高级执业员', load: '35%', color: 'bg-primary' },
                        { name: '西乡塘区机动大队', time: '19min 到达', cert: '中级消杀员', load: '72%', color: 'bg-warning' }
                      ].map((team, idx) => (
                        <div key={idx} className="group p-6 bg-white border border-gray-50 rounded-[32px] flex items-center justify-between hover:translate-y-[-4px] hover:shadow-xl hover:shadow-primary/5 transition-all cursor-pointer">
                           <div className="flex items-center gap-5">
                              <div className="w-14 h-14 bg-gray-50 rounded-2xl flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all">
                                 <Users size={24} />
                              </div>
                              <div>
                                 <p className="text-base font-black text-text-primary">{team.name}</p>
                                 <div className="flex items-center gap-3 mt-1.5">
                                    <span className="text-[10px] font-black text-primary bg-primary/5 px-2.5 py-1 rounded-lg uppercase tracking-wide">{team.time}</span>
                                    <span className="text-[10px] font-black text-success uppercase tracking-wide">{team.cert}</span>
                                 </div>
                              </div>
                           </div>
                           <div className="text-right">
                              <p className="text-[10px] font-black text-text-secondary mb-2 uppercase opacity-60">实时负载</p>
                              <div className="w-24 h-2 bg-gray-50 rounded-full overflow-hidden border border-gray-100 p-0.5">
                                 <div className={cn("h-full rounded-full", team.color)} style={{ width: team.load }} />
                              </div>
                           </div>
                        </div>
                      ))}
                   </div>
                </div>
              </div>

              <div className="p-10 pt-4 bg-white border-t border-gray-50 grid grid-cols-2 gap-6 relative shadow-[0_-20px_40px_rgba(0,0,0,0.02)]">
                 <button className="py-5 bg-gray-50 text-text-primary rounded-[24px] text-sm font-black hover:bg-gray-100 transition-all active:scale-95">驳回虚假上报</button>
                 <button className="py-5 bg-primary text-white rounded-[24px] text-sm font-black hover:shadow-2xl hover:shadow-primary/30 hover:translate-y-[-2px] transition-all active:scale-95 flex items-center justify-center gap-3 shadow-xl shadow-primary/20">
                    <CheckCircle2 size={20} />
                    确认指派任务
                 </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
