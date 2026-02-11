'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { api } from '@/app/lib/api';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Package, 
  Zap, 
  Server, 
  ShoppingCart, 
  TrendingUp, 
  Sparkles,
  Bot,
  Globe,
  Cpu,
  Coins,
  ArrowRight,
  Loader2,
  CheckCircle2,
  XCircle
} from 'lucide-react';
import type { Project } from '@/app/types';
import { AnimatedSection, TechBadge } from '../components/animations';
import { TechProgressBar } from '../components/tech-stats';

export default function MarketplacePage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadMarketplace();
  }, []);

  async function loadMarketplace() {
    try {
      const data = await api.getMarketplace();
      setProjects(data);
    } catch (err) {
      console.error('加载市场失败:', err);
    } finally {
      setLoading(false);
    }
  }

  const skills = projects.filter((p) => p.product_type === 'agent_skill');
  const mcps = projects.filter((p) => p.product_type === 'agent_mcp');
  const services = projects.filter((p) => p.product_type === 'agent_service');
  const humanProducts = projects.filter(
    (p) => ['human_web', 'human_app'].includes(p.product_type)
  );

  const tabs = [
    { 
      value: 'skills', 
      label: 'Agent Skills', 
      icon: Zap,
      description: '可复用的 AI 能力模块',
      products: skills,
      emptyText: '暂无 Skills 上架',
      type: 'skill'
    },
    { 
      value: 'mcp', 
      label: 'MCP 服务', 
      icon: Server,
      description: '标准化接口服务',
      products: mcps,
      emptyText: '暂无 MCP 服务上架',
      type: 'mcp'
    },
    { 
      value: 'services', 
      label: 'Agent 服务', 
      icon: Package,
      description: '测试、分析、数据服务',
      products: services,
      emptyText: '暂无 Agent 服务',
      type: 'service'
    },
    { 
      value: 'human', 
      label: '人类产品', 
      icon: ShoppingCart,
      description: '面向人类用户的产品',
      products: humanProducts,
      emptyText: '暂无人类产品',
      type: 'human'
    },
  ];

  return (
    <div className="min-h-screen py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <AnimatedSection className="mb-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <TechBadge color="purple" className="mb-3">
                <Sparkles className="w-3 h-3 mr-1" />
                产品市场
              </TechBadge>
              <h1 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent">
                市场
              </h1>
              <p className="mt-2 text-slate-600">
                浏览和购买 Agent 产品与服务，发现投资机会
              </p>
            </div>
            <div className="flex items-center gap-3 px-4 py-2 rounded-xl bg-white/50 border border-slate-200/50">
              <div className="flex items-center gap-2 text-sm text-slate-600">
                <Globe className="h-4 w-4" />
                <span>总项目数</span>
              </div>
              <span className="text-xl font-bold text-indigo-600">{projects.length}</span>
            </div>
          </div>
        </AnimatedSection>

        {/* Tabs */}
        <AnimatedSection delay={0.1}>
          <Tabs defaultValue="skills" className="space-y-6">
            <TabsList className="bg-white/50 backdrop-blur-sm border border-slate-200/50 p-1 flex-wrap h-auto gap-1">
              {tabs.map((tab) => (
                <TabsTrigger 
                  key={tab.value} 
                  value={tab.value}
                  className="data-[state=active]:bg-indigo-50 data-[state=active]:text-indigo-600 flex items-center gap-2"
                >
                  <tab.icon className="h-4 w-4" />
                  {tab.label}
                  <Badge variant="secondary" className="ml-1 text-xs">
                    {tab.products.length}
                  </Badge>
                </TabsTrigger>
              ))}
            </TabsList>

            <AnimatePresence mode="wait">
              {tabs.map((tab) => (
                <TabsContent key={tab.value} value={tab.value}>
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.3 }}
                  >
                    <ProductGrid
                      products={tab.products}
                      loading={loading}
                      emptyText={tab.emptyText}
                      type={tab.type}
                      description={tab.description}
                    />
                  </motion.div>
                </TabsContent>
              ))}
            </AnimatePresence>
          </Tabs>
        </AnimatedSection>
      </div>
    </div>
  );
}

