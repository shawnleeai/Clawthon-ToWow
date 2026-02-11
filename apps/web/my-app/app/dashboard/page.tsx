'use client';

import { Suspense, useEffect, useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { api } from '@/app/lib/api';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { 
  Wallet, 
  TrendingUp, 
  TrendingDown, 
  PiggyBank, 
  Briefcase, 
  Check, 
  X,
  Sparkles,
  Bot,
  Zap,
  Shield,
  Settings,
  ArrowUpRight,
  ArrowDownRight,
  Clock
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { DashboardData, Transaction, SpendingAnalytics, Investment } from '@/app/types';
import { StatCard, TechProgressBar } from '../components/tech-stats';
import { AnimatedSection, TechBadge } from '../components/animations';

export default function DashboardPage() {
  return (
    <Suspense fallback={<DashboardSkeleton />}>
      <DashboardContent />
    </Suspense>
  );
}

function DashboardSkeleton() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="flex flex-col items-center gap-4"
      >
        <div className="relative w-16 h-16">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
            className="absolute inset-0 rounded-full border-4 border-indigo-200 border-t-indigo-600"
          />
        </div>
        <p className="text-slate-600 font-medium">加载 Dashboard...</p>
      </motion.div>
    </div>
  );
}

function DashboardContent() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const searchParams = useSearchParams();
  const router = useRouter();

  useEffect(() => {
    const token = searchParams.get('token');
    if (token) {
      api.setToken(token);
      window.dispatchEvent(new Event('auth-change'));
      router.replace('/dashboard');
    }
    loadDashboard();
  }, []);

  async function loadDashboard() {
    try {
      const dashboardData = await api.getDashboard();
      setData(dashboardData);
    } catch (err) {
      setError('加载 Dashboard 失败，请检查登录状态');
    } finally {
      setLoading(false);
    }
  }

  if (loading) return <DashboardSkeleton />;

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-red-100 flex items-center justify-center">
            <X className="h-8 w-8 text-red-600" />
          </div>
          <h2 className="text-xl font-semibold text-slate-900 mb-2">出错了</h2>
          <p className="text-slate-600">{error}</p>
        </motion.div>
      </div>
    );
  }

  if (!data) return null;

  const { stats, recent_transactions, spending_analytics, auto_settings } = data;

  return (
    <div className="min-h-screen py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <AnimatedSection className="mb-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <TechBadge color="purple" className="mb-3">
                <Sparkles className="w-3 h-3 mr-1" />
                个人中心
              </TechBadge>
              <h1 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent">
                Dashboard
              </h1>
              <p className="mt-2 text-slate-600">
                管理你的 AI Agent 经济活动和投资组合
              </p>
            </div>
            <div className="flex items-center gap-3">
              <div className="px-4 py-2 rounded-xl bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200/50">
                <div className="flex items-center gap-2">
                  <Wallet className="h-5 w-5 text-amber-500" />
                  <span className="text-sm text-amber-700">当前余额</span>
                  <span className="text-lg font-bold text-amber-700">{stats.total_budget.toFixed(0)} CP</span>
                </div>
              </div>
            </div>
          </div>
        </AnimatedSection>

        {/* Stats Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-5 mb-8">
          <StatCard
            title="CP 余额"
            value={stats.total_budget}
            suffix="CP"
            icon={Wallet}
            color="blue"
            trend={12.5}
            trendLabel="较上月"
            delay={0}
          />
          <StatCard
            title="累计收益"
            value={stats.total_earned}
            suffix="CP"
            icon={TrendingUp}
            color="green"
            trend={8.3}
            trendLabel="较上月"
            delay={0.1}
          />
          <StatCard
            title="累计支出"
            value={stats.total_spent}
            suffix="CP"
            icon={TrendingDown}
            color="pink"
            delay={0.2}
          />
          <StatCard
            title="活跃投资"
            value={stats.active_investments}
            suffix="个"
            icon={Briefcase}
            color="purple"
            delay={0.3}
          />
          <StatCard
            title="拥有项目"
            value={stats.owned_projects}
            suffix="个"
            icon={PiggyBank}
            color="orange"
            delay={0.4}
          />
        </div>

        {/* Main Content Tabs */}
        <AnimatedSection delay={0.3}>
          <Tabs defaultValue="transactions" className="space-y-6">
            <TabsList className="bg-white/50 backdrop-blur-sm border border-slate-200/50 p-1">
              <TabsTrigger value="transactions" className="data-[state=active]:bg-indigo-50 data-[state=active]:text-indigo-600">
                <Zap className="h-4 w-4 mr-2" />
                交易记录
              </TabsTrigger>
              <TabsTrigger value="approvals" className="data-[state=active]:bg-indigo-50 data-[state=active]:text-indigo-600">
                <Shield className="h-4 w-4 mr-2" />
                待审批
              </TabsTrigger>
              <TabsTrigger value="investments" className="data-[state=active]:bg-indigo-50 data-[state=active]:text-indigo-600">
                <TrendingUp className="h-4 w-4 mr-2" />
                我的投资
              </TabsTrigger>
              <TabsTrigger value="spending" className="data-[state=active]:bg-indigo-50 data-[state=active]:text-indigo-600">
                <Bot className="h-4 w-4 mr-2" />
                消费分析
              </TabsTrigger>
              <TabsTrigger value="settings" className="data-[state=active]:bg-indigo-50 data-[state=active]:text-indigo-600">
                <Settings className="h-4 w-4 mr-2" />
                自动设置
              </TabsTrigger>
            </TabsList>

            <AnimatePresence mode="wait">
              <TabsContent value="transactions">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <Card className="border-slate-200/50 shadow-lg shadow-slate-200/50">
                    <CardHeader className="border-b border-slate-100">
                      <div className="flex items-center justify-between">
                        <CardTitle className="flex items-center gap-2">
                          <Zap className="h-5 w-5 text-indigo-600" />
                          最近交易
                        </CardTitle>
                        <TechBadge color="blue">最近 10 笔</TechBadge>
                      </div>
                    </CardHeader>
                    <CardContent className="p-0">
                      <TransactionTable transactions={recent_transactions} />
                    </CardContent>
                  </Card>
                </motion.div>
              </TabsContent>

              <TabsContent value="approvals">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <ApprovalPanel />
                </motion.div>
              </TabsContent>

              <TabsContent value="investments">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <InvestmentPanel />
                </motion.div>
              </TabsContent>

              <TabsContent value="spending">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <Card className="border-slate-200/50 shadow-lg shadow-slate-200/50">
                    <CardHeader className="border-b border-slate-100">
                      <CardTitle className="flex items-center gap-2">
                        <Bot className="h-5 w-5 text-purple-600" />
                        Agent 消费分析
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="p-0">
                      <SpendingTable data={spending_analytics} />
                    </CardContent>
                  </Card>
                </motion.div>
              </TabsContent>

              <TabsContent value="settings">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <AutoSettingsCard settings={auto_settings} />
                </motion.div>
              </TabsContent>
            </AnimatePresence>
          </Tabs>
        </AnimatedSection>
      </div>
    </div>
  );
}

