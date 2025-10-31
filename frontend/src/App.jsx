import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { Trophy } from 'lucide-react';
import VoterPage from './pages/VoterPage';
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';

function App() {
  return (
    <Router>
      <div className="app">
        <header className="header">
          <div className="header-content">
            <h1>
              <div className="logo-icon">
                <Trophy size={28} />
              </div>
              Toastmaster Voting
            </h1>
            <nav style={{ display: 'flex', gap: '12px' }}>
              <Link to="/" className="btn btn-secondary">
                Vote Now
              </Link>
              <Link to="/admin" className="btn btn-gold">
                Admin Panel
              </Link>
            </nav>
          </div>
        </header>

        <Routes>
          <Route path="/" element={<VoterPage />} />
          <Route path="/admin" element={<AdminLogin />} />
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
