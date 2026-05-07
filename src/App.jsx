import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout/Layout';
import Dashboard from './pages/Dashboard';
import TravelMatch from './pages/TravelMatch';
import Itinerary from './pages/Itinerary';
import CulinaryHub from './pages/CulinaryHub';
import SafetyVault from './pages/SafetyVault';
import MedicalOnboarding from './pages/MedicalOnboarding';
import HiddenGems from './pages/HiddenGems';
import Budget from './pages/Budget';

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/match" element={<TravelMatch />} />
          <Route path="/itinerary" element={<Itinerary />} />
          <Route path="/culinary" element={<CulinaryHub />} />
          <Route path="/safety" element={<SafetyVault />} />
          <Route path="/onboarding" element={<MedicalOnboarding />} />
          <Route path="/gems" element={<HiddenGems />} />
          <Route path="/budget" element={<Budget />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
