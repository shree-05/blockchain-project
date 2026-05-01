import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Web3Provider } from './context/Web3Context';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Athletes from './pages/Athletes';
import AthleteDetail from './pages/AthleteDetail';
import CreateToken from './pages/CreateToken';

// Placeholder pages (we'll create these next)
const DashboardPage = () => <div className="p-8"><h1 className="text-2xl font-bold">Dashboard Page - Coming Soon</h1></div>;

function App() {
  return (
    <Web3Provider>
      <Router>
        <div className="min-h-screen bg-gray-50">
          <Navbar />
          <main>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/athletes" element={<Athletes />} />
              <Route path="/athlete/:id" element={<AthleteDetail />} />
              <Route path="/create-token" element={<CreateToken />} />
              <Route path="/dashboard" element={<DashboardPage />} />
            </Routes>
          </main>
        </div>
      </Router>
    </Web3Provider>
  );
}

export default App;
