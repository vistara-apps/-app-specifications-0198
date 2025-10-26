import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { useAppStore } from '../store/useAppStore';
import { ArrowLeft, Zap, Shield, TrendingUp } from 'lucide-react';

export function CreateProject() {
  const navigate = useNavigate();
  const { addProject } = useAppStore();
  
  const [formData, setFormData] = useState({
    name: '',
    symbol: '',
    totalSupply: 1000000,
    mintPrice: 0.001,
    maxMintPerUser: 100,
    gaslessEnabled: true,
  });

  const [errors, setErrors] = useState({});

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: null }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.name.trim()) newErrors.name = 'Project name is required';
    if (!formData.symbol.trim()) newErrors.symbol = 'Token symbol is required';
    if (formData.totalSupply <= 0) newErrors.totalSupply = 'Total supply must be greater than 0';
    if (formData.mintPrice <= 0) newErrors.mintPrice = 'Mint price must be greater than 0';
    if (formData.maxMintPerUser <= 0) newErrors.maxMintPerUser = 'Max mint per user must be greater than 0';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    const newProject = {
      ...formData,
      isActive: true,
      ownerAddress: '0x123...', // This would come from connected wallet
      createdDate: new Date().toISOString(),
    };

    addProject(newProject);
    navigate('/');
  };

  return (
    <div className="max-w-4xl mx-auto p-4 sm:p-6 lg:p-8 space-y-8">
      {/* Header */}
      <div className="flex items-center space-x-4">
        <Button
          variant="ghost"
          onClick={() => navigate('/')}
          className="p-2"
        >
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <div>
          <h1 className="text-3xl font-bold text-text-primary">Create New Project</h1>
          <p className="text-text-secondary mt-1">
            Configure your token and launch a gasless minting experience
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Form */}
        <div className="lg:col-span-2">
          <Card>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-4">
                <h2 className="text-xl font-semibold text-text-primary">
                  Token Configuration
                </h2>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Input
                    label="Project Name"
                    value={formData.name}
                    onChange={(e) => handleInputChange('name', e.target.value)}
                    placeholder="e.g., Base Token"
                    error={errors.name}
                  />
                  
                  <Input
                    label="Token Symbol"
                    value={formData.symbol}
                    onChange={(e) => handleInputChange('symbol', e.target.value.toUpperCase())}
                    placeholder="e.g., BASE"
                    error={errors.symbol}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Input
                    label="Total Supply"
                    type="number"
                    value={formData.totalSupply}
                    onChange={(e) => handleInputChange('totalSupply', parseInt(e.target.value) || 0)}
                    error={errors.totalSupply}
                  />
                  
                  <Input
                    label="Mint Price (ETH)"
                    type="number"
                    step="0.001"
                    value={formData.mintPrice}
                    onChange={(e) => handleInputChange('mintPrice', parseFloat(e.target.value) || 0)}
                    error={errors.mintPrice}
                  />
                </div>

                <Input
                  label="Max Mint Per User"
                  type="number"
                  value={formData.maxMintPerUser}
                  onChange={(e) => handleInputChange('maxMintPerUser', parseInt(e.target.value) || 0)}
                  error={errors.maxMintPerUser}
                />
              </div>

              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-text-primary">
                  Advanced Settings
                </h3>
                
                <div className="flex items-center justify-between p-4 bg-surface/50 rounded-lg">
                  <div>
                    <div className="font-medium text-text-primary">Gasless Minting</div>
                    <div className="text-sm text-text-secondary">
                      Users won't pay gas fees during minting
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleInputChange('gaslessEnabled', !formData.gaslessEnabled)}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                      formData.gaslessEnabled ? 'bg-primary' : 'bg-gray-600'
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                        formData.gaslessEnabled ? 'translate-x-6' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>
              </div>

              <div className="flex space-x-4 pt-6">
                <Button
                  type="button"
                  variant="secondary"
                  onClick={() => navigate('/')}
                  className="flex-1"
                >
                  Cancel
                </Button>
                <Button type="submit" className="flex-1">
                  Create Project
                </Button>
              </div>
            </form>
          </Card>
        </div>

        {/* Preview & Features */}
        <div className="space-y-6">
          <Card>
            <h3 className="text-lg font-semibold text-text-primary mb-4">
              Project Preview
            </h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-text-secondary">Name:</span>
                <span className="text-text-primary">{formData.name || 'Untitled'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-secondary">Symbol:</span>
                <span className="text-text-primary">{formData.symbol || 'N/A'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-secondary">Supply:</span>
                <span className="text-text-primary">{formData.totalSupply.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-secondary">Price:</span>
                <span className="text-text-primary">{formData.mintPrice} ETH</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-secondary">Max/User:</span>
                <span className="text-text-primary">{formData.maxMintPerUser}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-secondary">Gasless:</span>
                <span className={formData.gaslessEnabled ? 'text-success' : 'text-text-secondary'}>
                  {formData.gaslessEnabled ? 'Enabled' : 'Disabled'}
                </span>
              </div>
            </div>
          </Card>

          <Card>
            <h3 className="text-lg font-semibold text-text-primary mb-4">
              Platform Features
            </h3>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <Zap className="w-5 h-5 text-success mt-0.5" />
                <div>
                  <div className="font-medium text-text-primary">Gasless Transactions</div>
                  <div className="text-sm text-text-secondary">Zero gas fees for users</div>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Shield className="w-5 h-5 text-primary mt-0.5" />
                <div>
                  <div className="font-medium text-text-primary">Secure by Default</div>
                  <div className="text-sm text-text-secondary">Audited smart contracts</div>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <TrendingUp className="w-5 h-5 text-accent mt-0.5" />
                <div>
                  <div className="font-medium text-text-primary">Analytics Dashboard</div>
                  <div className="text-sm text-text-secondary">Track performance metrics</div>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}