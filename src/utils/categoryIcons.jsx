import React from 'react';
import {
  Utensils,
  Home,
  Car,
  ShoppingBag,
  Film,
  Activity,
  Zap,
  Tag,
  Briefcase,
  Laptop,
  TrendingUp,
  Gift,
  Wallet,
  HelpCircle
} from 'lucide-react';
import { CATEGORIES } from '../constants/categories';

const iconMap = {
  Utensils,
  Home,
  Car,
  ShoppingBag,
  Film,
  Activity,
  Zap,
  Tag,
  Briefcase,
  Laptop,
  TrendingUp,
  Gift,
  Wallet
};

export const getCategoryMeta = (categoryId, type = 'expense') => {
  const list = CATEGORIES[type] || [...CATEGORIES.expense, ...CATEGORIES.income];
  const found = list.find((c) => c.id === categoryId);
  if (found) {
    const IconComp = iconMap[found.icon] || Tag;
    return {
      ...found,
      Icon: IconComp
    };
  }
  return {
    id: categoryId || 'other',
    name: categoryId || 'General',
    icon: 'Tag',
    color: 'from-slate-500 to-zinc-500',
    badgeBg: 'bg-slate-500/10 text-slate-400 border-slate-500/20',
    Icon: Tag
  };
};