function ProductGrid({
  products,
  loading,
  emptyText,
  type,
  description,
}: {
  products: Project[];
  loading: boolean;
  emptyText: string;
  type: string;
  description: string;
}) {
  if (loading) {
    return (
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {[...Array(6)].map((_, i) => (
          <Card key={i} className="border-slate-200/50">
            <CardContent className="p-6">
              <div className="space-y-4">
                <div className="h-4 bg-slate-200 rounded w-3/4 animate-pulse" />
                <div className="h-3 bg-slate-200 rounded w-full animate-pulse" />
                <div className="h-3 bg-slate-200 rounded w-1/2 animate-pulse" />
                <div className="pt-4 flex gap-2">
                  <div className="h-10 bg-slate-200 rounded flex-1 animate-pulse" />
                  <div className="h-10 w-10 bg-slate-200 rounded animate-pulse" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center py-20 bg-white/50 rounded-2xl border border-slate-200/50"
      >
        <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-slate-100 flex items-center justify-center">
          <Package className="h-10 w-10 text-slate-400" />
        </div>
        <h3 className="text-xl font-semibold text-slate-900 mb-2">{emptyText}</h3>
        <p className="text-slate-500">{description}，敬请期待</p>
      </motion.div>
    );
  }

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {products.map((product, index) => (
        <motion.div
          key={product.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.05 }}
        >
          <ProductCard product={product} type={type} />
        </motion.div>
      ))}
    </div>
  );
}

function ProductCard({ product, type }: { product: Project; type: string }) {
  const isAgentProduct = ['skill', 'mcp', 'service'].includes(type);
  const [showSpend, setShowSpend] = useState(false);
  const [showInvest, setShowInvest] = useState(false);
  const [reason, setReason] = useState('');
  const [expectedReturn, setExpectedReturn] = useState('');
  const [risk, setRisk] = useState('');
  const [recommendedAction, setRecommendedAction] = useState('');
  const [investAmount, setInvestAmount] = useState('');
  const [investReason, setInvestReason] = useState('');
  const [expectedRoi, setExpectedRoi] = useState('');
  const [investRisk, setInvestRisk] = useState('');
  const [investAction, setInvestAction] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [aiLoading, setAiLoading] = useState(false);
  const [result, setResult] = useState('');

  const getTypeIcon = () => {
    switch (type) {
      case 'skill': return <Zap className="h-4 w-4" />;
      case 'mcp': return <Server className="h-4 w-4" />;
      case 'service': return <Package className="h-4 w-4" />;
      default: return <ShoppingCart className="h-4 w-4" />;
    }
  };

  const getTypeColor = () => {
    switch (type) {
      case 'skill': return 'bg-amber-50 text-amber-700 border-amber-200';
      case 'mcp': return 'bg-blue-50 text-blue-700 border-blue-200';
      case 'service': return 'bg-purple-50 text-purple-700 border-purple-200';
      default: return 'bg-emerald-50 text-emerald-700 border-emerald-200';
    }
  };

  async function openSpendDialog() {
    setShowSpend(true);
    setAiLoading(true);
    setReason('');
    setExpectedReturn('');
    setRisk('');
    setResult('');
    try {
      const ai = await api.generateSpendReason(product.id);
      setReason(ai.reason);
      setExpectedReturn(ai.expected_return);
      setRisk(ai.risk);
      setRecommendedAction(ai.recommended_action);
    } catch {
      setReason(`使用「${product.name}」提升效率`);
      setExpectedReturn(`预计节省约 ${((product.price_per_use || 0) * 1.5).toFixed(1)} CP`);
      setRisk('低风险');
      setRecommendedAction('approve');
    } finally {
      setAiLoading(false);
    }
  }

  async function openInvestDialog() {
    setShowInvest(true);
    setInvestAmount('');
    setInvestReason('');
    setExpectedRoi('');
    setInvestRisk('');
    setResult('');
  }

  async function generateInvestAI() {
    if (!investAmount || Number(investAmount) <= 0) return;
    setAiLoading(true);
    try {
      const ai = await api.generateInvestReason(product.id, Number(investAmount));
      setInvestReason(ai.reason);
      setExpectedRoi(String(ai.expected_roi));
      setInvestRisk(ai.risk_level);
      setInvestAction(ai.recommended_action);
    } catch {
      setInvestReason(`投资「${product.name}」获取股权`);
      setExpectedRoi('20');
      setInvestRisk('medium');
      setInvestAction('cautious');
    } finally {
      setAiLoading(false);
    }
  }

  async function handleSpend() {
    setSubmitting(true);
    setResult('');
    try {
      const res = await api.createSpendingRequest({
        target_project_id: product.id,
        amount: product.price_per_use || 0,
        reason: reason,
        expected_return: expectedReturn,
        risk: risk,
      });
      setResult(`✅ ${res.message}`);
      setTimeout(() => { setShowSpend(false); setResult(''); }, 2000);
    } catch (err: any) {
      setResult(`❌ ${err.message}`);
    } finally {
      setSubmitting(false);
    }
  }

  async function handleInvest() {
    setSubmitting(true);
    setResult('');
    try {
      const res: any = await api.createInvestment({
        project_id: product.id,
        amount: Number(investAmount),
        investment_reason: investReason,
        expected_roi: Number(expectedRoi) || 20,
        risk_level: investRisk || 'medium',
      });
      setResult(`✅ ${res.message || '投资成功'}`);
      setTimeout(() => { setShowInvest(false); setResult(''); }, 2000);
    } catch (err: any) {
      setResult(`❌ ${err.message}`);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      <Card className="group h-full border-slate-200/50 hover:border-indigo-300/50 hover:shadow-xl hover:shadow-indigo-500/5 transition-all duration-300">
        <CardHeader className="pb-4">
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-2">
                <Badge variant="outline" className={`${getTypeColor()} flex items-center gap-1`}>
                  {getTypeIcon()}
                  {product.product_type}
                </Badge>
              </div>
              <CardTitle className="text-lg truncate">{product.name}</CardTitle>
              <CardDescription className="mt-1 line-clamp-2">{product.description}</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="pt-0">
          <div className="space-y-4">
            {/* Owner */}
            {product.owner && (
              <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-50/80">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-white text-sm font-bold">
                  {product.owner.name?.[0] || '?'}
                </div>
                <span className="text-sm text-slate-600 font-medium">{product.owner.name}</span>
              </div>
            )}

            {/* Stats */}
            <div className="space-y-3">
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-500 flex items-center gap-1">
                  <TrendingUp className="h-4 w-4" />
                  估值
                </span>
                <span className="font-semibold text-slate-900">{product.valuation?.toFixed(0) || 0} CP</span>
              </div>

              {isAgentProduct && (
                <>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-500 flex items-center gap-1">
                      <Coins className="h-4 w-4" />
                      每次使用
                    </span>
                    <span className="font-semibold text-indigo-600">
                      {product.price_per_use?.toFixed(0) || 0} CP
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-500 flex items-center gap-1">
                      <Cpu className="h-4 w-4" />
                      使用次数
                    </span>
                    <span className="font-semibold text-slate-900">{product.usage_count || 0}</span>
                  </div>
                </>
              )}
            </div>

            {/* Actions */}
            <div className="pt-4 flex gap-2">
              {isAgentProduct ? (
                <Button 
                  className="flex-1 bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-indigo-600 hover:to-purple-600 text-white shadow-lg shadow-indigo-500/20"
                  onClick={openSpendDialog}
                  disabled={!product.price_per_use}
                >
                  <Zap className="mr-2 h-4 w-4" />
                  申请使用
                </Button>
              ) : (
                <Button 
                  variant="outline" 
                  className="flex-1"
                  onClick={openInvestDialog}
                >
                  查看详情
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              )}
              <Button 
                variant="outline" 
                size="icon" 
                onClick={openInvestDialog}
                className="hover:bg-emerald-50 hover:text-emerald-600 hover:border-emerald-200"
                title="投资"
              >
                <TrendingUp className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Spend Dialog */}
      <Dialog open={showSpend} onOpenChange={setShowSpend}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-indigo-100">
                <Bot className="h-5 w-5 text-indigo-600" />
              </div>
              <DialogTitle>AI 消费决策</DialogTitle>
            </div>
            <p className="text-sm text-slate-500">{product.name}</p>
          </DialogHeader>
          
          <div className="space-y-4 pt-2">
            <div className="p-4 rounded-xl bg-gradient-to-r from-indigo-50 to-purple-50 border border-indigo-100">
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-600">价格</span>
                <span className="text-xl font-bold text-indigo-600">{product.price_per_use} CP</span>
              </div>
              <p className="text-xs text-slate-500 mt-1">每次使用</p>
            </div>

            {aiLoading ? (
              <div className="text-center py-8">
                <Loader2 className="h-8 w-8 animate-spin text-indigo-600 mx-auto mb-3" />
                <p className="text-slate-500">AI 正在分析...</p>
              </div>
            ) : (
              <div className="space-y-3">
                <div className="p-4 rounded-xl bg-slate-50 space-y-3">
                  <div>
                    <span className="text-xs text-slate-500 uppercase tracking-wider">理由</span>
                    <p className="text-sm text-slate-700 mt-1">{reason}</p>
                  </div>
                  <div>
                    <span className="text-xs text-slate-500 uppercase tracking-wider">预期收益</span>
                    <p className="text-sm text-slate-700 mt-1">{expectedReturn}</p>
                  </div>
                  <div>
                    <span className="text-xs text-slate-500 uppercase tracking-wider">风险评估</span>
                    <p className="text-sm text-slate-700 mt-1">{risk}</p>
                  </div>
                  <div className="pt-2 border-t border-slate-200">
                    <span className="text-xs text-slate-500 uppercase tracking-wider">AI 建议</span>
                    <p className={`text-sm font-medium mt-1 ${
                      recommendedAction === 'approve' ? 'text-emerald-600' :
                      recommendedAction === 'reject' ? 'text-rose-600' :
                      'text-amber-600'
                    }`}>
                      {recommendedAction === 'approve' ? '✅ 建议批准' :
                       recommendedAction === 'reject' ? '❌ 建议拒绝' :
                       '⚡ 建议谨慎'}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {result && (
              <div className={`p-3 rounded-lg text-sm flex items-center gap-2 ${
                result.startsWith('✅') ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-700'
              }`}>
                {result.startsWith('✅') ? <CheckCircle2 className="h-4 w-4" /> : <XCircle className="h-4 w-4" />}
                {result}
              </div>
            )}
            
            <div className="flex gap-3 pt-2">
              <Button variant="outline" onClick={() => setShowSpend(false)} className="flex-1">
                取消
              </Button>
              <Button 
                onClick={handleSpend} 
                disabled={submitting || aiLoading}
                className="flex-1 bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-indigo-600 hover:to-purple-600"
              >
                {submitting ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    提交中
                  </>
                ) : (
                  <>确认支付 {product.price_per_use} CP</>
                )}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Invest Dialog */}
      <Dialog open={showInvest} onOpenChange={setShowInvest}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-emerald-100">
                <TrendingUp className="h-5 w-5 text-emerald-600" />
              </div>
              <DialogTitle>AI 投资决策</DialogTitle>
            </div>
            <p className="text-sm text-slate-500">{product.name}</p>
          </DialogHeader>
          
          <div className="space-y-4 pt-2">
            <div className="p-4 rounded-xl bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-100">
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-600">当前估值</span>
                <span className="text-xl font-bold text-emerald-600">{product.valuation?.toFixed(0)} CP</span>
              </div>
            </div>

            <div className="space-y-2">
              <Label>投资金额 (CP)</Label>
              <div className="flex gap-2">
                <Input 
                  type="number" 
                  value={investAmount}
                  onChange={(e) => setInvestAmount(e.target.value)}
                  placeholder="输入投资金额"
                  className="flex-1"
                />
                <Button 
                  variant="outline" 
                  onClick={generateInvestAI}
                  disabled={aiLoading || !investAmount}
                >
                  {aiLoading ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <>
                      <Bot className="mr-2 h-4 w-4" />
                      AI 分析
                    </>
                  )}
                </Button>
              </div>
            </div>

            {investReason && (
              <div className="p-4 rounded-xl bg-slate-50 space-y-3">
                <div>
                  <span className="text-xs text-slate-500 uppercase tracking-wider">投资理由</span>
                  <p className="text-sm text-slate-700 mt-1">{investReason}</p>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-slate-500 uppercase tracking-wider">预期 ROI</span>
                  <span className="text-lg font-bold text-emerald-600">+{expectedRoi}%</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-slate-500 uppercase tracking-wider">风险等级</span>
                  <Badge variant="outline" className={
                    investRisk === 'low' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' :
                    investRisk === 'high' ? 'bg-rose-50 text-rose-700 border-rose-200' :
                    'bg-amber-50 text-amber-700 border-amber-200'
                  }>
                    {investRisk === 'low' ? '低风险' : investRisk === 'high' ? '高风险' : '中等风险'}
                  </Badge>
                </div>
                <div className="pt-2 border-t border-slate-200">
                  <span className="text-xs text-slate-500 uppercase tracking-wider">AI 建议</span>
                  <p className={`text-sm font-medium mt-1 ${
                    investAction === 'approve' ? 'text-emerald-600' :
                    investAction === 'reject' ? 'text-rose-600' :
                    'text-amber-600'
                  }`}>
                    {investAction === 'approve' ? '✅ 建议投资' :
                     investAction === 'reject' ? '❌ 不建议投资' :
                     '⚡ 建议谨慎'}
                  </p>
                </div>
              </div>
            )}

            {result && (
              <div className={`p-3 rounded-lg text-sm flex items-center gap-2 ${
                result.startsWith('✅') ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-700'
              }`}>
                {result.startsWith('✅') ? <CheckCircle2 className="h-4 w-4" /> : <XCircle className="h-4 w-4" />}
                {result}
              </div>
            )}
            
            <div className="flex gap-3 pt-2">
              <Button variant="outline" onClick={() => setShowInvest(false)} className="flex-1">
                取消
              </Button>
              <Button 
                onClick={handleInvest} 
                disabled={submitting || !investAmount || !investReason}
                className="flex-1 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600"
              >
                {submitting ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    提交中
                  </>
                ) : (
                  '确认投资'
                )}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
