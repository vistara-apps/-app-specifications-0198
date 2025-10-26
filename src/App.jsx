import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AppShell } from './components/AppShell';
import { Dashboard } from './pages/Dashboard';
import { CreateProject } from './pages/CreateProject';
import { MintPage } from './pages/MintPage';
import { Analytics } from './pages/Analytics';
import { PageBuilder } from './pages/PageBuilder';

function App() {
  return (
    <Router>
      <AppShell>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/create" element={<CreateProject />} />
          <Route path="/mint/:projectId" element={<MintPage />} />
          <Route path="/analytics/:projectId" element={<Analytics />} />
          <Route path="/builder/:projectId" element={<PageBuilder />} />
        </Routes>
      </AppShell>
    </Router>
  );
}

export default App;