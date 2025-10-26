import { create } from 'zustand';

export const useAppStore = create((set, get) => ({
  projects: [
    {
      id: '1',
      name: 'Base Token',
      symbol: 'BASE',
      totalSupply: 1000000,
      mintPrice: 0.001,
      maxMintPerUser: 100,
      gaslessEnabled: true,
      isActive: true,
      ownerAddress: '0x123...',
      createdDate: new Date().toISOString(),
    }
  ],
  
  currentProject: null,
  
  mintTransactions: [],
  
  analytics: {
    totalMints: 1250,
    totalRevenue: 2.5,
    conversionRate: 78.5,
    gasFeeSaved: 0.85,
  },

  setCurrentProject: (project) => set({ currentProject: project }),
  
  addProject: (project) => set((state) => ({
    projects: [...state.projects, { ...project, id: Date.now().toString() }]
  })),
  
  updateProject: (id, updates) => set((state) => ({
    projects: state.projects.map(p => p.id === id ? { ...p, ...updates } : p)
  })),
  
  addMintTransaction: (transaction) => set((state) => ({
    mintTransactions: [...state.mintTransactions, { 
      ...transaction, 
      id: Date.now().toString(),
      timestamp: new Date().toISOString()
    }]
  })),

  updateAnalytics: (updates) => set((state) => ({
    analytics: { ...state.analytics, ...updates }
  })),
}));