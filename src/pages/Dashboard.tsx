import React from 'react';
import { 
  TrendingUp, 
  Users, 
  MapPin, 
  Package, 
  CheckCircle2, 
  AlertTriangle,
  ArrowUpRight,
  Clock,
  ExternalLink
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  LineChart,
  Line
} from 'recharts';
import { motion } from 'motion/react';
import { cn } from '@/src/lib/utils';

const KPI_DATA = [
  { label: '累计蚁情上报总量', value: '12,842', change: '+12%', icon: MapPin, color: 'text-primary', bg: 'bg-primary/5' },
  { label: '处置完成率', value: '94.2%', change: '+2.4%', icon: CheckCircle2, color: 'text-success', bg: 'bg-success/5' },
  { label: '公益订单占比', value: '38%', change: '-1.5%', icon: TrendingUp, color: 'text-warning', bg: 'bg-warning/5' },
  { label: '持证作业人员总数', value: '1,504', change: '+8%', icon: Users, color: 'text-primary', bg: 'bg-primary/5' },
  { label: '人员叮咬下降率', value: '31.2%', change: '+5.4%', icon: TrendingUp, color: 'text-success', bg: 'bg-success/5' },
  { label: '物资商城累计销售额', value: '¥84.2W', change: '+22%', icon: Package, color: 'text-primary', bg: 'bg-primary/5' },
];

function GraduationCap({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 10v6M2 10l10-5 10 5-10 5L2 10Z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>
    </svg>
  );
}

const CHART_DATA = [
  { name: '04-21', upper: 400, handle: 380 },
  { name: '04-22', upper: 300, handle: 290 },
  { name: '04-23', upper: 550, handle: 510 },
  { name: '04-24', upper: 420, handle: 400 },
  { name: '04-25', upper: 700, handle: 650 },
  { name: '04-26', upper: 480, handle: 460 },
  { name: '04-27', upper: 620, handle: 590 },
];

const ALERTS = [
  { id: 1, title: '东湖新区红火蚁密度超过警戒线', time: '10分钟前', level: 'high' },
  { id: 2, title: '西乡街道有群体性蚁咬报告', time: '25分钟前', level: 'critical' },
  { id: 3, title: '库存物资（茚虫威粉剂）低于警戒线', time: '1小时前', level: 'medium' },
];

const ACTIVITIES = [
  { id: 1, user: '陈工', action: '完成了【江南路】蚁巢施乐作业', time: '5分钟前', status: 'completed' },
  { id: 2, user: '李队长', action: '接收了【青秀山】紧急处置订单', time: '12分钟前', status: 'dispatching' },
  { id: 3, user: '系统AI', action: '识别南宁市第一中心上报照片为真', time: '18分钟前', status: 'system' },
  { id: 4, user: '张工', action: '发起了作业现场视频连线', time: '22分钟前', status: 'busy' },
];

