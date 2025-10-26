import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { useAppStore } from '../store/useAppStore';
import { usePaymentContext } from '../hooks/usePaymentContext';
import { useAccount } from 'wagmi';
import { 
  Zap, 
  CreditCard, 
  Wallet, 
  Check, 
  AlertCircle,
  Shield,
  TrendingUp
} from 'lucide-react';

export function MintPage() {
  const { projectId } = useParams();
  const { projects, addMintTransaction } = useAppStore();
  const { createSession } = usePaymentContext();
  const { address, isConnected } = useAccount();
  
  const [mintAmount, setMintAmount] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [paid, setPaid] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('crypto');
  const [mintSuccess, setMintSuccess] = useState(false);

  const project = projects.find(p => p.id === projectId);

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Card>
          <div className="text-center">
            <AlertCircle className="w-12 h-12 text-error mx-auto mb-4" />
            <h2 className="text-xl font-semibold text-text-primary mb-2">Project Not Found</h2>
            <p className="text-text-secondary">The requested project could not be found.</p>
          </div>
        </Card>
      </div>
    );
  }

  const totalCost = mintAmount * project.mintPrice;

  const handleMint = async () => {
    if (!isConnected) {
      alert('Please connect your wallet first');
      return;
    }

    setIsLoading(true);
    try {
      if (paymentMethod === 'fiat') {
        // x402 fiat payment flow
        await createSession(`$${(totalCost * 2500).toFixed(2)}`); // Assuming 1 ETH = $2500
        setPaid(true);
      }
      
      // Simulate mint transaction
      const transaction = {
        walletAddress: address,
        tokenConfigId: project.id,
        amountMinted: mintAmount,
        paymentAmount: totalCost,
        paymentCurrency: paymentMethod === 'fiat' ? 'USD' : 'ETH',
        txHash: `0x${Math.random().toString(16).substr(2, 64)}`,
        isGasless: project.gaslessEnabled,
        status: 'success',
      };
      
      addMintTransaction(transaction);
      setMintSuccess(true);
      
    } catch (error) {
      console.error('Mint failed:', error);
      alert('Mint failed: ' + error.message);
    } finally {
      setIsLoading(false);
    }
  };

  if (mintSuccess) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-bg via-bg to-surface flex items-center justify-center p-4">
        <Card className="max-w-md w-full text-center animate-slide-up">
          <div className="p-6">
            <div className="w-16 h-16 rounded-full bg-success/20 flex items-center justify-center mx-auto mb-4">
              <Check className="w-8 h-8 text-success" />
            </div>
            <h2 className="text-2xl font-bold text-text-primary mb-2">Mint Successful!</h2>
            <p className="text-text-secondary mb-4">
              You have successfully minted {mintAmount} {project.symbol} tokens.
            </p>
            <div className="bg-surface/50 rounded-lg p-4 space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-text-secondary">Amount:</span>
                <span className="text-text-primary">{mintAmount} {project.symbol}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-secondary">Total Cost:</span>
                <span className="text-text-primary">{totalCost} ETH</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-secondary">Gas Fees:</span>
                <span className="text-success">Free (Gasless)</span>
              </div>
            </div>
            <Button 
              onClick={() => setMintSuccess(false)} 
              className="w-full mt-6"
            >
              Mint More Tokens
            </Button>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-bg via-bg to-surface">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute top-0 left-0 w-32 h-32 gradient-bg rounded-full -translate-x-16 -translate-y-16"></div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <div className="text-center space-y-4">
            <h1 className="text-4xl sm:text-5xl font-bold text-text-primary">
              MINT
            </h1>
            <p className="text-lg text-text-secondary max-w-2xl mx-auto">
              You can now buy a token on Base via the seamless token
              mint and experience quick trading using safe x402.
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Token Info Card */}
          <div className="lg:col-span-1">
            <Card className="sticky top-8">
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-bold text-text-primary mb-2">
                    {project.name} ({project.symbol})
                  </h3>
                  <p className="text-text-secondary text-sm">
                    Premium token on Base with gasless minting and instant trading.
                  </p>
                </div>

                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-text-secondary">Price per token</span>
                    <span className="text-text-primary font-semibold">
                      {project.mintPrice} ETH
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-text-secondary">Max per wallet</span>
                    <span className="text-text-primary">{project.maxMintPerUser}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-text-secondary">Total supply</span>
                    <span className="text-text-primary">{project.totalSupply.toLocaleString()}</span>
                  </div>
                </div>

                <div className="flex items-center space-x-2 p-3 bg-success/10 rounded-lg">
                  <Shield className="w-5 h-5 text-success" />
                  <span className="text-success text-sm font-medium">
                    Gasless minting enabled
                  </span>
                </div>
              </div>
            </Card>
          </div>

          {/* Mint Widget */}
          <div className="lg:col-span-2">
            <Card className="animate-slide-up">
              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-text-primary">
                  Mint {project.symbol} Tokens
                </h2>

                {/* Amount Input */}
                <div className="space-y-4">
                  <Input
                    label="Amount to mint"
                    type="number"
                    value={mintAmount}
                    onChange={(e) => setMintAmount(Math.max(1, parseInt(e.target.value) || 1))}
                    min="1"
                    max={project.maxMintPerUser}
                    className="text-lg"
                  />
                  
                  <div className="flex items-center justify-between p-4 bg-surface/50 rounded-lg">
                    <span className="text-text-secondary">Total Cost:</span>
                    <span className="text-xl font-bold text-text-primary">
                      {totalCost.toFixed(4)} ETH
                    </span>
                  </div>
                </div>

                {/* Payment Method Selection */}
                <div className="space-y-3">
                  <label className="text-sm font-medium text-text-primary">
                    Payment Method
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <button
                      onClick={() => setPaymentMethod('crypto')}
                      className={`p-4 rounded-lg border-2 transition-all ${
                        paymentMethod === 'crypto'
                          ? 'border-primary bg-primary/10'
                          : 'border-gray-600 hover:border-gray-500'
                      }`}
                    >
                      <div className="flex items-center space-x-3">
                        <Wallet className="w-6 h-6 text-primary" />
                        <div className="text-left">
                          <div className="font-medium text-text-primary">Crypto</div>
                          <div className="text-sm text-text-secondary">Pay with ETH</div>
                        </div>
                      </div>
                    </button>
                    
                    <button
                      onClick={() => setPaymentMethod('fiat')}
                      className={`p-4 rounded-lg border-2 transition-all ${
                        paymentMethod === 'fiat'
                          ? 'border-primary bg-primary/10'
                          : 'border-gray-600 hover:border-gray-500'
                      }`}
                    >
                      <div className="flex items-center space-x-3">
                        <CreditCard className="w-6 h-6 text-primary" />
                        <div className="text-left">
                          <div className="font-medium text-text-primary">Card</div>
                          <div className="text-sm text-text-secondary">Pay with x402</div>
                        </div>
                      </div>
                    </button>
                  </div>
                </div>

                {/* Mint Button */}
                <Button
                  onClick={handleMint}
                  disabled={isLoading || !isConnected}
                  className="w-full py-4 text-lg"
                >
                  {isLoading ? (
                    'Processing...'
                  ) : (
                    <>
                      <Zap className="w-5 h-5 mr-2" />
                      {paymentMethod === 'fiat' ? 'Pay with Card' : 'Mint Tokens'}
                    </>
                  )}
                </Button>

                {!isConnected && (
                  <p className="text-center text-text-secondary text-sm">
                    Please connect your wallet to mint tokens
                  </p>
                )}

                {/* Features */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
                  <div className="text-center p-3">
                    <Zap className="w-8 h-8 text-success mx-auto mb-2" />
                    <div className="text-sm font-medium text-text-primary">Gasless</div>
                    <div className="text-xs text-text-secondary">No gas fees</div>
                  </div>
                  <div className="text-center p-3">
                    <Shield className="w-8 h-8 text-primary mx-auto mb-2" />
                    <div className="text-sm font-medium text-text-primary">Secure</div>
                    <div className="text-xs text-text-secondary">Audited contracts</div>
                  </div>
                  <div className="text-center p-3">
                    <TrendingUp className="w-8 h-8 text-accent mx-auto mb-2" />
                    <div className="text-sm font-medium text-text-primary">Instant</div>
                    <div className="text-xs text-text-secondary">Fast transactions</div>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}