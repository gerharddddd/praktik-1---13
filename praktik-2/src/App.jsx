import React from 'react';
import './App.css';

function App() {
  // Data dinamis
  const student = {
    name: "Ahmad Rizki",
    nim: "12345678",
    major: "Teknik Informatika"
  };

  const courses = ["Pemrograman React", "Algoritma", "Basis Data"];

  // Function untuk menampilkan waktu
  const getCurrentTime = () => {
    return new Date().toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      second: '2-digit',
      hour12: true
    });
  };

  return (
    <div className="App">
      {/* Judul utama */}
      <h1>Belajar JSX di React</h1>
      
      {/* Informasi Mahasiswa */}
      <div className="info-section">
        <h2>Informasi Mahasiswa</h2>
        <p>Nama: {student.name}</p>
        <p>NIM: {student.nim}</p>
        <p>Jurusan: {student.major}</p>
      </div>

      {/* Garis pemisah */}
      <hr />

      {/* Mata Kuliah */}
      <div className="courses-section">
        <h3>Mata Kuliah:</h3>
        <ul>
          {courses.map((course, index) => (
            <li key={index}>{course}</li>
          ))}
        </ul>
      </div>

      {/* Garis pemisah */}
      <hr />

      {/* Waktu dan Status */}
      <div className="footer">
        <p>Waktu saat ini: {getCurrentTime()}</p>
        <p>Status: Terdaftar</p>
      </div>
    </div>
  );
}

export default App;