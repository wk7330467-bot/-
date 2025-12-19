
import { Project, NavItem } from './types';

export const PROJECTS: Project[] = [
  {
    id: '01',
    title: '数字起源：LoRA 深度调优',
    category: 'AI 训练 / 视觉美学',
    image: 'https://picsum.photos/seed/ai1/1200/800',
    year: '2024'
  },
  {
    id: '02',
    title: '空灵幻动：AI 动画流',
    category: 'AI 动画 / 影视后期',
    image: 'https://picsum.photos/seed/ai2/1200/800',
    year: '2023'
  },
  {
    id: '03',
    title: '可控的混沌：模型微调实验',
    category: '模型训练 / 交互设计',
    image: 'https://picsum.photos/seed/ai3/1200/800',
    year: '2024'
  },
  {
    id: '04',
    title: '从造景到筑梦：架构叙事',
    category: '概念设计 / 建筑 AI',
    image: 'https://picsum.photos/seed/ai4/1200/800',
    year: '2023'
  }
];

export const NAV_ITEMS: NavItem[] = [
  { label: '作品', href: '#work' },
  { label: '关于', href: '#about' },
  { label: '联系', href: '#contact' }
];