export default function Dashboard() {
  return (
    <div className="space-y-8">
      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6">
        {KPI_DATA.map((kpi, index) => (
          <div 
            id={`kpi-${index}`}
            key={kpi.label} 
            className="bg-white p-6 rounded-[24px] border border-gray-50 shadow-soft hover:translate-y-[-4px] transition-all duration-300 group"
          >
            <div className="flex justify-between items-start mb-6">
              <div className={cn("p-3 rounded-2xl transition-colors", kpi.bg, kpi.color)}>
                <kpi.icon size={24} strokeWidth={2} />
              </div>
              <div className={cn(
                "text-[11px] font-bold px-2 py-1 rounded-lg flex items-center gap-1",
                kpi.change.startsWith('+') ? "text-success bg-success-soft" : "text-danger bg-danger-soft"
              )}>
                {kpi.change}
                <ArrowUpRight size={12} className={kpi.change.startsWith('-') ? 'rotate-90' : ''} />
              </div>
            </div>
            <p className="text-text-secondary text-[11px] mb-1 font-bold uppercase tracking-wider opacity-60">{kpi.label}</p>
            <h3 className="text-2xl font-extrabold text-text-primary tracking-tight">{kpi.value}</h3>
          </div>
        ))}
      </div>

      {/* Main Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Heatmap Area */}
        <div className="lg:col-span-8 bg-white p-8 rounded-[32px] border border-gray-50 shadow-soft relative overflow-hidden h-[540px]">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h4 className="text-lg font-extrabold text-text-primary tracking-tight">南宁市红火蚁分布热力图</h4>
              <p className="text-xs text-text-secondary mt-1 font-medium">实时智能感知系统数据接入中...</p>
            </div>
            <div className="flex items-center gap-4">
              <div className="hidden sm:flex items-center gap-3 px-4 py-2 bg-gray-50 rounded-2xl text-[10px] font-bold text-text-secondary uppercase">
                <div className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-danger" /> 高密度</div>
                <div className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-warning" /> 中等</div>
              </div>
              <button className="text-xs text-text-secondary bg-gray-50 px-5 py-2.5 rounded-2xl font-bold hover:bg-gray-100 transition-all flex items-center gap-2">
                <ExternalLink size={14} /> 导出监管报表
              </button>
              <button className="text-xs text-white bg-primary px-5 py-2.5 rounded-2xl font-bold shadow-lg shadow-primary/20 hover:scale-105 active:scale-95 transition-all">全屏感知</button>
            </div>
          </div>
          
          <div className="absolute inset-0 top-32 m-8 bg-primary/5 rounded-[24px] flex items-center justify-center overflow-hidden border border-primary/10">
             <div className="relative w-full h-full opacity-40">
                 {[...Array(15)].map((_, i) => (
                    <motion.div 
                      key={i}
                      animate={{ 
                        scale: [1, 1.3, 1],
                        opacity: [0.3, 0.6, 0.3],
                        x: [0, Math.random() * 20 - 10, 0],
                        y: [0, Math.random() * 20 - 10, 0]
                      }}
                      transition={{ duration: 4 + Math.random() * 2, repeat: Infinity, delay: i * 0.3 }}
                      className="absolute rounded-full"
                      style={{
                        top: `${Math.random() * 80 + 10}%`,
                        left: `${Math.random() * 80 + 10}%`,
                        width: `${Math.random() * 60 + 30}px`,
                        height: `${Math.random() * 60 + 30}px`,
                        backgroundColor: i % 3 === 0 ? '#F53F3F' : '#FF7D00',
                        filter: 'blur(15px)'
                      }}
                    />
                 ))}
                 <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <span className="text-primary/10 font-black text-8xl tracking-widest uppercase rotate-[-20deg]">GIS ENGINE</span>
                 </div>
             </div>
          </div>
        </div>

        {/* Secondary Info Column */}
        <div className="lg:col-span-4 space-y-8">
            <div className="bg-white p-8 rounded-[32px] border border-gray-50 shadow-soft">
              <div className="flex items-center justify-between mb-8">
                <h4 className="font-extrabold text-text-primary tracking-tight">趋势分析</h4>
                <div className="px-3 py-1 bg-gray-50 rounded-xl text-[10px] font-bold text-text-secondary uppercase">30 Days</div>
              </div>
              <div className="h-[280px]">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={CHART_DATA}>
                    <defs>
                      <linearGradient id="colorWave" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#4169E1" stopOpacity={0.2}/>
                        <stop offset="95%" stopColor="#4169E1" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="6 6" vertical={false} stroke="#F2F3F5" />
                    <XAxis dataKey="name" hide />
                    <YAxis hide />
                    <Tooltip 
                      contentStyle={{ borderRadius: '20px', border: 'none', boxShadow: '0 10px 40px rgba(0,0,0,0.1)', fontSize: '11px', fontWeight: 'bold' }} 
                    />
                    <Area type="monotone" dataKey="upper" stroke="#4169E1" strokeWidth={4} fillOpacity={1} fill="url(#colorWave)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
              <div className="mt-8 grid grid-cols-2 gap-4">
                 <div className="bg-gray-50 p-5 rounded-[20px] border border-gray-100/50">
                    <p className="text-[10px] font-bold text-text-secondary mb-1 uppercase tracking-wider">上报累计</p>
                    <p className="text-xl font-black text-text-primary">3,472</p>
                 </div>
                 <div className="bg-gray-50 p-5 rounded-[20px] border border-gray-100/50">
                    <p className="text-[10px] font-bold text-text-secondary mb-1 uppercase tracking-wider">完成闭环</p>
                    <p className="text-xl font-black text-text-primary">3,281</p>
                 </div>
              </div>
            </div>

            <div className="bg-primary p-8 rounded-[32px] text-white shadow-lg shadow-primary/30 relative overflow-hidden group">
               <div className="absolute top-[-20%] right-[-20%] w-48 h-48 bg-white/10 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-1000" />
               <h4 className="text-lg font-extrabold mb-2 relative z-10">智能派单内核 V2.0</h4>
               <p className="text-xs text-white/70 mb-6 leading-relaxed relative z-10 font-medium">当前有 12 个紧急工单待处理，建议立即启动派单程序。</p>
               <button className="w-full py-4 bg-white text-primary rounded-[20px] text-sm font-black shadow-xl relative z-10 hover:translate-y-[-2px] active:scale-95 transition-all">进入中心处理</button>
            </div>

            <div className="bg-white p-8 rounded-[32px] border border-gray-50 shadow-soft">
              <div className="flex items-center justify-between mb-6">
                <h4 className="font-extrabold text-text-primary tracking-tight">蚁情区域 TOP 5</h4>
                <div className="p-2 bg-danger/5 text-danger rounded-lg"><AlertTriangle size={14} /></div>
              </div>
              <div className="space-y-5">
                {[
                  { name: '西乡塘区', count: 1284, color: 'bg-danger' },
                  { name: '青秀区', count: 942, color: 'bg-danger/80' },
                  { name: '江南区', count: 756, color: 'bg-warning' },
                  { name: '良庆区', count: 430, color: 'bg-warning/80' },
                  { name: '五象新区', count: 212, color: 'bg-success' }
                ].map((item, i) => (
                  <div key={i} className="space-y-2">
                    <div className="flex justify-between text-[11px] font-black uppercase tracking-tight">
                      <span>{item.name}</span>
                      <span className="text-text-secondary opacity-60">{item.count} 点位</span>
                    </div>
                    <div className="w-full h-1.5 bg-gray-50 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${(item.count/1284)*100}%` }}
                        className={cn("h-full rounded-full", item.color)} 
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
        </div>
      </div>
    </div>
  );
}
