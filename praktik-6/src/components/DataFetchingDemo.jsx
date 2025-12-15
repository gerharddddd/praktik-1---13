import React, { useState, useEffect } from 'react';

const DataFetchingDemo = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [userId, setUserId] = useState(1);
  const [userDetail, setUserDetail] = useState(null);

  // Effect untuk fetching semua users (sekali saat mount)
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        // Simulasi API call
        await new Promise(resolve => setTimeout(resolve, 1000));
        // Data dummy users
        const dummyUsers = [
          { id: 1, name: 'John Doe', email: 'john@example.com' },
          { id: 2, name: 'Jane Smith', email: 'jane@example.com' },
          { id: 3, name: 'Bob Johnson', email: 'bob@example.com' },
          { id: 4, name: 'Alice Brown', email: 'alice@example.com' },
        ];
        setUsers(dummyUsers);
      } catch (err) {
        setError('Gagal memuat data users');
        console.error('Error fetching users:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchUsers();
  }, []); // Empty dependencies - hanya sekali saat mount

  // Effect untuk fetching user detail berdasarkan userId
  useEffect(() => {
    const fetchUserDetail = async () => {
      if (!userId) return;
      try {
        setLoading(true);
        // Simulasi API call
        await new Promise(resolve => setTimeout(resolve, 500));
        // Data dummy user detail
        const dummyUserDetail = {
          id: userId,
          name: `User ${userId}`,
          email: `user${userId}@example.com`,
          phone: `+62 812-3456-789${userId}`,
          address: `Jl. Contoh No. ${userId}, Jakarta`
        };
        setUserDetail(dummyUserDetail);
      } catch (err) {
        setError('Gagal memuat detail user');
        console.error('Error fetching user detail:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchUserDetail();
  }, [userId]); // Dependency: userId - re-fetch ketika userId berubah

  const handleUserChange = (event) => {
    setUserId(parseInt(event.target.value));
  };

  return (
    <div className="data-fetching-demo">
      <h2>Data Fetching dengan useEffect</h2>
      {loading && (
        <div className="loading">
          <div className="spinner"></div>
          <p>Memuat data...</p>
        </div>
      )}
      {error && (
        <div className="error-message">
          <p>{error}</p>
        </div>
      )}
      {/* Users List */}
      <div className="users-section">
        <h3>Daftar Users</h3>
        <div className="users-grid">
          {users.map(user => (
            <div key={user.id} className={`user-card ${userId === user.id ? 'active' : ''}`}>
              {user.name}
            </div>
          ))}
        </div>
      </div>
      {/* User Detail Section */}
      <div className="detail-section">
        <label>User ID: </label>
        <select value={userId} onChange={handleUserChange}>
          {users.map(user => (
            <option key={user.id} value={user.id}>
              User {user.id}
            </option>
          ))}
        </select>
        {userDetail && (
          <div className="user-detail-card">
            <h4>{userDetail.name}</h4>
            <p><strong>Email:</strong> {userDetail.email}</p>
            <p><strong>Phone:</strong> {userDetail.phone}</p>
            <p><strong>Address:</strong> {userDetail.address}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default DataFetchingDemo;