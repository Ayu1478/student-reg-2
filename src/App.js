
import React, { useState } from 'react';
import SignupPage from './signup';
import LoginPage from './login';
import HomePage from './home';

function App() {
  const [currentPage, setCurrentPage] = useState('signup');
  const [loggedInUser, setLoggedInUser] = useState(null);
  const [registeredUsers, setRegisteredUsers] = useState([]);

  const navigateToLogin = () => setCurrentPage('login');
  const navigateToSignup = () => setCurrentPage('signup');
  const navigateToHome = (userData) => {
    setLoggedInUser(userData);
    setCurrentPage('home');
  };
  const handleLogout = () => {
    setLoggedInUser(null);
    setCurrentPage('login');
  };

  const registerUser = (userData) => {
    setRegisteredUsers(prev => [...prev, userData]);
  };

  if (currentPage === 'home') {
    return <HomePage user={loggedInUser} onLogout={handleLogout} />;
  }

  if (currentPage === 'login') {
    return <LoginPage 
      onNavigateToSignup={navigateToSignup} 
      onLogin={navigateToHome}
      registeredUsers={registeredUsers}
    />;
  }

  return <SignupPage onNavigateToLogin={navigateToLogin} onRegister={registerUser} />;
}

export default App;