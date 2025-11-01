import { useState, useEffect } from 'react';
import axios from 'axios';
import { Vote, CheckCircle, Users, Award } from 'lucide-react';
import { API_URL } from '../config';

function VoterPage() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [votes, setVotes] = useState({});
  const [message, setMessage] = useState({ type: '', text: '' });
  const [voterId] = useState(() => {
    let id = localStorage.getItem('voterId');
    if (!id) {
      id = `voter_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
      localStorage.setItem('voterId', id);
    }
    return id;
  });

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      const response = await axios.get(`${API_URL}/api/categories`);

      // Get voted categories from localStorage
      const votedCategories = JSON.parse(localStorage.getItem('votedCategories') || '[]');

      // Mark categories as voted if they're in localStorage
      const categoriesWithVotedStatus = response.data.map(cat => ({
        ...cat,
        voted: votedCategories.includes(cat._id)
      }));

      setCategories(categoriesWithVotedStatus);

      // Initialize votes object
      const initialVotes = {};
      response.data.forEach(cat => {
        initialVotes[cat._id] = [];
      });
      setVotes(initialVotes);
    } catch (error) {
      console.error('Error fetching categories:', error);
      setMessage({ type: 'error', text: 'Failed to load categories' });
    } finally {
      setLoading(false);
    }
  };

  const handleVoteChange = (categoryId, nominationId, selectionType) => {
    setVotes(prev => {
      if (selectionType === 'single') {
        return { ...prev, [categoryId]: [nominationId] };
      } else {
        const currentVotes = prev[categoryId] || [];
        if (currentVotes.includes(nominationId)) {
          return { ...prev, [categoryId]: currentVotes.filter(id => id !== nominationId) };
        } else {
          return { ...prev, [categoryId]: [...currentVotes, nominationId] };
        }
      }
    });
  };

  const handleSubmitVote = async (categoryId) => {
    const nominationIds = votes[categoryId];

    if (!nominationIds || nominationIds.length === 0) {
      setMessage({ type: 'error', text: 'Please select at least one option' });
      return;
    }

    try {
      await axios.post(`${API_URL}/api/vote`, {
        categoryId,
        nominationIds,
        voterIdentifier: voterId
      });

      setMessage({ type: 'success', text: 'Vote submitted successfully!' });

      // Save voted category to localStorage
      const votedCategories = JSON.parse(localStorage.getItem('votedCategories') || '[]');
      if (!votedCategories.includes(categoryId)) {
        votedCategories.push(categoryId);
        localStorage.setItem('votedCategories', JSON.stringify(votedCategories));
      }

      // Disable voting for this category
      setCategories(prev => prev.map(cat =>
        cat._id === categoryId ? { ...cat, voted: true } : cat
      ));

      setTimeout(() => setMessage({ type: '', text: '' }), 3000);
    } catch (error) {
      setMessage({
        type: 'error',
        text: error.response?.data?.error || 'Failed to submit vote'
      });
    }
  };

  const isVoted = (categoryId) => {
    const category = categories.find(cat => cat._id === categoryId);
    return category?.voted;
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
      {message.text && (
        <div className={`alert alert-${message.type}`}>
          {message.text}
        </div>
      )}

      {categories.length === 0 ? (
        <div className="card">
          <div style={{ textAlign: 'center', padding: '40px' }}>
            <Award size={64} style={{ color: 'var(--tm-gold)', marginBottom: '20px' }} />
            <h2 style={{ color: 'var(--tm-blue)', marginBottom: '10px' }}>No Active Polls</h2>
            <p style={{ color: 'var(--text-secondary)' }}>
              There are no voting categories available at the moment. Please check back later!
            </p>
          </div>
        </div>
      ) : (
        categories.map(category => (
          <div key={category._id} className="card">
            <div className="card-header">
              <h2 className="card-title">
                <Users size={28} />
                {category.name}
              </h2>
              <span className={`badge badge-${category.selectionType}`}>
                {category.selectionType === 'single' ? 'Single Choice' : 'Multiple Choice'}
              </span>
            </div>

            <div style={{ marginBottom: '20px' }}>
              {category.nominations.map(nomination => (
                <div
                  key={nomination._id}
                  className={`nomination-item ${votes[category._id]?.includes(nomination._id) ? 'selected' : ''}`}
                  onClick={() => !isVoted(category._id) && handleVoteChange(category._id, nomination._id, category.selectionType)}
                >
                  <input
                    type={category.selectionType === 'single' ? 'radio' : 'checkbox'}
                    name={`category-${category._id}`}
                    checked={votes[category._id]?.includes(nomination._id) || false}
                    onChange={() => {}}
                    disabled={isVoted(category._id)}
                  />
                  <label>{nomination.name}</label>
                </div>
              ))}
            </div>

            <button
              className="btn btn-primary"
              style={{ width: '100%' }}
              onClick={() => handleSubmitVote(category._id)}
              disabled={isVoted(category._id)}
            >
              {isVoted(category._id) ? (
                <>
                  <CheckCircle size={20} />
                  Vote Submitted
                </>
              ) : (
                <>
                  <Vote size={20} />
                  Submit Vote
                </>
              )}
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default VoterPage;
