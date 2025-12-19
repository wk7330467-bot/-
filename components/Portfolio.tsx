
import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform, useScroll } from 'framer-motion';
import { PROJECTS } from '../constants.tsx';

const TiltCard: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className }) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // 极大提高反馈速度
  const mouseXSpring = useSpring(x, { stiffness: 300, damping: 30 });
  const mouseYSpring = useSpring(y, { stiffness: 300, damping: 30 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["12deg", "-12deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-12deg", "12deg"]);
  const brightness = useTransform(mouseYSpring, [-0.5, 0.5], [1.2, 0.8]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      className={`perspective-1000 ${className}`}
    >
      <motion.div 
        style={{ 
          transform: "translateZ(80px)", 
          transformStyle: "preserve-3d",
          filter: `brightness(${brightness})`
        }}
        className="relative shadow-[0_50px_100px_-20px_rgba(0,0,0,0.5)]"
      >
        {children}
      </motion.div>
      {/* 底部阴影跟随 */}
      <motion.div 
        style={{ 
          x: useTransform(mouseXSpring, [-0.5, 0.5], [20, -20]),
          y: useTransform(mouseYSpring, [-0.5, 0.5], [20, -20]),
          opacity: useTransform(mouseYSpring, [-0.5, 0.5], [0.1, 0.3])
        }}
        className="absolute inset-0 bg-white blur-3xl -z-10 rounded-full pointer-events-none"
      />
    </motion.div>
  );
};

const ProjectItem: React.FC<{ project: any; index: number }> = ({ project, index }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  // 视差位移：图片在垂直方向上的移动
  const yParallax = useTransform(scrollYProgress, [0, 1], [-60, 60]);

  return (
    <motion.div
      ref={containerRef}
      initial={{ opacity: 0, y: 150 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
      className="group relative flex flex-col md:flex-row items-center gap-16 md:gap-32"
    >
      <TiltCard className={`w-full md:w-3/5 ${index % 2 === 1 ? 'md:order-2' : ''}`}>
        <div className="relative overflow-hidden aspect-video rounded-sm bg-zinc-900 border border-white/5">
          <motion.div style={{ y: yParallax }} className="w-full h-full scale-110">
            <motion.img
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover filter grayscale group-hover:grayscale-0 transition-all duration-1000"
            />
          </motion.div>
          <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-700 flex flex-col items-center justify-center p-12 text-center z-10">
            <p className="text-[10px] tracking-[0.5em] mb-4 opacity-60 uppercase">CASE STUDY</p>
            <h4 className="text-2xl font-serif italic mb-8">{project.title}</h4>
            <span className="px-10 py-3 border border-white/30 text-[10px] tracking-[0.3em] hover:bg-white hover:text-black transition-all duration-500 uppercase">EXPLORE PROJECT</span>
          </div>
        </div>
      </TiltCard>

      <div className="w-full md:w-2/5 flex flex-col justify-center">
        <div className="flex items-center space-x-4 mb-6">
          <span className="text-[10px] font-mono opacity-20">{project.id}</span>
          <div className="h-[1px] w-8 bg-white/10 group-hover:w-16 transition-all duration-700"></div>
          <span className="text-[10px] tracking-widest opacity-40 uppercase">{project.year}</span>
        </div>
        
        <motion.h3 
          className="text-4xl md:text-6xl font-light mb-8 tracking-tighter leading-tight group-hover:text-white transition-colors"
        >
          {project.title.split('：')[0]} <br />
          <span className="font-serif italic text-3xl md:text-5xl opacity-50 group-hover:opacity-100 transition-opacity">
            {project.title.split('：')[1]}
          </span>
        </motion.h3>

        <p className="text-lg opacity-40 leading-relaxed mb-10 max-w-sm group-hover:opacity-80 transition-opacity">
          通过精细的视觉叙事，将抽象的算法逻辑转化为极具美感的视觉语言。
        </p>
        
        <div className="flex flex-wrap gap-3">
          {project.category.split(' / ').map(tag => (
            <span key={tag} className="text-[9px] px-3 py-1 border border-white/10 rounded-full opacity-40 group-hover:opacity-100 transition-opacity uppercase tracking-widest">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

const Portfolio: React.FC = () => {
  return (
    <section id="work" className="py-32 px-6 md:px-12 bg-black">
      <div className="container mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-baseline mb-32 border-b border-white/5 pb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-xs tracking-[0.8em] mb-6 opacity-30 uppercase font-bold">SELECTED WORKS / 精选作品</h2>
            <p className="text-5xl md:text-8xl font-serif italic tracking-tighter">MUSEUM OF AI</p>
          </motion.div>
          <div className="mt-8 md:mt-0 text-[10px] tracking-[0.5em] opacity-20 uppercase font-mono">
            STABLE DIFFUSION // FLUX // LORA EXPERIMENTS
          </div>
        </div>

        <div className="space-y-64">
          {PROJECTS.map((project, index) => (
            <ProjectItem key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
