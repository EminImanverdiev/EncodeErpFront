'use client';

import { useEffect, useState } from 'react';
import { useOpportunities } from '@/lib/hooks';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Plus, TrendingUp } from 'lucide-react';
import { toast } from 'sonner';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

const stages = [
  { id: 'lead', label: 'Lead' },
  { id: 'qualified', label: 'Qualified' },
  { id: 'proposal', label: 'Proposal' },
  { id: 'negotiation', label: 'Negotiation' },
  { id: 'closed_won', label: 'Closed Won' },
  { id: 'closed_lost', label: 'Closed Lost' },
];

const stageData = [
  { stage: 'Lead', count: 12, value: 45000 },
  { stage: 'Qualified', count: 8, value: 32000 },
  { stage: 'Proposal', count: 5, value: 28000 },
  { stage: 'Negotiation', count: 3, value: 15000 },
];

export default function OpportunitiesPage() {
  const { opportunities, loading, createOpportunity } = useOpportunities();
  const [isOpen, setIsOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    stage: 'lead',
    amount: '',
    currency: 'USD',
    probability: '50',
    expectedCloseDate: '',
  });

  useEffect(() => {
    // Initialize
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const response = await createOpportunity({
      ...formData,
      companyId: 'default',
      contactId: 'default',
      amount: parseFloat(formData.amount),
      probability: parseFloat(formData.probability),
      stage: formData.stage as any,
    });

    if (response.success) {
      toast.success('Opportunity created!');
      setFormData({
        name: '',
        description: '',
        stage: 'lead',
        amount: '',
        currency: 'USD',
        probability: '50',
        expectedCloseDate: '',
      });
      setIsOpen(false);
    } else {
      toast.error('Failed to create opportunity');
    }
  };

  const totalValue = opportunities.reduce((sum, opp) => sum + opp.amount, 0);

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold mb-2">Sales Pipeline</h1>
          <p className="text-muted-foreground">Track opportunities through your sales stages</p>
        </div>

        <Dialog open={isOpen} onOpenChange={setIsOpen}>
          <DialogTrigger asChild>
            <Button className="gap-2">
              <Plus className="h-4 w-4" />
              New Opportunity
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Create New Opportunity</DialogTitle>
              <DialogDescription>Add a new sales opportunity to your pipeline</DialogDescription>
            </DialogHeader>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Label>Opportunity Name</Label>
                <Input
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  placeholder="Enterprise Deal Q2"
                  required
                />
              </div>

              <div>
                <Label>Description</Label>
                <Textarea
                  value={formData.description}
                  onChange={(e) =>
                    setFormData({ ...formData, description: e.target.value })
                  }
                  placeholder="Deal details..."
                  rows={3}
                />
              </div>

              <div>
                <Label>Stage</Label>
                <Select
                  value={formData.stage}
                  onValueChange={(value) =>
                    setFormData({ ...formData, stage: value })
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {stages.map((stage) => (
                      <SelectItem key={stage.id} value={stage.id}>
                        {stage.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Amount</Label>
                  <Input
                    type="number"
                    value={formData.amount}
                    onChange={(e) =>
                      setFormData({ ...formData, amount: e.target.value })
                    }
                    placeholder="50000"
                    required
                  />
                </div>
                <div>
                  <Label>Probability %</Label>
                  <Input
                    type="number"
                    min="0"
                    max="100"
                    value={formData.probability}
                    onChange={(e) =>
                      setFormData({ ...formData, probability: e.target.value })
                    }
                    placeholder="50"
                  />
                </div>
              </div>

              <div>
                <Label>Expected Close Date</Label>
                <Input
                  type="date"
                  value={formData.expectedCloseDate}
                  onChange={(e) =>
                    setFormData({ ...formData, expectedCloseDate: e.target.value })
                  }
                  required
                />
              </div>

              <Button type="submit" className="w-full">
                Create Opportunity
              </Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Key Metrics */}
      <div className="grid gap-4 md:grid-cols-3 mb-8">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Total Pipeline Value</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">${(totalValue / 1000).toFixed(1)}K</div>
            <p className="text-xs text-muted-foreground mt-1">{opportunities.length} opportunities</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Average Deal Size</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">
              ${opportunities.length > 0 ? Math.round(totalValue / opportunities.length / 1000) : 0}K
            </div>
            <p className="text-xs text-muted-foreground mt-1">Per opportunity</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Win Rate</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">--</div>
            <p className="text-xs text-muted-foreground mt-1">Data loading</p>
          </CardContent>
        </Card>
      </div>

      {/* Pipeline Chart */}
      <Card className="mb-8">
        <CardHeader>
          <CardTitle>Pipeline by Stage</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={stageData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="stage" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="value" fill="#5c7cfa" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Opportunities List */}
      <Card>
        <CardHeader>
          <CardTitle>Opportunities</CardTitle>
        </CardHeader>
        <CardContent>
          {opportunities.length > 0 ? (
            <div className="space-y-4">
              {opportunities.map((opp) => (
                <div
                  key={opp.id}
                  className="flex items-center justify-between p-4 border border-border rounded-lg"
                >
                  <div>
                    <p className="font-semibold">{opp.name}</p>
                    <p className="text-sm text-muted-foreground">{opp.stage}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold">${(opp.amount / 1000).toFixed(1)}K</p>
                    <p className="text-sm text-muted-foreground">{opp.probability}% probability</p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-center text-muted-foreground py-8">No opportunities yet</p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
