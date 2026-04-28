import React from 'react';
import { 
  GraduationCap, 
  BookOpen, 
  Users, 
  Award, 
  Search, 
  Plus, 
  ChevronRight,
  MoreVertical,
  CheckCircle,
  FileText
} from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { motion } from 'motion/react';

const STATS = [
  { label: '在线课程总数', value: '42', icon: BookOpen, color: 'text-primary' },
  { label: '注册在籍学员', value: '2,840', icon: Users, color: 'text-success' },
  { label: '本月结业人数', value: '156', icon: Award, color: 'text-warning' },
  { label: '证书发放总计', value: '1,504', icon: CheckCircle, color: 'text-primary' },
];

const COURSES = [
  { id: 1, title: '红火蚁基础识别与应急处理指南', category: '理论基础', count: '1,200', date: '2024-04-10', status: 'published' },
  { id: 2, title: '茚虫威等饵剂标准化施药技术', category: '专业技术', count: '850', date: '2024-04-12', status: 'published' },
  { id: 3, title: '规模化防治作业中的安全防护指引', category: '作业安全', count: '540', date: '2024-04-15', status: 'draft' },
  { id: 4, title: '无人机高空精准施药实操解析', category: '高级技术', count: '320', date: '2024-04-18', status: 'published' },
];

