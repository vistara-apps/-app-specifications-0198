import React from 'react';
import { useParams } from 'react-router-dom';
import { Card } from '../components/Card';
import { useAppStore } from '../store/useAppStore';
import { 
  TrendingUp, 
  Users, 
  DollarSign, 
  Zap,
  CreditCard,
  Globe,
  Calendar,
  ArrowUp,
  ArrowDown
} from 'lucide-react';

export function Analytics() {
  const { projectId } = useParams();
  const { projects, analytics, mintTransactions } = useAppStore();
  
  const project = projects.find(p => p.id === projectId);

  const stats = [
    {
      name: 'Total Mints',
      value: analytics.totalMints.toLocaleString(),
      change: '+12.5%',
      changeType: 'positive',
      icon: Users
    },
    {
      name: 'Revenue (ETH)',
      value: analytics.totalRevenue.toFixed(3),
      change: '+8.2%',
      changeType: 'positive',
      icon: DollarSign
    },
    {
      name: 'Conversion Rate',
      value: `${analytics.conversionRate}%`,
      change: '+4.1%',
      changeType: 'positive',
      icon: TrendingUp
    },
    {
      name: 'Gas Saved (ETH)',
      value: analytics.gasFeeSaved.toFixed(3),
      change: 'Gasless',
      changeType: 'neutral',
      icon: Zap
    }
  ];

  const paymentMethods = [
    { name: 'Crypto Payments', value: 68.5, icon: DollarSign },
    { name: 'Fiat (x402)', value: 31.5, icon: CreditCard }
  ];

  const geographicData = [
    { country: 'United States', percentage: 35.2 },
    { country: 'United Kingdom', percentage: 18.7 },
    { country: 'Germany', percentage: 12.3 },
    { country: 'Canada', percentage: 8.9 },
    { country: 'Others', percentage: 24.9 }
  ];

  const recentTransactions = mintTransactions.slice(0, 5);

  if (!project) {
    return (
      <div className="p-4 sm:p-6 lg:p-8">
        <Card>
          <div className="text-center py-8">
            <h2 className="text-xl font-semibold text-text-primary mb-2">
              Project Not Found
            </h2>
            <p className="text-text-secondary">
              The requested project analytics could not be found.
            </p>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-text-primary">Analytics Dashboard</h1>
        <p className="text-text-secondary mt-1">
          {project.name} ({project.symbol}) - Performance insights and metrics
        </p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <Card key={stat.name} className="animate-fade-in">
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <p className="text-sm font-medium text-text-secondary">{stat.name}</p>
                <p className="text-2xl font-bold text-text-primary mt-1">{stat.value}</p>
                <div className={`flex items-center mt-1 text-sm ${
                  stat.changeType === 'positive' ? 'text-success' : 
                  stat.changeType === 'negative' ? 'text-error' : 'text-text-secondary'
                }`}>
                  {stat.changeType === 'positive' && <ArrowUp className="w-4 h-4 mr-1" />}
                  {stat.changeType === 'negative' && <ArrowDown className="w-4 h-4 mr-1" />}
                  {stat.change}
                </div>
              </div>
              <div className="p-3 rounded-lg bg-primary/20">
                <stat.icon className="w-6 h-6 text-primary" />
              </div>
            </div>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Payment Methods */}
        <Card>
          <h3 className="text-lg font-semibold text-text-primary mb-6">
            Payment Methods Distribution
          </h3>
          <div className="space-y-4">
            {paymentMethods.map((method) => (
              <div key={method.name} className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <method.icon className="w-5 h-5 text-primary" />
                    <span className="text-text-primary">{method.name}</span>
                  </div>
                  <span className="text-text-primary font-semibold">
                    {method.value}%
                  </span>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-2">
                  <div
                    className="bg-primary h-2 rounded-full transition-all duration-500"
                    style={{ width: `${method.value}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Geographic Distribution */}
        <Card>
          <h3 className="text-lg font-semibold text-text-primary mb-6">
            <Globe className="w-5 h-5 inline mr-2" />
            Geographic Distribution
          </h3>
          <div className="space-y-3">
            {geographicData.map((country) => (
              <div key={country.country} className="flex items-center justify-between">
                <span className="text-text-primary">{country.country}</span>
                <div className="flex items-center space-x-3">
                  <div className="w-24 bg-gray-700 rounded-full h-2">
                    <div
                      className="bg-accent h-2 rounded-full transition-all duration-500"
                      style={{ width: `${(country.percentage / 35.2) * 100}%` }}
                    />
                  </div>
                  <span className="text-text-secondary text-sm w-12 text-right">
                    {country.percentage}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Recent Transactions */}
      <Card>
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-text-primary">
            Recent Mint Transactions
          </h3>
          <div className="flex items-center text-text-secondary text-sm">
            <Calendar className="w-4 h-4 mr-1" />
            Last 30 days
          </div>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-700">
                <th className="text-left py-3 px-4 text-text-secondary text-sm font-medium">
                  Wallet
                </th>
                <th className="text-left py-3 px-4 text-text-secondary text-sm font-medium">
                  Amount
                </th>
                <th className="text-left py-3 px-4 text-text-secondary text-sm font-medium">
                  Payment
                </th>
                <th className="text-left py-3 px-4 text-text-secondary text-sm font-medium">
                  Status
                </th>
                <th className="text-left py-3 px-4 text-text-secondary text-sm font-medium">
                  Gas
                </th>
              </tr>
            </thead>
            <tbody>
              {recentTransactions.length > 0 ? recentTransactions.map((tx) => (
                <tr key={tx.id} className="border-b border-gray-800">
                  <td className="py-3 px-4">
                    <span className="text-text-primary font-mono text-sm">
                      {tx.walletAddress?.slice(0, 6)}...{tx.walletAddress?.slice(-4)}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-text-primary">
                    {tx.amountMinted} {project.symbol}
                  </td>
                  <td className="py-3 px-4 text-text-primary">
                    {tx.paymentAmount} {tx.paymentCurrency}
                  </td>
                  <td className="py-3 px-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      tx.status === 'success' ? 'bg-success/20 text-success' :
                      tx.status === 'pending' ? 'bg-yellow-500/20 text-yellow-400' :
                      'bg-error/20 text-error'
                    }`}>
                      {tx.status}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    {tx.isGasless ? (
                      <span className="text-success text-sm">Free</span>
                    ) : (
                      <span className="text-text-secondary text-sm">Paid</span>
                    )}
                  </td>
                </tr>
              )) : (
                <tr>
                  <td colSpan="5" className="py-8 text-center text-text-secondary">
                    No transactions yet. Start minting to see data here.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}