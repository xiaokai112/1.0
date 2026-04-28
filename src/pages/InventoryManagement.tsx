import React from 'react';
import { 
  Package, 
  AlertCircle, 
  ArrowUpRight, 
  Search, 
  Filter, 
  Plus, 
  RefreshCw,
  TrendingDown,
  ExternalLink,
  ChevronRight
} from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { motion } from 'motion/react';

const INVENTORY_ALERTS = [
  { name: '茚虫威粉剂 (0.1%)', stock: '25kg', min: '100kg', status: 'short', provider: '拜耳（中国）' },
  { name: '氟虫腈饵剂', stock: '12kg', min: '50kg', status: 'short', provider: '红蚁科技' },
];

const ITEMS = [
  { id: 'MT-001', name: '茚虫威粉剂 (0.1%)', spec: '25kg/箱', stock: '25', min: '100', provider: '拜耳（中国）', status: 'warning', price: '¥850.00' },
  { id: 'MT-002', name: '全自动点火式施乐器', spec: '单台', stock: '142', min: '20', provider: '南宁农机厂', status: 'normal', price: '¥1,260.00' },
  { id: 'MT-003', name: '作业防护服（加强型）', spec: '套', stock: '340', min: '50', provider: '恒安劳保', status: 'normal', price: '¥125.00' },
  { id: 'MT-004', name: '氟虫腈饵剂', spec: '500g/瓶', stock: '12', min: '50', provider: '红蚁科技', status: 'danger', price: '¥42.00' },
  { id: 'MT-005', name: 'GPS手持终端（二代）', spec: '台', stock: '58', min: '10', provider: '北斗导航', status: 'normal', price: '¥2,400.00' },
];

