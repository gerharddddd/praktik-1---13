import React from 'react';

const UserProfile = ({ user, isLoggedIn }) => {
  // Jika tidak login, tampilkan pesan
  if (!isLoggedIn) {
    return (
      <div className="alert">
        <p>Silakan login terlebih dahulu</p>
      </div>
    );
  }

  // Jika login, tampilkan profile menggunakan Fragment
  return (
    <>
      <div className="profile-header">
        <h2>Profil Pengguna</h2>
        {user.avatar ? (
  <img
    src={user.avatar}
    alt="Avatar"
    className="avatar"
  />
) : (
  <FiUser className="avatar text-3xl" />
)}

      </div>
      <div className="profile-details">
        <p><strong>Nama:</strong> {user.name}</p>
        <p><strong>Email:</strong> {user.email}</p>
        <p><strong>Bergabung sejak:</strong> {new Date(user.joinDate).toLocaleDateString()}</p>
      </div>
    </>
  );
};

export default UserProfile;