export default function TrainingSystem() {
  return (
    <div className="space-y-10 py-4">
      {/* Tab Navigation Menu */}
      <div className="flex items-center gap-12 border-b border-gray-50 mb-8 px-6">
        {['课程教学中心', '线下实操实训', '题库与在线考核', '资质证书核发'].map((tab, i) => (
          <button key={tab} className={cn(
            "pb-6 text-sm font-black transition-all relative uppercase tracking-widest",
            i === 0 ? "text-primary" : "text-text-secondary hover:text-text-primary"
          )}>
            {tab}
            {i === 0 && <motion.div layoutId="activeTabT" className="absolute bottom-0 left-0 right-0 h-1 bg-primary rounded-full shadow-[0_0_12px_rgba(65,105,225,0.4)]" />}
          </button>
        ))}
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        {STATS.map((stat, idx) => (
          <div key={idx} className="bg-white p-8 rounded-[32px] border border-gray-50 shadow-soft group hover:translate-y-[-4px] transition-all">
            <div className="flex items-center gap-5">
              <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform shadow-sm", 
                idx % 2 === 0 ? "bg-primary/5 text-primary" : "bg-success/5 text-success"
              )}>
                <stat.icon size={26} strokeWidth={2.5} />
              </div>
              <div className="space-y-1">
                <p className="text-[10px] font-black text-text-secondary uppercase tracking-[0.2em] opacity-60">{stat.label}</p>
                <h4 className="text-2xl font-black text-text-primary tracking-tight leading-none">{stat.value}</h4>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Course List Wrapper */}
        <div className="lg:col-span-2 bg-white rounded-[40px] border border-gray-50 overflow-hidden shadow-soft flex flex-col">
          <div className="p-10 border-b border-gray-50 flex items-center justify-between sticky top-0 bg-white/80 backdrop-blur-md z-[1]">
             <div>
                <h4 className="text-xl font-black text-text-primary tracking-tight">智联学习资源库</h4>
                <p className="text-[10px] font-black text-text-secondary uppercase tracking-widest mt-1 opacity-60">Learning Resource Repository</p>
             </div>
             <div className="flex items-center gap-4">
               <div className="relative group">
                 <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary transition-colors" size={16} />
                 <input type="text" placeholder="搜索实务课程..." className="pl-12 pr-6 py-3.5 bg-gray-50 border border-transparent rounded-[20px] text-xs w-56 focus:bg-white focus:border-primary/20 outline-none transition-all font-black" />
               </div>
               <button className="flex items-center gap-3 px-6 py-3.5 bg-primary text-white rounded-[20px] text-xs font-black shadow-lg shadow-primary/20 hover:shadow-2xl active:scale-95 transition-all">
                 <Plus size={16} /> 上传智慧课程
               </button>
             </div>
          </div>
          
          <div className="divide-y divide-gray-50">
             {COURSES.map((course) => (
               <div key={course.id} className="p-8 flex items-center justify-between hover:bg-primary/[0.01] transition-all group cursor-pointer">
                 <div className="flex items-center gap-6">
                   <div className="w-16 h-16 bg-gray-50 rounded-[24px] flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all shadow-sm">
                     <BookOpen size={28} strokeWidth={1.5} />
                   </div>
                   <div>
                     <h5 className="text-lg font-black text-text-primary group-hover:text-primary transition-colors leading-tight">{course.title}</h5>
                     <div className="flex items-center gap-4 mt-2">
                       <span className="text-[10px] font-black px-3 py-1 bg-primary/5 text-primary rounded-lg uppercase tracking-wide tracking-wide">{course.category}</span>
                       <div className="flex items-center gap-2 text-[10px] font-black text-text-secondary uppercase opacity-60">
                         <Users size={12} /> {course.count} Active Students
                       </div>
                     </div>
                   </div>
                 </div>
                 <div className="flex items-center gap-10 pl-6">
                   <div className="text-right">
                     <p className="text-[10px] font-black text-text-secondary uppercase tracking-widest opacity-40">Last Updated</p>
                     <p className="text-sm font-mono font-black text-text-primary mt-1">{course.date}</p>
                   </div>
                   <button className="w-10 h-10 bg-gray-50 rounded-xl text-text-secondary hover:bg-text-primary hover:text-white transition-all flex items-center justify-center">
                     <MoreVertical size={18} />
                   </button>
                 </div>
               </div>
             ))}
          </div>
          
          <div className="p-8 bg-gray-50/30 border-t border-gray-50 mt-auto flex items-center justify-center">
             <button className="text-xs font-black text-primary uppercase tracking-widest flex items-center gap-2 hover:gap-3 transition-all">
                加载更多进阶课程库 <ChevronRight size={14} strokeWidth={3} />
             </button>
          </div>
        </div>

        {/* Certificate Verification Side Panel */}
        <div className="space-y-10">
           <div className="bg-[#1F2329] text-white p-10 rounded-[40px] relative overflow-hidden group shadow-2xl shadow-indigo-900/20">
              <div className="absolute top-[-30px] right-[-30px] opacity-10 group-hover:rotate-12 transition-transform scale-125">
                <Award size={180} />
              </div>
              <div className="relative z-10">
                  <h4 className="text-2xl font-black mb-3 tracking-tight">红火蚁防控资质档案</h4>
                  <p className="text-xs text-white/50 mb-10 leading-relaxed font-bold">全维度的职业证书核验系统，确保每一位施药人员均通过国家标准化消杀考核。</p>
                  
                  <div className="space-y-4">
                     <div className="relative">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" size={16} />
                        <input 
                          type="text" 
                          placeholder="编号: HFY-2024-QX..." 
                          className="w-full px-12 py-4 bg-white/5 border border-white/10 rounded-[20px] text-sm text-white placeholder:text-white/20 focus:bg-white/10 outline-none transition-all font-black uppercase tracking-widest" 
                        />
                     </div>
                     <button className="w-full py-5 bg-primary text-white rounded-[24px] text-sm font-black shadow-xl shadow-primary/30 hover:shadow-2xl hover:translate-y-[-2px] active:scale-95 transition-all">
                        执行指纹级核验
                     </button>
                  </div>
              </div>
           </div>

           <div className="bg-white p-10 rounded-[40px] border border-gray-50 shadow-soft">
              <h4 className="text-sm font-black text-text-primary mb-8 flex items-center gap-3 uppercase tracking-widest pl-2 font-mono">
                <FileText size={18} className="text-primary" />
                Latest Certificates
              </h4>
              <div className="space-y-6">
                 {[
                   { name: '黄大为', code: 'PRO-10292', type: '高级施药员' },
                   { name: '陈美灵', code: 'INT-34011', type: '中级识别员' },
                   { name: '梁少华', code: 'PRO-10293', type: '高级施药员' },
                 ].map((cert, i) => (
                   <div key={i} className="flex items-center justify-between group cursor-pointer border-b border-gray-50 pb-6 last:border-0 last:pb-0">
                      <div className="flex items-center gap-5">
                         <div className="w-12 h-12 rounded-2xl bg-success/5 text-success flex items-center justify-center font-black text-base shadow-sm group-hover:bg-success group-hover:text-white transition-all">
                           {cert.name[0]}
                         </div>
                         <div>
                            <p className="text-base font-black text-text-primary group-hover:text-primary transition-colors leading-none">{cert.name}</p>
                            <p className="text-[10px] text-text-secondary font-mono mt-1 opacity-60 tracking-wider">REF_ID: {cert.code}</p>
                         </div>
                      </div>
                      <div className="flex flex-col items-end gap-2">
                        <span className="text-[10px] font-black text-primary px-3 py-1.5 bg-primary/5 rounded-full border border-primary/10">
                          {cert.type}
                        </span>
                        <div className="flex items-center gap-2">
                          <button className="text-[10px] font-black text-success hover:underline">年审</button>
                          <button className="text-[10px] font-black text-danger hover:underline">注销</button>
                        </div>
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
