import React from 'react';
import { Routes, Route } from 'react-router-dom';
import './index.css';
import HomePage from './pages/HomePage';
import AutomotivePage from './pages/AutomotivePage';
import ToolsAndHardwarePage from './pages/ToolsAndHardwarePage';
import AerospacePage from './pages/AerospacePage';
import LifeAtJKMainiPage from './pages/LifeAtJKMainiPage';

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/automotive" element={<AutomotivePage />} />
      <Route path="/tools-and-hardware" element={<ToolsAndHardwarePage />} />
      <Route path="/aerospace" element={<AerospacePage />} />
      <Route path="/life-at-jk-maini" element={<LifeAtJKMainiPage />} />
    </Routes>
  );
}

export default App;
