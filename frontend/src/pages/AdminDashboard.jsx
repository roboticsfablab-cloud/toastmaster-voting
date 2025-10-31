import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import {
  PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, Legend, ResponsiveContainer
} from 'recharts';
import {
  LogOut, Plus, Trash2, BarChart3, PieChart as PieChartIcon,
  Users, Award, RefreshCw, Save, X
} from 'lucide-react';
import { API_URL } from '../config';

const COLORS = ['#E04E39', '#004165', '#F7A51C', '#0080C5', '#10B981', '#8B5CF6', '#EC4899', '#F59E0B'];

function AdminDashboard() {
  const [results, setResults] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState({ type: '', text: '' });
  const [showAddCategory, setShowAddCategory] = useState(false);
  const [newCategory, setNewCategory] = useState({
    name: '',
    selectionType: 'single',
    nominations: ['']
  });
  const [chartType, setChartType] = useState('pie');
  const navigate = useNavigate();

  useEffect(() => {
    const isAuthenticated = localStorage.getItem('adminAuthenticated');
    if (!isAuthenticated) {
      navigate('/admin');
      return;
    }
    fetchData();
  }, [navigate]);

  const fetchData = async () => {
    try {
      const [resultsRes, categoriesRes] = await Promise.all([
        axios.get(`${API_URL}/api/results`),
        axios.get(`${API_URL}/api/categories`)
      ]);
      setResults(resultsRes.data);
      setCategories(categoriesRes.data);
    } catch (error) {
      console.error('Error fetching data:', error);
      setMessage({ type: 'error', text: 'Failed to load data' });
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('adminAuthenticated');
    navigate('/admin');
  };

  const handleAddNomination = () => {
    setNewCategory(prev => ({
      ...prev,
      nominations: [...prev.nominations, '']
    }));
  };

  const handleRemoveNomination = (index) => {
    setNewCategory(prev => ({
      ...prev,
      nominations: prev.nominations.filter((_, i) => i !== index)
    }));
  };

  const handleNominationChange = (index, value) => {
    setNewCategory(prev => ({
      ...prev,
      nominations: prev.nominations.map((nom, i) => i === index ? value : nom)
    }));
  };

  const handleCreateCategory = async (e) => {
    e.preventDefault();

    const validNominations = newCategory.nominations.filter(nom => nom.trim() !== '');

    if (validNominations.length < 2) {
      setMessage({ type: 'error', text: 'Please add at least 2 nominations' });
      return;
    }

    try {
      await axios.post(`${API_URL}/api/categories`, {
        name: newCategory.name,
        selectionType: newCategory.selectionType,
        nominations: validNominations
      });

      setMessage({ type: 'success', text: 'Category created successfully!' });
      setShowAddCategory(false);
      setNewCategory({ name: '', selectionType: 'single', nominations: [''] });
      fetchData();

      setTimeout(() => setMessage({ type: '', text: '' }), 3000);
    } catch (error) {
      setMessage({ type: 'error', text: 'Failed to create category' });
    }
  };

  const handleDeleteCategory = async (categoryId) => {
    if (!confirm('Are you sure you want to delete this category? All associated votes will be lost.')) {
      return;
    }

    try {
      await axios.delete(`${API_URL}/api/categories/${categoryId}`);
      setMessage({ type: 'success', text: 'Category deleted successfully!' });
      fetchData();
      setTimeout(() => setMessage({ type: '', text: '' }), 3000);
    } catch (error) {
      setMessage({ type: 'error', text: 'Failed to delete category' });
    }
  };

  const handleResetVotes = async () => {
    if (!confirm('Are you sure you want to reset all votes? This action cannot be undone.')) {
      return;
    }

    try {
      await axios.post(`${API_URL}/api/admin/reset-votes`);
      setMessage({ type: 'success', text: 'All votes have been reset!' });
      fetchData();
      setTimeout(() => setMessage({ type: '', text: '' }), 3000);
    } catch (error) {
      setMessage({ type: 'error', text: 'Failed to reset votes' });
    }
  };

  const getTotalVotes = () => {
    return results.reduce((sum, cat) => sum + cat.totalVotes, 0);
  };

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
      </div>
    );
  }

  return (
    <div className="container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
        <h2 style={{ color: 'var(--tm-blue)', fontSize: '2rem', display: 'flex', alignItems: 'center', gap: '12px' }}>
          <BarChart3 size={32} />
          Admin Dashboard
        </h2>
        <button className="btn btn-secondary" onClick={handleLogout}>
          <LogOut size={20} />
          Logout
        </button>
      </div>

      {message.text && (
        <div className={`alert alert-${message.type}`}>
          {message.text}
        </div>
      )}

      {/* Statistics */}
      <div className="grid">
        <div className="stat-card">
          <div className="stat-icon">
            <Award />
          </div>
          <div className="stat-content">
            <h3>{categories.length}</h3>
            <p>Total Categories</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">
            <Users />
          </div>
          <div className="stat-content">
            <h3>{getTotalVotes()}</h3>
            <p>Total Votes</p>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div style={{ display: 'flex', gap: '12px', marginBottom: '30px' }}>
        <button
          className="btn btn-primary"
          onClick={() => setShowAddCategory(!showAddCategory)}
        >
          <Plus size={20} />
          {showAddCategory ? 'Cancel' : 'Add New Category'}
        </button>
        <button className="btn btn-gold" onClick={fetchData}>
          <RefreshCw size={20} />
          Refresh Data
        </button>
        <button
          className="btn btn-secondary"
          onClick={handleResetVotes}
          style={{ marginLeft: 'auto' }}
        >
          <Trash2 size={20} />
          Reset All Votes
        </button>
      </div>

      {/* Add Category Form */}
      {showAddCategory && (
        <div className="card">
          <div className="card-header">
            <h3 className="card-title">
              <Plus size={24} />
              Create New Category
            </h3>
          </div>

          <form onSubmit={handleCreateCategory}>
            <div className="input-group">
              <label htmlFor="categoryName">Category Name</label>
              <input
                type="text"
                id="categoryName"
                value={newCategory.name}
                onChange={(e) => setNewCategory({ ...newCategory, name: e.target.value })}
                placeholder="e.g., Best Speaker"
                required
              />
            </div>

            <div className="input-group">
              <label htmlFor="selectionType">Selection Type</label>
              <select
                id="selectionType"
                value={newCategory.selectionType}
                onChange={(e) => setNewCategory({ ...newCategory, selectionType: e.target.value })}
              >
                <option value="single">Single Choice (Radio Button)</option>
                <option value="multiple">Multiple Choice (Checkbox)</option>
              </select>
            </div>

            <div className="input-group">
              <label>Nominations</label>
              {newCategory.nominations.map((nomination, index) => (
                <div key={index} style={{ display: 'flex', gap: '8px', marginBottom: '8px' }}>
                  <input
                    type="text"
                    value={nomination}
                    onChange={(e) => handleNominationChange(index, e.target.value)}
                    placeholder={`Nomination ${index + 1}`}
                    style={{ flex: 1 }}
                  />
                  {newCategory.nominations.length > 1 && (
                    <button
                      type="button"
                      className="btn btn-secondary"
                      onClick={() => handleRemoveNomination(index)}
                    >
                      <X size={20} />
                    </button>
                  )}
                </div>
              ))}
              <button
                type="button"
                className="btn btn-secondary"
                onClick={handleAddNomination}
                style={{ marginTop: '8px' }}
              >
                <Plus size={20} />
                Add Nomination
              </button>
            </div>

            <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
              <Save size={20} />
              Create Category
            </button>
          </form>
        </div>
      )}

      {/* Results Visualization */}
      {results.length > 0 && (
        <>
          <div style={{ display: 'flex', gap: '12px', marginBottom: '20px' }}>
            <button
              className={`btn ${chartType === 'pie' ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => setChartType('pie')}
            >
              <PieChartIcon size={20} />
              Pie Chart
            </button>
            <button
              className={`btn ${chartType === 'bar' ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => setChartType('bar')}
            >
              <BarChart3 size={20} />
              Bar Chart
            </button>
          </div>

          {results.map((category, catIndex) => (
            <div key={category.categoryId} className="card">
              <div className="card-header">
                <div>
                  <h3 className="card-title">{category.categoryName}</h3>
                  <p style={{ color: 'var(--text-secondary)', marginTop: '4px' }}>
                    Total Votes: {category.totalVotes}
                  </p>
                </div>
                <button
                  className="btn btn-secondary"
                  onClick={() => handleDeleteCategory(category.categoryId)}
                >
                  <Trash2 size={20} />
                  Delete
                </button>
              </div>

              {category.totalVotes > 0 ? (
                <>
                  <ResponsiveContainer width="100%" height={300}>
                    {chartType === 'pie' ? (
                      <PieChart>
                        <Pie
                          data={category.nominations}
                          dataKey="votes"
                          nameKey="name"
                          cx="50%"
                          cy="50%"
                          outerRadius={100}
                          label={(entry) => `${entry.name}: ${entry.percentage}%`}
                        >
                          {category.nominations.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                          ))}
                        </Pie>
                        <Tooltip />
                      </PieChart>
                    ) : (
                      <BarChart data={category.nominations}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="name" />
                        <YAxis />
                        <Tooltip />
                        <Legend />
                        <Bar dataKey="votes" fill={COLORS[catIndex % COLORS.length]} />
                      </BarChart>
                    )}
                  </ResponsiveContainer>

                  <div style={{ marginTop: '20px' }}>
                    {category.nominations
                      .sort((a, b) => b.votes - a.votes)
                      .map((nomination, index) => (
                        <div
                          key={nomination.id}
                          style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            padding: '12px',
                            background: index === 0 ? 'linear-gradient(135deg, #FEF3C7 0%, #FDE68A 100%)' : 'var(--background)',
                            borderRadius: '8px',
                            marginBottom: '8px',
                            border: index === 0 ? '2px solid var(--tm-gold)' : 'none'
                          }}
                        >
                          <span style={{ fontWeight: index === 0 ? 'bold' : 'normal', display: 'flex', alignItems: 'center', gap: '8px' }}>
                            {index === 0 && <Award size={20} style={{ color: 'var(--tm-gold)' }} />}
                            {nomination.name}
                          </span>
                          <span style={{ fontWeight: 'bold', color: 'var(--tm-blue)' }}>
                            {nomination.votes} votes ({nomination.percentage}%)
                          </span>
                        </div>
                      ))}
                  </div>
                </>
              ) : (
                <p style={{ textAlign: 'center', color: 'var(--text-secondary)', padding: '40px' }}>
                  No votes yet for this category
                </p>
              )}
            </div>
          ))}
        </>
      )}

      {results.length === 0 && !showAddCategory && (
        <div className="card">
          <div style={{ textAlign: 'center', padding: '40px' }}>
            <Award size={64} style={{ color: 'var(--tm-gold)', marginBottom: '20px' }} />
            <h2 style={{ color: 'var(--tm-blue)', marginBottom: '10px' }}>No Categories Yet</h2>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '20px' }}>
              Get started by creating your first voting category!
            </p>
            <button className="btn btn-primary" onClick={() => setShowAddCategory(true)}>
              <Plus size={20} />
              Create First Category
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminDashboard;
