import React from 'react';
import { Link } from 'react-router-dom';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { useAppStore } from '../store/useAppStore';
import { 
  Plus, 
  TrendingUp, 
  Users, 
  DollarSign, 
  Zap,
  ExternalLink,
  BarChart3
} from 'lucide-react';

export function Dashboard() {
  const { projects, analytics } = useAppStore();

  const stats = [
    {
      name: 'Total Mints',
      value: analytics.totalMints.toLocaleString(),
      icon: Users,
      change: '+12%',
      changeType: 'positive'
    },
    {
      name: 'Revenue (ETH)',
      value: analytics.totalRevenue.toFixed(3),
      icon: DollarSign,
      change: '+8.2%',
      changeType: 'positive'
    },
    {
      name: 'Conversion Rate',
      value: `${analytics.conversionRate}%`,
      icon: TrendingUp,
      change: '+4.1%',
      changeType: 'positive'
    },
    {
      name: 'Gas Fees Saved',
      value: `${analytics.gasFeeSaved} ETH`,
      icon: Zap,
      change: 'Gasless',
      changeType: 'neutral'
    }
  ];

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
        <div>
          <h1 className="text-3xl font-bold text-text-primary">Dashboard</h1>
          <p className="text-text-secondary mt-1">
            Manage your token projects and track performance
          </p>
        </div>
        <Link to="/create">
          <Button className="w-full sm:w-auto">
            <Plus className="w-4 h-4 mr-2" />
            Create New Project
          </Button>
        </Link>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <Card key={stat.name} className="animate-fade-in">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-text-secondary">{stat.name}</p>
                <p className="text-2xl font-bold text-text-primary mt-1">{stat.value}</p>
                <p className={`text-sm mt-1 ${
                  stat.changeType === 'positive' ? 'text-success' : 
                  stat.changeType === 'negative' ? 'text-error' : 'text-text-secondary'
                }`}>
                  {stat.change}
                </p>
              </div>
              <div className="p-3 rounded-lg bg-primary/20">
                <stat.icon className="w-6 h-6 text-primary" />
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Projects Section */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold text-text-primary">Your Projects</h2>
          <Link to="/analytics/1">
            <Button variant="outline" size="sm">
              <BarChart3 className="w-4 h-4 mr-2" />
              View Analytics
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <Card key={project.id} className="animate-slide-up">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-text-primary">
                    {project.name}
                  </h3>
                  <div className={`px-2 py-1 rounded-full text-xs font-medium ${
                    project.isActive 
                      ? 'bg-success/20 text-success' 
                      : 'bg-gray-700 text-text-secondary'
                  }`}>
                    {project.isActive ? 'Active' : 'Inactive'}
                  </div>
                </div>

                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-text-secondary">Symbol:</span>
                    <span className="text-text-primary font-medium">{project.symbol}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-text-secondary">Total Supply:</span>
                    <span className="text-text-primary">{project.totalSupply.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-text-secondary">Mint Price:</span>
                    <span className="text-text-primary">{project.mintPrice} ETH</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-text-secondary">Gasless:</span>
                    <span className={project.gaslessEnabled ? 'text-success' : 'text-text-secondary'}>
                      {project.gaslessEnabled ? 'Enabled' : 'Disabled'}
                    </span>
                  </div>
                </div>

                <div className="flex space-x-2 pt-2">
                  <Link to={`/mint/${project.id}`} className="flex-1">
                    <Button variant="outline" size="sm" className="w-full">
                      <ExternalLink className="w-4 h-4 mr-2" />
                      View Mint Page
                    </Button>
                  </Link>
                  <Link to={`/builder/${project.id}`}>
                    <Button variant="ghost" size="sm">
                      Edit
                    </Button>
                  </Link>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}