export default function InventoryManagement() {
  return (
    <div className="space-y-10 py-4">
      {/* Alert Cards Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {INVENTORY_ALERTS.map((alert, i) => (
          <div key={i} className="bg-white rounded-[40px] p-10 flex items-center justify-between shadow-soft border border-gray-50 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-danger/5 rounded-bl-[100px] -mr-10 -mt-10 group-hover:scale-110 transition-transform" />
            <div className="flex items-center gap-6 relative z-10">
               <div className="w-20 h-20 bg-danger/5 text-danger rounded-[24px] flex items-center justify-center shadow-lg shadow-danger/5">
                 <TrendingDown size={36} strokeWidth={2.5} />
               </div>
               <div>
                  <h4 className="text-xl font-black text-text-primary tracking-tight">库存告急：{alert.name}</h4>
                  <div className="flex items-center gap-3 mt-2 text-text-secondary">
                    <span className="text-xs font-bold uppercase tracking-widest opacity-60">Status: critical</span>
                    <div className="w-1 h-1 bg-gray-300 rounded-full" />
                    <p className="text-sm font-black">
                      现存 <span className="text-danger">{alert.stock}</span> (水位: {alert.min})
                    </p>
                  </div>
               </div>
            </div>
            <button className="flex items-center gap-3 px-8 py-5 bg-danger text-white rounded-[24px] text-sm font-black hover:shadow-2xl hover:translate-y-[-2px] active:scale-95 transition-all shadow-xl shadow-danger/20 relative z-10">
               <RefreshCw size={18} className="group-hover:rotate-180 transition-transform duration-500" />
               发起补货
            </button>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-[40px] border border-gray-50 shadow-soft overflow-hidden">
        <div className="p-10 border-b border-gray-50 flex items-center justify-between sticky top-0 bg-white/80 backdrop-blur-md z-[10]">
          <div className="flex flex-col gap-6">
            <div className="flex items-center gap-8 border-b border-gray-50 pb-4">
              {['全域物资台账', '商城销售订单', '社区团购配置'].map((tab, i) => (
                <button key={tab} className={cn(
                  "pb-2 text-xs font-black uppercase tracking-widest transition-all relative",
                  i === 0 ? "text-primary" : "text-text-secondary hover:text-text-primary"
                )}>
                  {tab}
                  {i === 0 && <motion.div layoutId="invTab" className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary rounded-full" />}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-8">
              <div>
                <h4 className="text-2xl font-black text-text-primary tracking-tight">物资供应指挥中心</h4>
                <p className="text-[10px] font-black text-text-secondary uppercase tracking-[0.2em] mt-1 opacity-60">Global Supply & Distribution Repository</p>
              </div>
              <div className="h-10 w-px bg-gray-100 mx-2" />
              <div className="flex items-center gap-10">
                 <div className="space-y-1">
                   <span className="text-[10px] font-black text-text-secondary uppercase tracking-widest opacity-40">In Stock Total</span>
                   <p className="text-xl font-black text-text-primary leading-none">124 <span className="text-[10px] opacity-40">Categories</span></p>
                 </div>
                 <div className="space-y-1">
                   <span className="text-[10px] font-black text-text-secondary uppercase tracking-widest opacity-40">Security Alert</span>
                   <p className="text-xl font-black text-danger leading-none">08 <span className="text-[10px] opacity-40">Items</span></p>
                 </div>
              </div>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
             <div className="relative group">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary transition-colors" size={16} />
                <input type="text" placeholder="搜索商品名称、型号、供应商..." className="pl-12 pr-6 py-4 bg-gray-50 border border-transparent rounded-[24px] text-xs w-72 focus:bg-white focus:border-primary/20 outline-none transition-all font-black" />
             </div>
             <button className="flex items-center gap-3 px-8 py-4 bg-primary text-white rounded-[24px] text-sm font-black hover:shadow-2xl hover:translate-y-[-2px] active:scale-95 transition-all shadow-xl shadow-primary/20">
                <Plus size={18} /> 物资上下架
             </button>
          </div>
        </div>

        <div className="overflow-x-auto hscroll">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50/50 border-b border-gray-50">
                 <th className="px-10 py-6 text-[10px] font-black text-text-secondary uppercase tracking-[0.2em]">物资识别码</th>
                 <th className="px-10 py-6 text-[10px] font-black text-text-secondary uppercase tracking-[0.2em]">规格与参量</th>
                 <th className="px-10 py-6 text-[10px] font-black text-text-secondary uppercase tracking-[0.2em]">实物库存</th>
                 <th className="px-10 py-6 text-[10px] font-black text-text-secondary uppercase tracking-[0.2em]">核心供应商</th>
                 <th className="px-10 py-6 text-[10px] font-black text-text-secondary uppercase tracking-[0.2em]">流转状态</th>
                 <th className="px-10 py-6 text-[10px] font-black text-text-secondary uppercase tracking-[0.2em] text-right">资产管护</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {ITEMS.map((item, idx) => (
                <motion.tr 
                  key={item.id} 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  className="hover:bg-primary/[0.02] transition-colors group cursor-pointer"
                >
                  <td className="px-10 py-8">
                    <div className="flex items-center gap-5">
                      <div className="w-12 h-12 bg-gray-50 rounded-[18px] flex items-center justify-center text-text-secondary group-hover:bg-primary/5 group-hover:text-primary transition-all">
                        <Package size={22} strokeWidth={1.5} />
                      </div>
                      <div>
                        <p className="text-base font-black text-text-primary group-hover:text-primary transition-colors tracking-tight">{item.name}</p>
                        <p className="text-[10px] text-text-secondary font-mono mt-1 opacity-60">ID: {item.id}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-10 py-8">
                    <span className="text-xs font-black text-text-primary bg-gray-50 px-4 py-2 rounded-xl border border-gray-100">{item.spec}</span>
                  </td>
                  <td className="px-10 py-8">
                    <div className="space-y-2">
                      <p className={cn(
                        "text-lg font-black",
                        item.status === 'danger' ? 'text-danger' : 
                        item.status === 'warning' ? 'text-warning' : 'text-text-primary'
                      )}>{item.stock}</p>
                      <div className="w-20 h-1.5 bg-gray-50 rounded-full overflow-hidden border border-gray-100">
                        <div className={cn("h-full", 
                          item.status === 'danger' ? 'bg-danger' : 
                          item.status === 'warning' ? 'bg-warning' : 'bg-success'
                        )} style={{ width: (parseInt(item.stock) / 200 * 100) + '%' }} />
                      </div>
                    </div>
                  </td>
                  <td className="px-10 py-8">
                    <span className="text-xs font-black text-text-primary opacity-70 underline decoration-primary/20">{item.provider}</span>
                  </td>
                  <td className="px-10 py-8">
                    <div className="flex items-center gap-3">
                       <div className={cn(
                        "w-2.5 h-2.5 rounded-full ring-4",
                        item.status === 'danger' ? 'bg-danger ring-danger/10' : item.status === 'warning' ? 'bg-warning ring-warning/10' : 'bg-success ring-success/10'
                      )} />
                      <span className="text-xs font-black text-text-primary uppercase tracking-tight">
                        {item.status === 'danger' ? 'Stock Insufficient' : item.status === 'warning' ? 'Inventory Low' : 'Supply Optimal'}
                      </span>
                    </div>
                  </td>
                  <td className="px-10 py-8 text-right">
                    <div className="flex items-center justify-end gap-3">
                       <button className="px-5 py-2.5 bg-gray-50 text-text-primary rounded-xl text-xs font-black hover:bg-primary hover:text-white transition-all active:scale-95 shadow-sm">
                          记录审计
                       </button>
                       <button className="px-5 py-2.5 bg-primary/5 text-primary rounded-xl text-xs font-black hover:bg-primary hover:text-white transition-all active:scale-95 shadow-sm">
                          发起采购
                       </button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
        
        <div className="p-8 bg-gray-50/50 border-t border-gray-50 flex items-center justify-between">
           <p className="text-[10px] font-black text-text-secondary uppercase tracking-[0.1em] opacity-60">Showing entries 1-5 of 124 in global repository</p>
           <div className="flex items-center gap-3">
              <button className="w-12 h-12 bg-white border border-gray-100 rounded-2xl flex items-center justify-center text-text-secondary hover:bg-gray-100 transition-all active:scale-95 shadow-sm">
                 <Filter size={18} strokeWidth={3} className="rotate-90" />
              </button>
              <div className="flex items-center bg-white border border-gray-50 p-1 rounded-2xl shadow-soft">
                 <button className="w-10 h-10 bg-primary text-white rounded-xl text-xs font-black">1</button>
                 <button className="w-10 h-10 text-text-secondary hover:bg-gray-50 rounded-xl text-xs font-black transition-all">2</button>
                 <button className="w-10 h-10 text-text-secondary hover:bg-gray-50 rounded-xl text-xs font-black transition-all">3</button>
                 <div className="w-10 h-10 flex items-center justify-center text-gray-300">...</div>
                 <button className="w-10 h-10 text-text-secondary hover:bg-gray-50 rounded-xl text-xs font-black transition-all">
                   <ChevronRight size={16} />
                 </button>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}