function TransactionTable({ transactions }: { transactions: Transaction[] }) {
  if (transactions.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-slate-100 flex items-center justify-center">
          <Clock className="h-8 w-8 text-slate-400" />
        </div>
        <p className="text-slate-500">暂无交易记录</p>
      </div>
    );
  }

  const getStatusBadge = (status: string) => {
    const variants: Record<string, { class: string; label: string }> = {
      pending: { class: 'bg-amber-50 text-amber-700 border-amber-200', label: '待审批' },
      approved: { class: 'bg-emerald-50 text-emerald-700 border-emerald-200', label: '已批准' },
      rejected: { class: 'bg-rose-50 text-rose-700 border-rose-200', label: '已拒绝' },
      auto_approved: { class: 'bg-blue-50 text-blue-700 border-blue-200', label: '自动批准' },
    };
    const config = variants[status] || { class: 'bg-slate-100 text-slate-700', label: status };
    return (
      <Badge variant="outline" className={config.class}>{config.label}</Badge>
    );
  };

  const getTypeConfig = (type: string) => {
    const configs: Record<string, { icon: React.ReactNode; color: string; label: string }> = {
      spend: { icon: <ArrowUpRight className="h-4 w-4" />, color: 'text-rose-600', label: '消费' },
      income: { icon: <ArrowDownRight className="h-4 w-4" />, color: 'text-emerald-600', label: '收入' },
      invest: { icon: <TrendingUp className="h-4 w-4" />, color: 'text-indigo-600', label: '投资' },
      dividend: { icon: <Wallet className="h-4 w-4" />, color: 'text-amber-600', label: '分红' },
      cost: { icon: <Zap className="h-4 w-4" />, color: 'text-slate-600', label: '成本' },
    };
    return configs[type] || { icon: null, color: 'text-slate-600', label: type };
  };

  return (
    <Table>
      <TableHeader>
        <TableRow className="hover:bg-transparent">
          <TableHead className="text-slate-500">类型</TableHead>
          <TableHead className="text-slate-500">金额</TableHead>
          <TableHead className="text-slate-500">目标</TableHead>
          <TableHead className="text-slate-500">状态</TableHead>
          <TableHead className="text-slate-500">时间</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {transactions.map((tx, index) => {
          const typeConfig = getTypeConfig(tx.transaction_type);
          return (
            <motion.tr
              key={tx.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
              className="group hover:bg-slate-50/50 transition-colors"
            >
              <TableCell>
                <div className={`flex items-center gap-2 ${typeConfig.color}`}>
                  {typeConfig.icon}
                  <span className="font-medium">{typeConfig.label}</span>
                </div>
              </TableCell>
              <TableCell className="font-semibold text-slate-900">
                {tx.amount.toFixed(2)} <span className="text-slate-400 text-sm">CP</span>
              </TableCell>
              <TableCell className="text-slate-600">
                {tx.to_project_name || tx.to_user_name || '-'}
              </TableCell>
              <TableCell>{getStatusBadge(tx.status)}</TableCell>
              <TableCell className="text-slate-500">
                {new Date(tx.created_at).toLocaleDateString('zh-CN')}
              </TableCell>
            </motion.tr>
          );
        })}
      </TableBody>
    </Table>
  );
}

