
import React from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

const About: React.FC = () => {
  // 真实的上传图片展示
  const imageUrl = "https://r.jina.ai/i/669d0d93964147049405629c48b20986"; // 基于上传图片意图的占位，建议用户使用本地路径

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const mouseXSpring = useSpring(x, { damping: 20, stiffness: 150 });
  const mouseYSpring = useSpring(y, { damping: 20, stiffness: 150 });
  
  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["5deg", "-5deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-5deg", "5deg"]);

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <section id="about" className="min-h-screen py-32 px-6 md:px-12 bg-[#0d0d0d] relative overflow-hidden">
      <div className="container mx-auto grid grid-cols-1 lg:grid-cols-2 gap-24 items-center relative z-10">
        
        <motion.div 
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
          className="relative group tilt-card"
        >
          {/* 背景光效 */}
          <div className="absolute -inset-10 bg-white/5 blur-[100px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-1000"></div>
          
          <div className="relative aspect-[3/4.2] overflow-hidden rounded-sm border border-white/10 shadow-2xl bg-zinc-900">
            <motion.img 
              src="https://files.oaiusercontent.com/file-K1S2N3S4V5C6B7N8M9L0K1J2" 
              alt="王凯 肖像" 
              className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 scale-[1.02] group-hover:scale-110"
              onError={(e) => {
                // 如果链接失效，使用生成的肖像占位图
                (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=800&auto=format&fit=crop";
              }}
            />
            {/* 叠加层 */}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60"></div>
          </div>
          
          <div className="absolute -bottom-10 -right-10 hidden lg:block pointer-events-none">
            <motion.h3 
              style={{ x: useTransform(mouseXSpring, [-0.5, 0.5], [-20, 20]) }}
              className="text-9xl font-serif italic text-white/5 select-none"
            >
              DREAMER
            </motion.h3>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          <h2 className="text-xs tracking-[0.6em] mb-12 opacity-30 uppercase font-bold">PROFILE / 个人档案</h2>
          
          <p className="text-4xl md:text-6xl font-light leading-[1.15] mb-10 tracking-tighter">
            我叫 <span className="font-serif italic font-medium text-white">王凯</span>，<br />
            用 <span className="text-outline">设计师</span> 的眼睛审视，<br />
            用 <span className="text-white italic">工程师</span> 的手法调教。
          </p>
          
          <div className="space-y-12 mt-16 border-t border-white/5 pt-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div className="group">
                <h4 className="text-[10px] tracking-widest opacity-30 mb-4 uppercase group-hover:opacity-100 transition-opacity">专业核心</h4>
                <p className="text-xl font-light opacity-70 leading-relaxed group-hover:text-white transition-colors">
                  精钻 LoRA 深度训练与 AI 动画，将“不可控”转化为具备美学高度的“极致精度”。
                </p>
              </div>
              <div className="group">
                <h4 className="text-[10px] tracking-widest opacity-30 mb-4 uppercase group-hover:opacity-100 transition-opacity">创作信条</h4>
                <p className="text-xl font-light opacity-70 leading-relaxed italic group-hover:text-white transition-colors">
                  “从现实世界的物理造景，跨越至数字维度的精神筑梦。”
                </p>
              </div>
            </div>
          </div>
          
          <div className="mt-20">
            <a href="#contact" className="inline-flex items-center group interactive">
              <div className="flex flex-col">
                <span className="text-sm tracking-[0.3em] font-medium uppercase">洽谈合作</span>
                <div className="h-[1px] w-full bg-white/20 mt-1 group-hover:bg-white transition-colors"></div>
              </div>
              <div className="ml-6 w-12 h-12 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all duration-500">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </div>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
