import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation, useSearchParams } from 'react-router-dom';
import './css/Auth.css';

const Auth = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [isLogin, setIsLogin] = useState(searchParams.get('mode') !== 'register');
  const [formData, setFormData] = useState({
    username: '',
    password: '',
    email: '',
    mobile: '',
    dob: '',
    profilePic: ''
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  // Reset form when switching between login/register
  useEffect(() => {
    setFormData({
      username: '',
      password: '',
      email: '',
      mobile: '',
      dob: '',
      profilePic: ''
    });
    setErrors({});
  }, [isLogin]);

  const validate = () => {
    const newErrors = {};
    
    if (!formData.username.trim()) newErrors.username = 'Username required';
    if (!formData.password) newErrors.password = 'Password required';
    
    if (!isLogin) {
      if (!formData.email.trim()) {
        newErrors.email = 'Email required';
      } else if (!/^\S+@\S+\.\S+$/.test(formData.email)) {
        newErrors.email = 'Invalid email format';
      }
      
      if (!formData.mobile.trim()) {
        newErrors.mobile = 'Mobile required';
      } else if (!/^\d{10}$/.test(formData.mobile)) {
        newErrors.mobile = 'Invalid 10-digit mobile number';
      }
      
      if (!formData.dob) {
        newErrors.dob = 'Date of birth required';
      } else {
        const today = new Date();
        const birthDate = new Date(formData.dob);
        let age = today.getFullYear() - birthDate.getFullYear();
        const monthDiff = today.getMonth() - birthDate.getMonth();
        if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
          age--;
        }
        if (age < 18) newErrors.dob = 'You must be at least 18 years old';
      }
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    
    try {
      const response = await fetch(`http://localhost:5000/api/auth/${isLogin ? 'login' : 'register'}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(isLogin ? {
          username: formData.username.trim(),
          password: formData.password.trim()
        } : formData)
      });

      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.error || 'Authentication failed');
      }

      if (isLogin) {
        localStorage.setItem('token', data.token);
        const from = location.state?.from?.pathname || '/';
        navigate(from, { replace: true });
      } else {
        setIsLogin(true);
        setSearchParams({ mode: 'login' });
        setErrors({ submit: 'Registration successful! Please login.' });
      }
    } catch (error) {
      setErrors({ submit: error.message });
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const toggleAuthMode = () => {
    const newMode = !isLogin;
    setIsLogin(newMode);
    setSearchParams({ mode: newMode ? 'login' : 'register' });
  };

  return (
    <div className="auth-container">
      <div className={`auth-card ${isLogin ? 'login' : 'register'}`}>
        <h2>{isLogin ? 'Login' : 'Register'}</h2>
        
        <div className="error-container">
          {Object.entries(errors).map(([key, value]) => (
            key !== 'details' && (
              <div key={key} className={`error-message ${key === 'submit' ? 'main-error' : 'field-error'}`}>
                {value}
              </div>
            )
          ))}
        </div>
  
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Username</label>
            <input
              type="text"
              name="username"
              value={formData.username}
              onChange={handleChange}
              placeholder="Enter username"
              className={errors.username ? 'input-error' : ''}
            />
          </div>
  
          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter password"
              className={errors.password ? 'input-error' : ''}
            />
          </div>
  
          {!isLogin && (
            <>
              <div className="form-group">
                <label>Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter email"
                  className={errors.email ? 'input-error' : ''}
                />
              </div>
  
              <div className="form-group">
                <label>Mobile Number</label>
                <input
                  type="tel"
                  name="mobile"
                  value={formData.mobile}
                  onChange={handleChange}
                  placeholder="Enter mobile"
                  maxLength="10"
                  className={errors.mobile ? 'input-error' : ''}
                />
              </div>
  
              <div className="form-group">
                <label>Date of Birth</label>
                <input
                  type="date"
                  name="dob"
                  value={formData.dob}
                  onChange={handleChange}
                  max={new Date().toISOString().split('T')[0]}
                  className={errors.dob ? 'input-error' : ''}
                />
              </div>
            </>
          )}  
            <button type="submit" disabled={loading}>
            {loading ? (
              <>
                <span className="loading-spinner"></span>
                Processing...
              </>
            ) : isLogin ? 'Login' : 'Register'}
          </button>
        </form>
  
        <div className="toggle-auth">
          {isLogin ? (
            <>Don't have an account? <span onClick={toggleAuthMode}>Register</span></>
          ) : (
            <>Already have an account? <span onClick={toggleAuthMode}>Login</span></>
          )}
        </div>
      </div>
    </div>
  );
};

export default Auth;