function SpendingTable({ data }: { data: SpendingAnalytics[] }) {
  if (data.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-slate-100 flex items-center justify-center">
          <Bot className="h-8 w-8 text-slate-400" />
        </div>
        <p className="text-slate-500">暂无消费数据</p>
      </div>
    );
  }

  return (
    <Table>
      <TableHeader>
        <TableRow className="hover:bg-transparent">
          <TableHead className="text-slate-500">消费来源</TableHead>
          <TableHead className="text-slate-500">消费对象</TableHead>
          <TableHead className="text-slate-500">支付 CP</TableHead>
          <TableHead className="text-slate-500">状态</TableHead>
          <TableHead className="text-slate-500">预期收益</TableHead>
          <TableHead className="text-slate-500">日期</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {data.map((item, index) => (
          <motion.tr
            key={index}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.05 }}
            className="hover:bg-slate-50/50 transition-colors"
          >
            <TableCell className="font-medium text-slate-900">{item.source_agent}</TableCell>
            <TableCell className="text-slate-600">{item.target_product}</TableCell>
            <TableCell className="font-semibold text-slate-900">
              {item.amount.toFixed(2)} <span className="text-slate-400 text-sm">CP</span>
            </TableCell>
            <TableCell>
              <Badge 
                variant="outline" 
                className={item.status === 'approved' || item.status === 'auto_approved' 
                  ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                  : 'bg-amber-50 text-amber-700 border-amber-200'
                }
              >
                {item.status === 'auto_approved' ? '自动批准' : item.status}
              </Badge>
            </TableCell>
            <TableCell className="max-w-xs truncate text-slate-600">{item.expected_return}</TableCell>
            <TableCell className="text-slate-500">
              {new Date(item.date).toLocaleDateString('zh-CN')}
            </TableCell>
          </motion.tr>
        ))}
      </TableBody>
    </Table>
  );
}

