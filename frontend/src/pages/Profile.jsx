import { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import './css/Profile.css';
import PasswordChangeForm from '../components/PasswordChangeForm';

function Profile() {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [isChangingPassword, setIsChangingPassword] = useState(false);
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    mobile: '',
    dob: ''
  });
  const [updateSuccess, setUpdateSuccess] = useState(false);
  const [updateError, setUpdateError] = useState(null);
  const [updateLoading, setUpdateLoading] = useState(false);
  const navigate = useNavigate();
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem('token');
        if (!token) {
          navigate('/login');
          return;
        }

        // Add cache-busting timestamp
        const timestamp = Date.now();
        const response = await axios.get(
          `http://localhost:5000/api/profile?t=${timestamp}`,
          {
            headers: {
              'Authorization': `Bearer ${token}`,
              'Cache-Control': 'no-cache'
            }
          }
        );

        console.log('Fresh data received:', response.data);
        setProfile(response.data.data);
      } catch (err) {
        console.error('Full error:', err);
        if (err.response?.status === 401) {
          localStorage.removeItem('token');
          navigate('/login');
        } else {
          setError(err.message || 'Failed to load profile');
        }
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();

  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login', {
      state: {
        from: '/',
        message: 'You have been logged out successfully'
      },
      replace: true
    });
  };

  const handleToggleEdit = () => {
    if (!isEditing && profile) {
      // Format date for the date input (YYYY-MM-DD)
      const formattedDate = profile.dob ?
        new Date(profile.dob).toISOString().split('T')[0] : '';

      setFormData({
        username: profile.username || '',
        email: profile.email || '',
        mobile: profile.mobile || '',
        dob: formattedDate
      });
    }
    setIsEditing(!isEditing);
    setIsChangingPassword(false);
    setUpdateSuccess(false);
    setUpdateError(null);
  };

  const handleTogglePasswordChange = () => {
    setIsChangingPassword(!isChangingPassword);
    setIsEditing(false);
    setUpdateSuccess(false);
    setUpdateError(null);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setUpdateLoading(true);
    setUpdateError(null);
    setUpdateSuccess(false);

    try {
      const token = localStorage.getItem('token');
      if (!token) {
        navigate('/login');
        return;
      }

      const response = await axios.put(
        'http://localhost:5000/api/auth/update-profile',
        formData,
        {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        }
      );

      if (response.data.success) {
        setUpdateSuccess(true);
        setProfile(response.data.data.user);
        setTimeout(() => {
          setIsEditing(false);
          setUpdateSuccess(false);
        }, 2000);
      }
    } catch (err) {
      console.error('Update error:', err);
      setUpdateError(err.response?.data?.error || 'Failed to update profile');
    } finally {
      setUpdateLoading(false);
    }
  };

  if (loading) return <div className="loading">Loading profile...</div>;
  if (error) return <div className="error">Error: {error}</div>;

  return (
    <div className="profile-container">
      <div className="profile-card">
        <div className="profile-header">
          <h2>My Profile</h2>
          <div className="profile-actions">
            {!isChangingPassword && (
              <button
                onClick={handleToggleEdit}
                className={isEditing ? "btn-cancel" : "btn-update"}
              >
                {isEditing ? 'Cancel' : 'Edit Profile'}
              </button>
            )}
            {!isEditing && !isChangingPassword && (
              <button
                onClick={handleTogglePasswordChange}
                className="btn-password"
              >
                Change Password
              </button>
            )}
            {isChangingPassword && (
              <button
                onClick={handleTogglePasswordChange}
                className="btn-cancel"
              >
                Cancel
              </button>
            )}
            {!isEditing && !isChangingPassword && (
              <button onClick={handleLogout} className="btn-logout">Logout</button>
            )}
          </div>
        </div>

        {updateSuccess && (
          <div className="success-message">Profile updated successfully!</div>
        )}

        {updateError && (
          <div className="error-message">{updateError}</div>
        )}

        {isEditing ? (
          <form onSubmit={handleSubmit} className="profile-form">
            <div className="form-group">
              <label htmlFor="username">Username</label>
              <input
                type="text"
                id="username"
                name="username"
                value={formData.username}
                onChange={handleChange}
                required
                minLength={3}
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="mobile">Mobile</label>
              <input
                type="tel"
                id="mobile"
                name="mobile"
                value={formData.mobile}
                onChange={handleChange}
                pattern="[0-9]{10}"
                title="Please enter a 10-digit mobile number"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="dob">Date of Birth</label>
              <input
                type="date"
                id="dob"
                name="dob"
                value={formData.dob}
                onChange={handleChange}
                required
                max={new Date(new Date().setFullYear(new Date().getFullYear() - 18)).toISOString().split('T')[0]}
                title="You must be at least 18 years old"
              />
            </div>

            <div className="form-actions">
              <button
                type="submit"
                className="btn-save"
                disabled={updateLoading}
              >
                {updateLoading ? 'Saving...' : 'Update Changes'}
              </button>
            </div>
          </form>
        ) : isChangingPassword ? (
          <div className="password-change-container">
            <h3>Change Your Password</h3>
            <PasswordChangeForm />
          </div>
        ) : (
          profile && (
            <div className="profile-content">
              <div className="profile-field">
                <span className="field-label">Username:</span>
                <span className="field-value">{profile.username}</span>
              </div>
              <div className="profile-field">
                <span className="field-label">Email:</span>
                <span className="field-value">{profile.email}</span>
              </div>
              <div className="profile-field">
                <span className="field-label">Mobile:</span>
                <span className="field-value">{profile.mobile || 'Not provided'}</span>
              </div>
              <div className="profile-field">
                <span className="field-label">Date of Birth:</span>
                <span className="field-value">
                  {profile.dob ? new Date(profile.dob).toLocaleDateString() : 'Not provided'}
                </span>
              </div>
            </div>
          )
        )}
      </div>
      
    </div>
  );
}

export default Profile;