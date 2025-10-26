import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { useAppStore } from '../store/useAppStore';
import { 
  ArrowLeft, 
  Eye, 
  Save, 
  Settings, 
  Palette, 
  Type,
  Image as ImageIcon,
  Layout
} from 'lucide-react';

export function PageBuilder() {
  const { projectId } = useParams();
  const navigate = useNavigate();
  const { projects } = useAppStore();
  
  const project = projects.find(p => p.id === projectId);
  
  const [pageConfig, setPageConfig] = useState({
    title: project?.name || 'My Token',
    subtitle: 'Premium token with gasless minting',
    heroText: 'Experience seamless token minting on Base',
    primaryColor: '#10b981',
    backgroundColor: '#0f172a',
    textColor: '#f1f5f9',
  });

  const [activeTab, setActiveTab] = useState('content');

  if (!project) {
    return (
      <div className="p-4 sm:p-6 lg:p-8">
        <Card>
          <div className="text-center py-8">
            <h2 className="text-xl font-semibold text-text-primary mb-2">
              Project Not Found
            </h2>
            <p className="text-text-secondary">
              The requested project could not be found.
            </p>
          </div>
        </Card>
      </div>
    );
  }

  const tabs = [
    { id: 'content', name: 'Content', icon: Type },
    { id: 'design', name: 'Design', icon: Palette },
    { id: 'layout', name: 'Layout', icon: Layout },
    { id: 'settings', name: 'Settings', icon: Settings },
  ];

  const handleSave = () => {
    // In a real app, this would save to backend
    alert('Page configuration saved!');
  };

  const handlePreview = () => {
    navigate(`/mint/${projectId}`);
  };

  return (
    <div className="min-h-screen bg-bg">
      {/* Header */}
      <div className="bg-surface border-b border-gray-800">
        <div className="px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Button
                variant="ghost"
                onClick={() => navigate('/')}
                className="p-2"
              >
                <ArrowLeft className="w-5 h-5" />
              </Button>
              <div>
                <h1 className="text-xl font-bold text-text-primary">
                  Page Builder - {project.name}
                </h1>
                <p className="text-text-secondary text-sm">
                  Customize your mint page appearance and content
                </p>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <Button variant="outline" onClick={handlePreview}>
                <Eye className="w-4 h-4 mr-2" />
                Preview
              </Button>
              <Button onClick={handleSave}>
                <Save className="w-4 h-4 mr-2" />
                Save Changes
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="flex h-[calc(100vh-73px)]">
        {/* Sidebar */}
        <div className="w-80 bg-surface border-r border-gray-800 overflow-y-auto">
          {/* Tab Navigation */}
          <div className="border-b border-gray-800">
            <nav className="flex space-x-1 p-1">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex-1 flex items-center justify-center px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                    activeTab === tab.id
                      ? 'bg-primary text-white'
                      : 'text-text-secondary hover:text-text-primary hover:bg-gray-800'
                  }`}
                >
                  <tab.icon className="w-4 h-4 mr-2" />
                  {tab.name}
                </button>
              ))}
            </nav>
          </div>

          {/* Tab Content */}
          <div className="p-6 space-y-6">
            {activeTab === 'content' && (
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-text-primary">Content Settings</h3>
                
                <Input
                  label="Page Title"
                  value={pageConfig.title}
                  onChange={(e) => setPageConfig(prev => ({ ...prev, title: e.target.value }))}
                />
                
                <Input
                  label="Subtitle"
                  value={pageConfig.subtitle}
                  onChange={(e) => setPageConfig(prev => ({ ...prev, subtitle: e.target.value }))}
                />
                
                <div>
                  <label className="block text-sm font-medium text-text-primary mb-2">
                    Hero Text
                  </label>
                  <textarea
                    value={pageConfig.heroText}
                    onChange={(e) => setPageConfig(prev => ({ ...prev, heroText: e.target.value }))}
                    className="w-full rounded-lg border px-3 py-2 text-text-primary placeholder-text-secondary bg-bg border-gray-600 focus:border-primary focus:ring-1 focus:ring-primary transition-colors duration-150"
                    rows="3"
                  />
                </div>
              </div>
            )}

            {activeTab === 'design' && (
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-text-primary">Design Settings</h3>
                
                <div>
                  <label className="block text-sm font-medium text-text-primary mb-2">
                    Primary Color
                  </label>
                  <div className="flex items-center space-x-3">
                    <input
                      type="color"
                      value={pageConfig.primaryColor}
                      onChange={(e) => setPageConfig(prev => ({ ...prev, primaryColor: e.target.value }))}
                      className="w-12 h-10 rounded border border-gray-600"
                    />
                    <Input
                      value={pageConfig.primaryColor}
                      onChange={(e) => setPageConfig(prev => ({ ...prev, primaryColor: e.target.value }))}
                      className="flex-1"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-text-primary mb-2">
                    Background Color
                  </label>
                  <div className="flex items-center space-x-3">
                    <input
                      type="color"
                      value={pageConfig.backgroundColor}
                      onChange={(e) => setPageConfig(prev => ({ ...prev, backgroundColor: e.target.value }))}
                      className="w-12 h-10 rounded border border-gray-600"
                    />
                    <Input
                      value={pageConfig.backgroundColor}
                      onChange={(e) => setPageConfig(prev => ({ ...prev, backgroundColor: e.target.value }))}
                      className="flex-1"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-text-primary mb-2">
                    Text Color
                  </label>
                  <div className="flex items-center space-x-3">
                    <input
                      type="color"
                      value={pageConfig.textColor}
                      onChange={(e) => setPageConfig(prev => ({ ...prev, textColor: e.target.value }))}
                      className="w-12 h-10 rounded border border-gray-600"
                    />
                    <Input
                      value={pageConfig.textColor}
                      onChange={(e) => setPageConfig(prev => ({ ...prev, textColor: e.target.value }))}
                      className="flex-1"
                    />
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'layout' && (
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-text-primary">Layout Options</h3>
                
                <div className="space-y-3">
                  <div className="p-4 border border-gray-600 rounded-lg hover:border-primary cursor-pointer transition-colors">
                    <div className="text-text-primary font-medium mb-1">Centered Layout</div>
                    <div className="text-text-secondary text-sm">Content centered with side margins</div>
                  </div>
                  
                  <div className="p-4 border border-primary bg-primary/10 rounded-lg">
                    <div className="text-text-primary font-medium mb-1">Full Width Layout</div>
                    <div className="text-text-secondary text-sm">Content spans full viewport width</div>
                  </div>
                  
                  <div className="p-4 border border-gray-600 rounded-lg hover:border-primary cursor-pointer transition-colors">
                    <div className="text-text-primary font-medium mb-1">Split Layout</div>
                    <div className="text-text-secondary text-sm">Content split into columns</div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'settings' && (
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-text-primary">Page Settings</h3>
                
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-medium text-text-primary">Analytics Tracking</div>
                      <div className="text-sm text-text-secondary">Track user interactions</div>
                    </div>
                    <button className="relative inline-flex h-6 w-11 items-center rounded-full bg-primary">
                      <span className="inline-block h-4 w-4 transform rounded-full bg-white translate-x-6 transition-transform" />
                    </button>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-medium text-text-primary">Custom Domain</div>
                      <div className="text-sm text-text-secondary">Use your own domain</div>
                    </div>
                    <button className="relative inline-flex h-6 w-11 items-center rounded-full bg-gray-600">
                      <span className="inline-block h-4 w-4 transform rounded-full bg-white translate-x-1 transition-transform" />
                    </button>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-medium text-text-primary">SEO Optimization</div>
                      <div className="text-sm text-text-secondary">Meta tags and descriptions</div>
                    </div>
                    <button className="relative inline-flex h-6 w-11 items-center rounded-full bg-primary">
                      <span className="inline-block h-4 w-4 transform rounded-full bg-white translate-x-6 transition-transform" />
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Preview Area */}
        <div className="flex-1 bg-gray-100 overflow-y-auto">
          <div className="h-full flex items-center justify-center">
            <div 
              className="w-full max-w-4xl mx-auto min-h-screen shadow-2xl"
              style={{ 
                backgroundColor: pageConfig.backgroundColor,
                color: pageConfig.textColor 
              }}
            >
              {/* Preview of the mint page */}
              <div className="relative overflow-hidden">
                <div 
                  className="absolute top-0 left-0 w-32 h-32 rounded-full -translate-x-16 -translate-y-16"
                  style={{ backgroundColor: pageConfig.primaryColor }}
                />
                <div className="max-w-4xl mx-auto px-8 py-16">
                  <div className="text-center space-y-4">
                    <h1 className="text-5xl font-bold">MINT</h1>
                    <p className="text-lg opacity-80 max-w-2xl mx-auto">
                      {pageConfig.heroText}
                    </p>
                  </div>
                </div>
              </div>

              <div className="max-w-6xl mx-auto px-8 pb-12">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  <div className="lg:col-span-1">
                    <div className="p-6 rounded-lg" style={{ backgroundColor: `${pageConfig.primaryColor}20` }}>
                      <h3 className="text-xl font-bold mb-2">{pageConfig.title}</h3>
                      <p className="opacity-80 text-sm mb-4">{pageConfig.subtitle}</p>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span>Price per token</span>
                          <span>{project.mintPrice} ETH</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Max per wallet</span>
                          <span>{project.maxMintPerUser}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="lg:col-span-2">
                    <div className="p-6 rounded-lg border border-gray-600">
                      <h2 className="text-2xl font-bold mb-6">Mint {project.symbol} Tokens</h2>
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium mb-2">Amount to mint</label>
                          <div className="p-3 rounded-lg border border-gray-600 bg-gray-800">1</div>
                        </div>
                        <button 
                          className="w-full py-4 rounded-lg font-semibold text-white"
                          style={{ backgroundColor: pageConfig.primaryColor }}
                        >
                          Mint Tokens
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}