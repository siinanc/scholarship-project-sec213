import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Login.css';

function Login({ onLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('student');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Demo login - in real app, this would be an API call
    const userData = {
      email: email || 'demo@example.com',
      role: role,
      name: role === 'admin' ? 'Admin User' : 'Student User'
    };
    
    onLogin(userData);
    navigate(role === 'admin' ? '/admin' : '/student');
  };

  const handleDemoLogin = (demoRole) => {
    const userData = {
      email: 'demo@example.com',
      role: demoRole,
      name: demoRole === 'admin' ? 'Admin User' : 'Student User'
    };
    
    onLogin(userData);
    navigate(demoRole === 'admin' ? '/admin' : '/student');
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h2>Welcome to ScholarTrack</h2>
        <form onSubmit={handleSubmit} className="login-form">
          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
            />
          </div>
          
          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
            />
          </div>

          <div className="form-group">
            <label>Login as</label>
            <div className="role-selector">
              <button
                type="button"
                className={`role-btn ${role === 'student' ? 'active' : ''}`}
                onClick={() => setRole('student')}
              >
                Student
              </button>
              <button
                type="button"
                className={`role-btn ${role === 'admin' ? 'active' : ''}`}
                onClick={() => setRole('admin')}
              >
                Admin
              </button>
            </div>
          </div>

          <button type="submit" className="login-submit-btn">
            Login
          </button>
        </form>

        <div className="demo-login">
          <p>Or try demo access:</p>
          <div className="demo-buttons">
            <button 
              className="demo-btn student-demo"
              onClick={() => handleDemoLogin('student')}
            >
              Student Demo
            </button>
            <button 
              className="demo-btn admin-demo"
              onClick={() => handleDemoLogin('admin')}
            >
              Admin Demo
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;