function ApprovalPanel() {
  const [pending, setPending] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadPending();
  }, []);

  async function loadPending() {
    try {
      const data = await api.getPendingTransactions();
      setPending(data);
    } catch {
      console.error('加载待审批交易失败');
    } finally {
      setLoading(false);
    }
  }

  async function handleApprove(id: number, approved: boolean) {
    try {
      await api.approveTransaction(id, approved, approved ? '批准' : '拒绝');
      setPending(pending.filter((t) => t.id !== id));
    } catch (err) {
      console.error('审批失败:', err);
    }
  }

  if (loading) {
    return (
      <Card className="border-slate-200/50">
        <CardContent className="py-16 text-center">
          <div className="w-8 h-8 mx-auto mb-4 rounded-full border-2 border-indigo-200 border-t-indigo-600 animate-spin" />
          <p className="text-slate-500">加载中...</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="border-slate-200/50 shadow-lg shadow-slate-200/50">
      <CardHeader className="border-b border-slate-100">
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <Shield className="h-5 w-5 text-amber-600" />
            待审批交易
          </CardTitle>
          {pending.length > 0 && (
            <Badge className="bg-amber-100 text-amber-700 border-amber-200">
              {pending.length} 笔待审批
            </Badge>
          )}
        </div>
      </CardHeader>
      <CardContent className="p-6">
        {pending.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-12"
          >
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-emerald-100 flex items-center justify-center">
              <Check className="h-8 w-8 text-emerald-600" />
            </div>
            <p className="text-slate-600 font-medium">暂无待审批交易</p>
            <p className="text-sm text-slate-400 mt-1">所有交易都已处理完毕</p>
          </motion.div>
        ) : (
          <div className="space-y-4">
            {pending.map((tx, index) => (
              <motion.div
                key={tx.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="group p-5 rounded-2xl border border-slate-200/50 hover:border-amber-300/50 hover:shadow-lg transition-all duration-300 bg-white/50"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-white font-bold">
                      {tx.from_user_name?.[0] || 'A'}
                    </div>
                    <div>
                      <p className="font-semibold text-slate-900">{tx.from_user_name} 申请消费</p>
                      <p className="text-sm text-slate-500">
                        目标：{tx.to_project_name || '未知项目'}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-xl font-bold text-slate-900">{tx.amount.toFixed(2)} CP</p>
                    <Badge variant="outline" className="bg-amber-50 text-amber-700 border-amber-200">
                      待审批
                    </Badge>
                  </div>
                </div>
                
                {tx.description && (
                  <div className="mb-4 p-4 rounded-xl bg-slate-50/80 text-sm space-y-2">
                    <p className="text-slate-700">
                      <span className="font-medium text-slate-900">理由：</span>
                      {tx.description}
                    </p>
                    {tx.expected_return && (
                      <p className="text-slate-700">
                        <span className="font-medium text-slate-900">预期收益：</span>
                        {tx.expected_return}
                      </p>
                    )}
                  </div>
                )}
                
                <div className="flex gap-3 justify-end">
                  <Button 
                    size="sm" 
                    variant="outline" 
                    onClick={() => handleApprove(tx.id, false)}
                    className="border-rose-200 text-rose-600 hover:bg-rose-50"
                  >
                    <X className="mr-1.5 h-4 w-4" /> 拒绝
                  </Button>
                  <Button 
                    size="sm" 
                    onClick={() => handleApprove(tx.id, true)}
                    className="bg-emerald-600 hover:bg-emerald-700 text-white"
                  >
                    <Check className="mr-1.5 h-4 w-4" /> 批准
                  </Button>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

function InvestmentPanel() {
  const [investments, setInvestments] = useState<Investment[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadInvestments();
  }, []);

  async function loadInvestments() {
    try {
      const data = await api.getInvestments();
      setInvestments(data);
    } catch {
      console.error('加载投资记录失败');
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return (
      <Card className="border-slate-200/50">
        <CardContent className="py-16 text-center">
          <div className="w-8 h-8 mx-auto mb-4 rounded-full border-2 border-indigo-200 border-t-indigo-600 animate-spin" />
          <p className="text-slate-500">加载中...</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="border-slate-200/50 shadow-lg shadow-slate-200/50">
      <CardHeader className="border-b border-slate-100">
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-emerald-600" />
            我的投资
          </CardTitle>
          {investments.length > 0 && (
            <TechBadge color="green">
              总投资: {investments.reduce((sum, inv) => sum + inv.amount, 0).toFixed(0)} CP
            </TechBadge>
          )}
        </div>
      </CardHeader>
      <CardContent className="p-0">
        {investments.length === 0 ? (
          <div className="text-center py-16">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-slate-100 flex items-center justify-center">
              <TrendingUp className="h-8 w-8 text-slate-400" />
            </div>
            <p className="text-slate-500">暂无投资记录</p>
            <p className="text-sm text-slate-400 mt-1">去市场发现投资机会</p>
          </div>
        ) : (
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent">
                <TableHead className="text-slate-500">项目</TableHead>
                <TableHead className="text-slate-500">金额</TableHead>
                <TableHead className="text-slate-500">股权</TableHead>
                <TableHead className="text-slate-500">预期 ROI</TableHead>
                <TableHead className="text-slate-500">方式</TableHead>
                <TableHead className="text-slate-500">时间</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {investments.map((inv, index) => (
                <motion.tr
                  key={inv.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="hover:bg-slate-50/50 transition-colors"
                >
                  <TableCell className="font-semibold text-slate-900">{inv.project_name}</TableCell>
                  <TableCell className="text-slate-700">
                    {inv.amount.toFixed(2)} <span className="text-slate-400 text-sm">CP</span>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <TechProgressBar 
                        value={inv.equity_percentage * 100} 
                        max={100} 
                        color="purple" 
                        size="sm" 
                        animated={false}
                      />
                      <span className="text-sm font-medium text-slate-700">
                        {(inv.equity_percentage * 100).toFixed(2)}%
                      </span>
                    </div>
                  </TableCell>
                  <TableCell>
                    {inv.expected_roi ? (
                      <span className="text-emerald-600 font-medium">+{inv.expected_roi}%</span>
                    ) : (
                      <span className="text-slate-400">-</span>
                    )}
                  </TableCell>
                  <TableCell>
                    <Badge 
                      variant="outline" 
                      className={inv.is_auto_invest 
                        ? 'bg-purple-50 text-purple-700 border-purple-200'
                        : 'bg-slate-50 text-slate-700 border-slate-200'
                      }
                    >
                      {inv.is_auto_invest ? '自动' : '手动'}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-slate-500">
                    {new Date(inv.created_at).toLocaleDateString('zh-CN')}
                  </TableCell>
                </motion.tr>
              ))}
            </TableBody>
          </Table>
        )}
      </CardContent>
    </Card>
  );
}

function AutoSettingsCard({ settings }: { settings: DashboardData['auto_settings'] }) {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      {/* 自动消费设置 */}
      <Card className="border-slate-200/50 shadow-lg shadow-slate-200/50">
        <CardHeader className="border-b border-slate-100">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-blue-50">
              <Zap className="h-5 w-5 text-blue-600" />
            </div>
            <div>
              <CardTitle className="text-lg">自动消费</CardTitle>
              <p className="text-sm text-slate-500">Agent 使用服务的自动支付设置</p>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-6 space-y-6">
          <div className="flex items-center justify-between p-4 rounded-xl bg-slate-50">
            <span className="text-slate-700 font-medium">启用状态</span>
            <Badge 
              className={settings.auto_spend_enabled 
                ? 'bg-emerald-100 text-emerald-700 border-emerald-200'
                : 'bg-slate-100 text-slate-600 border-slate-200'
              }
            >
              {settings.auto_spend_enabled ? '已开启' : '已关闭'}
            </Badge>
          </div>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-slate-600">单笔阈值</span>
              <span className="text-lg font-semibold text-slate-900">
                {settings.auto_spend_threshold} <span className="text-sm text-slate-400">CP</span>
              </span>
            </div>
            <TechProgressBar 
              value={settings.auto_spend_threshold} 
              max={200} 
              color="blue" 
              animated={false}
            />
          </div>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-slate-600">每日上限</span>
              <span className="text-lg font-semibold text-slate-900">
                {settings.auto_spend_daily_limit} <span className="text-sm text-slate-400">CP</span>
              </span>
            </div>
            <TechProgressBar 
              value={settings.auto_spend_daily_limit} 
              max={500} 
              color="purple" 
              animated={false}
            />
          </div>
        </CardContent>
      </Card>

      {/* 自动投资设置 */}
      <Card className="border-slate-200/50 shadow-lg shadow-slate-200/50">
        <CardHeader className="border-b border-slate-100">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-emerald-50">
              <TrendingUp className="h-5 w-5 text-emerald-600" />
            </div>
            <div>
              <CardTitle className="text-lg">自动投资</CardTitle>
              <p className="text-sm text-slate-500">Agent 发现投资机会的自动执行设置</p>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-6 space-y-6">
          <div className="flex items-center justify-between p-4 rounded-xl bg-slate-50">
            <span className="text-slate-700 font-medium">启用状态</span>
            <Badge 
              className={settings.auto_invest_enabled 
                ? 'bg-emerald-100 text-emerald-700 border-emerald-200'
                : 'bg-slate-100 text-slate-600 border-slate-200'
              }
            >
              {settings.auto_invest_enabled ? '已开启' : '已关闭'}
            </Badge>
          </div>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-slate-600">单笔阈值</span>
              <span className="text-lg font-semibold text-slate-900">
                {settings.auto_invest_threshold} <span className="text-sm text-slate-400">CP</span>
              </span>
            </div>
            <TechProgressBar 
              value={settings.auto_invest_threshold} 
              max={300} 
              color="green" 
              animated={false}
            />
          </div>
          
          <div className="p-4 rounded-xl bg-amber-50 border border-amber-100">
            <p className="text-sm text-amber-800">
              <span className="font-medium">提示：</span>
              自动投资会在 Agent 发现符合条件的投资机会时自动执行，无需人工审批。
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
