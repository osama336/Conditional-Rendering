import React, { useState } from 'react';

// Reusable LoginButton Component
function LoginButton({ isLoggedIn, onClick }) {
  return (
    <button onClick={onClick}>
      {isLoggedIn ? 'Logout' : 'Login'}
    </button>
  );
}

function App() {
  // status can be: 'initial', 'in', or 'out'
  const [status, setStatus] = useState('initial');

  const handleToggle = () => {
    if (status === 'initial' || status === 'out') {
      setStatus('in'); // User logs in
    } else {
      setStatus('out'); // User logs out
    }
  };

  // Determine text color based on current status
  const getTextColor = () => {
    if (status === 'initial') return 'black'; // Start state: black
    return status === 'in' ? 'green' : 'red'; // Logged in: green | Logged out: red
  };

  return (
    <div style={{
      fontFamily: 'system-ui, sans-serif',
      textAlign: 'center',
      marginTop: '50px',
    }}>
      {/* Dynamic color heading */}
      <h1 style={{ color: getTextColor() }}>
        Welcome to the website
      </h1>

      <LoginButton 
        isLoggedIn={status === 'in'} 
        onClick={handleToggle} 
      />
    </div>
  );
}

export default App;