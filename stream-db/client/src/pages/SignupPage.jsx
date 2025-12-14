import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const SignupPage = () => {
  const [isSignIn, setIsSignIn] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [username, setUsername] = useState('');
  const [error, setError] = useState('');
  const { user, login, signup, loading } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (user) {
      navigate('/');
    }
  }, [user, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    try {
      if (isSignIn) {
         const loggedInUser = await login(email, password);
         alert(`Welcome back, ${loggedInUser.username || loggedInUser.email}!`);
         navigate('/');
      } else {
        const newUser = await signup(username, email, password);
        alert(`Welcome to StreamDB, ${newUser.username || newUser.email}!`);
        navigate('/');
      }
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.error || 'Something went wrong. Please check your connection.');
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      width: '100%',
      backgroundImage: 'url("https://assets.nflxext.com/ffe/siteui/vlv3/f841d4c7-10e1-40af-bcae-07a3f8dc141a/f6d7434e-d6de-4185-a6d4-c77a2d08737b/US-en-20220502-popsignuptwoweeks-perspective_alpha_website_medium.jpg")',
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      position: 'relative'
    }}>
      {/* Dark Overlay */}
      <div style={{
        position: 'absolute',
        top: 0, left: 0, right: 0, bottom: 0,
        backgroundColor: 'rgba(0,0,0,0.5)',
        backgroundImage: 'linear-gradient(to top, rgba(0,0,0,0.8) 0, rgba(0,0,0,0) 60%, rgba(0,0,0,0.8) 100%)'
      }} />

      {/* Header */}
      <div className="container" style={{ position: 'relative', zIndex: 10, paddingTop: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
         <h1 style={{ color: '#e50914', fontSize: '2.5rem', fontWeight: 'bold', textTransform: 'uppercase' }}>StreamDB</h1>
      </div>

      {/* Form Container */}
      <div style={{
        position: 'relative',
        zIndex: 10,
        maxWidth: '450px',
        margin: '0 auto',
        marginTop: '50px',
        backgroundColor: 'rgba(0,0,0,0.75)',
        padding: '60px 68px 40px',
        borderRadius: '4px',
        minHeight: '500px'
      }}>
        <h2 style={{ fontSize: '2rem', fontWeight: '700', marginBottom: '28px' }}>
          {isSignIn ? 'Sign In' : 'Sign Up'}
        </h2>

        {error && <div style={{ background: '#e87c03', padding: '10px', borderRadius: '4px', marginBottom: '15px' }}>{error}</div>}

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {!isSignIn && (
            <input 
              type="text" 
              placeholder="Username" 
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
              style={{
                background: '#333',
                border: 'none',
                borderRadius: '4px',
                color: 'white',
                height: '50px',
                padding: '0 20px',
                fontSize: '1rem'
              }}
            />
          )}
          
          <input 
            type="email" 
            placeholder="Email or phone number" 
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            style={{
              background: '#333',
              border: 'none',
              borderRadius: '4px',
              color: 'white',
              height: '50px',
              padding: '0 20px',
              fontSize: '1rem'
            }}
          />

          <input 
            type="password" 
            placeholder="Password" 
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            style={{
              background: '#333',
              border: 'none',
              borderRadius: '4px',
              color: 'white',
              height: '50px',
              padding: '0 20px',
              fontSize: '1rem'
            }}
          />

          <button type="submit" style={{
            background: '#e50914',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            fontSize: '1rem',
            fontWeight: '700',
            marginTop: '24px',
            height: '48px',
            width: '100%',
            cursor: 'pointer',
            opacity: loading ? 0.7 : 1
          }}>
            {loading ? 'Please wait...' : (isSignIn ? 'Sign In' : 'Sign Up')}
          </button>

          <div style={{ display: 'flex', justifyContent: 'space-between', color: '#b3b3b3', fontSize: '13px' }}>
            <span>
              <input type="checkbox" defaultChecked /> Remember me
            </span>
            <span>Need help?</span>
          </div>
        </form>

        <div style={{ marginTop: '50px', color: '#737373', fontSize: '1rem' }}>
          {isSignIn ? 'New to StreamDB? ' : 'Already have an account? '}
           <span 
             onClick={() => setIsSignIn(!isSignIn)} 
             style={{ color: 'white', cursor: 'pointer', textDecoration: 'none' }}
           >
             {isSignIn ? 'Sign up now.' : 'Sign in.'}
           </span>
        </div>
        
        <div style={{ marginTop: '20px', fontSize: '13px', color: '#8c8c8c' }}>
            <p>This page is protected by Google reCAPTCHA to ensure you're not a bot.</p>
        </div>
      </div>
    </div>
  );
};

export default SignupPage;
