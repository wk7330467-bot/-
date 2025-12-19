
import React from 'react';
import { motion } from 'framer-motion';

const Footer: React.FC = () => {
  return (
    <footer id="contact" className="py-24 px-6 md:px-12 bg-black border-t border-white/5">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="text-7xl md:text-9xl font-serif italic mb-12 leading-none">
              共同 <br />筑梦。
            </h2>
            <div className="space-y-8">
              <p className="text-lg opacity-60">准备好为您的 AI 模型注入审美意图了吗？</p>
              <div className="space-y-4">
                <a 
                  href="mailto:835414021@qq.com" 
                  className="block text-2xl md:text-3xl hover:opacity-50 transition-opacity duration-300 underline decoration-1 underline-offset-8"
                >
                  835414021@qq.com
                </a>
                <a 
                  href="tel:18117118793" 
                  className="block text-2xl md:text-3xl hover:opacity-50 transition-opacity duration-300 font-light tracking-tighter"
                >
                  +86 181 1711 8793
                </a>
              </div>
            </div>
          </motion.div>

          <div className="flex flex-col justify-end space-y-12 lg:items-end">
            <div className="grid grid-cols-2 gap-12 text-sm tracking-widest uppercase">
              <div className="space-y-4">
                <h4 className="opacity-30 text-[10px]">社交媒体</h4>
                <a href="#" className="block hover:opacity-50 transition-opacity">Instagram</a>
                <a href="#" className="block hover:opacity-50 transition-opacity">X.com</a>
                <a href="#" className="block hover:opacity-50 transition-opacity">Behance</a>
              </div>
              <div className="space-y-4">
                <h4 className="opacity-30 text-[10px]">快速链接</h4>
                <a href="#work" className="block hover:opacity-50 transition-opacity">项目作品</a>
                <a href="#about" className="block hover:opacity-50 transition-opacity">关于我</a>
                <a href="#" className="block hover:opacity-50 transition-opacity">LoRA 商店</a>
              </div>
            </div>
            
            <div className="flex flex-col lg:items-end space-y-2 opacity-30 text-[10px] tracking-[0.3em]">
              <p>© 2024 WANG KAI STUDIO</p>
              <p>设计师眼光 • 工程师手笔</p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
