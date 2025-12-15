import React from 'react';
import './App.css';
import UserProfile from './components/UserProfile';
import ProductCard from './components/ProductCard';

function App() {
  const [isLoggedIn, setIsLoggedIn] = React.useState(false);
  const user = {
    name: "Sarah Johnson",
    email: "sarah@example.com",
    avatar: "https://via.placeholder.com/50",
    joinDate: new Date("2023-01-15")
  };

  const products = [
    { name: "Laptop Gaming", price: 15000000, isAvailable: true },
    { name: "Smartphone", price: 5000000, isAvailable: false }
  ];

  const handleLogin = () => setIsLoggedIn(!isLoggedIn);

  return (
    <div className="App">
      <h1>Belajar JSX di React</h1>
      <button onClick={handleLogin}>
        {isLoggedIn ? "Logout" : "Login"}
      </button>
      {isLoggedIn && <UserProfile user={user} isLoggedIn={isLoggedIn} />}
      {products.map((product, index) => (
        <ProductCard
          key={index}
          name={product.name}
          price={product.price}
          isAvailable={product.isAvailable}
        />
      ))}
    </div>
  );
}

export default App;