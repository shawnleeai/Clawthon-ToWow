'use client';

import { motion, useMotionValue, useTransform, animate } from 'framer-motion';
import { useEffect, useState } from 'react';
import { LucideIcon } from 'lucide-react';

interface StatCardProps {
  title: string;
  value: number;
  suffix?: string;
  prefix?: string;
  icon: LucideIcon;
  trend?: number;
  trendLabel?: string;
  color?: 'blue' | 'purple' | 'pink' | 'green' | 'orange';
  delay?: number;
}

export function StatCard({
  title,
  value,
  suffix = '',
  prefix = '',
  icon: Icon,
  trend,
  trendLabel,
  color = 'blue',
  delay = 0,
}: StatCardProps) {
  const [displayValue, setDisplayValue] = useState(0);
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) => Math.round(latest));

  const colors = {
    blue: {
      bg: 'from-blue-500/5 to-indigo-500/5',
      border: 'border-blue-200/50',
      iconBg: 'bg-blue-500/10',
      iconColor: 'text-blue-600',
      glow: 'group-hover:shadow-blue-500/20',
    },
    purple: {
      bg: 'from-purple-500/5 to-pink-500/5',
      border: 'border-purple-200/50',
      iconBg: 'bg-purple-500/10',
      iconColor: 'text-purple-600',
      glow: 'group-hover:shadow-purple-500/20',
    },
    pink: {
      bg: 'from-pink-500/5 to-rose-500/5',
      border: 'border-pink-200/50',
      iconBg: 'bg-pink-500/10',
      iconColor: 'text-pink-600',
      glow: 'group-hover:shadow-pink-500/20',
    },
    green: {
      bg: 'from-emerald-500/5 to-teal-500/5',
      border: 'border-emerald-200/50',
      iconBg: 'bg-emerald-500/10',
      iconColor: 'text-emerald-600',
      glow: 'group-hover:shadow-emerald-500/20',
    },
    orange: {
      bg: 'from-orange-500/5 to-amber-500/5',
      border: 'border-orange-200/50',
      iconBg: 'bg-orange-500/10',
      iconColor: 'text-orange-600',
      glow: 'group-hover:shadow-orange-500/20',
    },
  };

  useEffect(() => {
    const controls = animate(count, value, {
      duration: 1.5,
      delay: delay,
      ease: 'easeOut',
    });

    const unsubscribe = rounded.on('change', (v) => setDisplayValue(v));

    return () => {
      controls.stop();
      unsubscribe();
    };
  }, [value, count, rounded, delay]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      className={`group relative overflow-hidden rounded-2xl border ${colors[color].border} bg-gradient-to-br ${colors[color].bg} p-6 backdrop-blur-sm transition-all duration-300 hover:shadow-xl ${colors[color].glow}`}
    >
      {/* 装饰性光效 */}
      <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-gradient-to-br from-white/40 to-transparent opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />
      
      <div className="relative">
        <div className="flex items-start justify-between">
          <div className={`${colors[color].iconBg} rounded-xl p-3`}>
            <Icon className={`h-6 w-6 ${colors[color].iconColor}`} />
          </div>
          {trend !== undefined && (
            <div className={`flex items-center gap-1 text-sm font-medium ${trend >= 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
              <span>{trend >= 0 ? '↑' : '↓'}</span>
              <span>{Math.abs(trend).toFixed(1)}%</span>
            </div>
          )}
        </div>

        <div className="mt-4">
          <p className="text-sm text-slate-500">{title}</p>
          <p className="mt-1 text-3xl font-bold tracking-tight text-slate-900">
            {prefix}
            {displayValue.toLocaleString()}
            {suffix}
          </p>
          {trendLabel && (
            <p className="mt-1 text-xs text-slate-400">{trendLabel}</p>
          )}
        </div>
      </div>
    </motion.div>
  );
}

interface ProgressBarProps {
  value: number;
  max?: number;
  label?: string;
  color?: 'blue' | 'purple' | 'pink' | 'green';
  size?: 'sm' | 'md' | 'lg';
  animated?: boolean;
}

export function TechProgressBar({
  value,
  max = 100,
  label,
  color = 'blue',
  size = 'md',
  animated = true,
}: ProgressBarProps) {
  const percentage = Math.min((value / max) * 100, 100);
  
  const colors = {
    blue: 'from-blue-500 to-indigo-500',
    purple: 'from-purple-500 to-pink-500',
    pink: 'from-pink-500 to-rose-500',
    green: 'from-emerald-500 to-teal-500',
  };

  const sizes = {
    sm: 'h-1.5',
    md: 'h-2.5',
    lg: 'h-4',
  };

  return (
    <div className="w-full">
      {label && (
        <div className="mb-2 flex items-center justify-between text-sm">
          <span className="text-slate-600">{label}</span>
          <span className="font-medium text-slate-900">{percentage.toFixed(0)}%</span>
        </div>
      )}
      <div className={`w-full overflow-hidden rounded-full bg-slate-100 ${sizes[size]}`}>
        <motion.div
          initial={animated ? { width: 0 } : { width: `${percentage}%` }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 1, ease: 'easeOut' }}
          className={`h-full rounded-full bg-gradient-to-r ${colors[color]}`}
        >
          {/* 光效 */}
          <div className="h-full w-full animate-shimmer" />
        </motion.div>
      </div>
    </div>
  );
}

interface CircularProgressProps {
  value: number;
  max?: number;
  size?: number;
  strokeWidth?: number;
  color?: 'blue' | 'purple' | 'pink' | 'green';
  label?: string;
}

export function CircularProgress({
  value,
  max = 100,
  size = 120,
  strokeWidth = 8,
  color = 'blue',
  label,
}: CircularProgressProps) {
  const percentage = Math.min((value / max) * 100, 100);
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const offset = circumference - (percentage / 100) * circumference;

  const colors = {
    blue: 'stroke-blue-500',
    purple: 'stroke-purple-500',
    pink: 'stroke-pink-500',
    green: 'stroke-emerald-500',
  };

  return (
    <div className="relative inline-flex items-center justify-center">
      <svg width={size} height={size} className="-rotate-90 transform">
        {/* 背景圆环 */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth={strokeWidth}
          className="text-slate-100"
        />
        {/* 进度圆环 */}
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          className={colors[color]}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1.5, ease: 'easeOut' }}
          style={{
            strokeDasharray: circumference,
          }}
        />
      </svg>
      <div className="absolute flex flex-col items-center">
        <span className="text-2xl font-bold text-slate-900">{percentage.toFixed(0)}%</span>
        {label && <span className="text-xs text-slate-500">{label}</span>}
      </div>
    </div>
  );
}
