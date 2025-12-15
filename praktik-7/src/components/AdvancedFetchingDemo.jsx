import React, { useState, useEffect } from 'react';
import axios from 'axios';

const AdvancedFetchingDemo = () => {
  const [users, setUsers] = useState([]);
  const [posts, setPosts] = useState([]);
  const [selectedUserId, setSelectedUserId] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch semua users menggunakan Axios
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setLoading(true);
        setError(null);
        console.log('Fetching users...');

        const response = await axios.get('https://jsonplaceholder.typicode.com/users');
        console.log('Users berhasil diambil!', response.data);
        setUsers(response.data);
      } catch (err) {
        console.error('Error fetching users:', err);
        setError(`Gagal mengambil data users: ${err.message}`);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  // Fetch posts berdasarkan user ID (dependent fetching)
  useEffect(() => {
    if (!selectedUserId) return;

    const fetchUserPosts = async () => {
      try {
        setLoading(true);
        setError(null);
        console.log(`Fetching posts untuk user ${selectedUserId}...`);

        const response = await axios.get(
          `https://jsonplaceholder.typicode.com/posts?userId=${selectedUserId}`
        );
        console.log('Posts berhasil diambil!', response.data);
        setPosts(response.data);
      } catch (err) {
        console.error('Error fetching posts:', err);
        setError(`Gagal mengambil posts: ${err.message}`);
      } finally {
        setLoading(false);
      }
    };

    fetchUserPosts();
  }, [selectedUserId]); // Re-fetch ketika selectedUserId berubah

  // Filter users berdasarkan search term
  const filteredUsers = users.filter((user) => {
    const term = searchTerm.toLowerCase();
    return (
      user.name.toLowerCase().includes(term) ||
      user.email.toLowerCase().includes(term)
    );
  });

  // Reset selection
  const resetSelection = () => {
    setSelectedUserId('');
    setPosts([]);
    setSearchTerm('');
  };

  return (
    <div className="advanced-fetching-demo">
      <h2>Advanced Data Fetching Demo</h2>
      <p>Dependent fetching, search, dan optimasi dengan Axios</p>

      {/* Search Box */}
      <div className="search-section">
        <input
          type="text"
          placeholder="Cari user berdasarkan nama atau email..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
        <button onClick={resetSelection} className="btn btn-secondary">
          Reset
        </button>
      </div>

      {/* Users List */}
      <div className="users-section">
        <h3>Daftar Users</h3>
        {loading && !users.length ? (
          <div className="loading-state">
            <div className="spinner"></div>
            <p>Memuat daftar users...</p>
          </div>
        ) : error && !users.length ? (
          <div className="error-state">
            <p>{error}</p>
          </div>
        ) : (
          <div className="users-grid">
            {filteredUsers.map((user) => (
              <div
                key={user.id}
                className={`user-card ${selectedUserId === user.id.toString() ? 'active' : ''}`}
                onClick={() => setSelectedUserId(user.id.toString())}
              >
                <h4>{user.name}</h4>
                <p><strong>Email:</strong> {user.email}</p>
                <p><strong>Company:</strong> {user.company.name}</p>
                <p><strong>Website:</strong> {user.website}</p>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Posts Section */}
      {selectedUserId && (
        <div className="posts-section">
          <h3>
            Posts dari User {users.find(u => u.id === parseInt(selectedUserId))?.name}
          </h3>
          {loading && selectedUserId ? (
            <div className="loading-badge">Loading...</div>
          ) : error && selectedUserId ? (
            <div className="error-state">
              <p>{error}</p>
            </div>
          ) : posts.length === 0 ? (
            <div className="empty-state">
              <p>User ini belum membuat posts</p>
            </div>
          ) : (
            <div className="post-list">
              {posts.map((post) => (
                <div key={post.id} className="post-item">
                  <h4>{post.title}</h4>
                  <p>{post.body}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Statistics */}
      <div className="stats-section">
        <h4>Statistik</h4>
        <div className="stats-grid">
          <div className="stat-card">
            <span className="stat-number">{users.length}</span>
            <span className="stat-label">Total Users</span>
          </div>
          <div className="stat-card">
            <span className="stat-number">{filteredUsers.length}</span>
            <span className="stat-label">Filtered Users</span>
          </div>
          <div className="stat-card">
            <span className="stat-number">{posts.length}</span>
            <span className="stat-label">User Posts</span>
          </div>
          <div className="stat-card">
            <span className="stat-number">{selectedUserId ? 'Ya' : 'Tidak'}</span>
            <span className="stat-label">User Selected</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdvancedFetchingDemo;