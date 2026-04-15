'use client';

import { useDashboardStats } from '@/lib/hooks';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import {
  Users,
  TrendingUp,
  FileText,
  CheckSquare,
  Plus,
} from 'lucide-react';
import Link from 'next/link';

const chartData = [
  { month: 'Jan', revenue: 4000, deals: 24 },
  { month: 'Feb', revenue: 3000, deals: 13 },
  { month: 'Mar', revenue: 2000, deals: 9 },
  { month: 'Apr', revenue: 2780, deals: 39 },
  { month: 'May', revenue: 1890, deals: 23 },
  { month: 'Jun', revenue: 2390, deals: 34 },
];

const pipelineData = [
  { name: 'Lead', value: 45, fill: '#5c7cfa' },
  { name: 'Qualified', value: 28, fill: '#748ffc' },
  { name: 'Proposal', value: 18, fill: '#91a7ff' },
  { name: 'Negotiation', value: 9, fill: '#bac8ff' },
];

export default function DashboardPage() {
  const { stats, loading } = useDashboardStats();

  if (loading) {
    return (
      <div className="p-8">
        <div className="grid gap-4 md:grid-cols-4 mb-8">
          {[1, 2, 3, 4].map((i) => (
            <Skeleton key={i} className="h-32" />
          ))}
        </div>
        <Skeleton className="h-96" />
      </div>
    );
  }

  const statCards = [
    {
      icon: Users,
      label: 'Total Contacts',
      value: stats?.totalContacts || 0,
      color: 'text-blue-600',
    },
    {
      icon: TrendingUp,
      label: 'Opportunities',
      value: stats?.totalOpportunities || 0,
      color: 'text-green-600',
    },
    {
      icon: FileText,
      label: 'Pending Invoices',
      value: stats?.pendingInvoices || 0,
      color: 'text-orange-600',
    },
    {
      icon: CheckSquare,
      label: 'Tasks Today',
      value: stats?.upcomingActivities || 0,
      color: 'text-purple-600',
    },
  ];

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Dashboard</h1>
        <p className="text-muted-foreground">Welcome back! Here&apos;s your business overview.</p>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-4 mb-8">
        {statCards.map((card, index) => {
          const Icon = card.icon;
          return (
            <Card key={index}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{card.label}</CardTitle>
                <Icon className={`h-4 w-4 ${card.color}`} />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{card.value}</div>
                <p className="text-xs text-muted-foreground mt-1">From your data</p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Charts Section */}
      <div className="grid gap-8 md:grid-cols-3 mb-8">
        {/* Revenue Chart */}
        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle>Revenue Trend</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="revenue"
                  stroke="#5c7cfa"
                  strokeWidth={2}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Pipeline Distribution */}
        <Card>
          <CardHeader>
            <CardTitle>Sales Pipeline</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={pipelineData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={2}
                  dataKey="value"
                >
                  {pipelineData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4 md:grid-cols-3">
          <Button asChild variant="outline" className="justify-start h-auto p-4">
            <Link href="/dashboard/contacts">
              <Plus className="h-4 w-4 mr-2" />
              <span>Add New Contact</span>
            </Link>
          </Button>
          <Button asChild variant="outline" className="justify-start h-auto p-4">
            <Link href="/dashboard/opportunities">
              <Plus className="h-4 w-4 mr-2" />
              <span>Create Deal</span>
            </Link>
          </Button>
          <Button asChild variant="outline" className="justify-start h-auto p-4">
            <Link href="/dashboard/invoices">
              <Plus className="h-4 w-4 mr-2" />
              <span>New Invoice</span>
            </Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
