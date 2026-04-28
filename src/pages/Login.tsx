import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Shield, Eye, EyeOff, ArrowRight, Lock, User } from 'lucide-react';
import { cn } from '@/src/lib/utils';

interface LoginProps {
  onLogin: () => void;
}

export default function Login({ onLogin }: LoginProps) {
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate auth lag for "polished" feel
    setTimeout(() => {
      onLogin();
      setIsLoading(false);
    }, 1200);
  };

  return (
    <div className="fixed inset-0 bg-[#EAEEF6] flex items-center justify-center p-6 font-sans">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-[1200px] grid grid-cols-1 lg:grid-cols-2 bg-white rounded-[40px] overflow-hidden shadow-2xl border border-white"
      >
        {/* Left Side: Brand/Visual */}
        <div className="relative bg-[#1F2329] p-12 lg:p-20 text-white flex flex-col justify-between overflow-hidden hidden lg:flex">
          {/* Background Image with Overlays */}
          <div className="absolute inset-0 z-0">
            <img 
              src="https://images.unsplash.com/photo-1558229983-93664d603a11?auto=format&fit=crop&q=80&w=1080" 
              alt="Red Fire Ant Background"
              className="w-full h-full object-cover opacity-40 scale-110 lg:scale-100 transition-transform duration-1000 group-hover:scale-105"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-[#1F2329] via-transparent to-[#1F2329]/80" />
            <div className="absolute inset-0 bg-primary/10 mix-blend-overlay" />
          </div>

          <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-primary/20 rounded-full blur-[120px] z-0" />
          
          <div className="relative z-10 flex items-center gap-4">
            <div className="w-14 h-14 bg-primary rounded-2xl flex items-center justify-center font-black text-2xl shadow-xl shadow-primary/20">蚁</div>
            <span className="text-2xl font-black tracking-tight">智控红火蚁 · 管理后端</span>
          </div>

          <div className="relative z-10 space-y-6">
            <h1 className="text-6xl font-black tracking-tighter leading-[1.1]">
              INTELLIGENT<br />
              <span className="text-primary">FIRE ANT</span><br />
              DEFENSE.
            </h1>
            <p className="text-white/80 text-lg font-medium max-w-sm leading-relaxed drop-shadow-md">
              数字政府红火蚁智慧防控全链路管理系统，通过 AI 与大数据引擎实现全域精准治理。
            </p>
          </div>

          <div className="relative z-10 flex items-center gap-10">
            <div className="space-y-1">
              <p className="text-[10px] font-black uppercase text-white/50 tracking-widest leading-none">Current Engine</p>
              <p className="text-sm font-black">V2.4.0 SAPPHIRE</p>
            </div>
            <div className="space-y-1">
              <p className="text-[10px] font-black uppercase text-white/50 tracking-widest leading-none">Security Clearance</p>
              <p className="text-sm font-black">LEVEL 5 ACCESS</p>
            </div>
          </div>
        </div>

        {/* Right Side: Login Form */}
        <div className="p-12 lg:p-20 flex flex-col justify-center bg-white relative">
          <div className="mb-12">
            <h2 className="text-4xl font-black text-text-primary tracking-tight">登入系统</h2>
            <p className="text-text-secondary mt-2 font-bold opacity-60">请使用授权的管理员身份验证访问。</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-text-secondary uppercase tracking-[0.2em] ml-1 opacity-60">Administrator ID</label>
                <div className="relative group">
                  <div className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary transition-colors">
                    <User size={20} />
                  </div>
                  <input 
                    type="text" 
                    defaultValue="admin_lily"
                    placeholder="请输入工号或邮箱..."
                    className="w-full bg-gray-50 border border-transparent focus:bg-white focus:border-primary/20 rounded-[24px] pl-16 pr-8 py-5 text-sm font-black outline-none transition-all"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black text-text-secondary uppercase tracking-[0.2em] ml-1 opacity-60">Security Password</label>
                <div className="relative group">
                  <div className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary transition-colors">
                    <Lock size={20} />
                  </div>
                  <input 
                    type={showPassword ? "text" : "password"}
                    defaultValue="********"
                    placeholder="安全指纹验证码..."
                    className="w-full bg-gray-50 border border-transparent focus:bg-white focus:border-primary/20 rounded-[24px] pl-16 pr-16 py-5 text-sm font-black outline-none transition-all"
                  />
                  <button 
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-6 top-1/2 -translate-y-1/2 text-gray-300 hover:text-primary transition-colors"
                  >
                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between px-2">
              <label className="flex items-center gap-3 cursor-pointer group">
                <div className="w-6 h-6 border-2 border-gray-100 rounded-lg flex items-center justify-center group-hover:border-primary transition-colors">
                  <div className="w-3 h-3 bg-primary rounded-[2px]" />
                </div>
                <span className="text-xs font-black text-text-secondary opacity-60 uppercase tracking-widest">保持登录状态</span>
              </label>
              <button type="button" className="text-xs font-black text-primary uppercase tracking-widest hover:underline">忘记身份凭证?</button>
            </div>

            <button 
              type="submit"
              disabled={isLoading}
              className="w-full py-6 bg-primary text-white rounded-[26px] font-black text-base shadow-2xl shadow-primary/30 hover:shadow-primary/40 hover:translate-y-[-2px] active:scale-95 transition-all flex items-center justify-center gap-3 group overflow-hidden relative"
            >
              <div className={cn("flex items-center gap-3 transition-transform", isLoading ? "translate-y-[100px]" : "")}>
                验证并进入系统
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </div>
              
              {isLoading && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <motion.div 
                    animate={{ rotate: 360 }}
                    transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                    className="w-6 h-6 border-2 border-white/20 border-t-white rounded-full"
                  />
                </div>
              )}
            </button>
          </form>

          <div className="mt-16 pt-8 border-t border-gray-50 flex items-center justify-between">
            <div className="flex items-center gap-3 text-success">
              <Shield size={16} />
              <span className="text-[10px] font-black uppercase tracking-widest leading-none">Security Encryption Protocol Active</span>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
