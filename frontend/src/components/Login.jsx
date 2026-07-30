import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Login() {
  const [formData, setFormData] = useState({ username: '', password: '' });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    try {
      const response = await fetch('http://localhost:8081/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        const userData = await response.json();
        // Save user session to localStorage so the browser remembers the login state
        localStorage.setItem('user', JSON.stringify(userData));
        alert(`Welcome back, ${userData.username}!`);
        navigate('/');
        window.location.reload(); // Quick refresh to update the navbar state
      } else {
        const errMsg = await response.text();
        setError(errMsg || 'Invalid username or password.');
      }
    } catch (err) {
      setError('Cannot connect to the server.');
    }
  };

  return (
    <div className='max-w-md mx-auto bg-white p-8 rounded-xl shadow-sm border border-gray-200 mt-10'>
      <h2 className='text-2xl font-bold text-gray-900 mb-6 text-center'>
        Log In to CivicPulse
      </h2>

      {error && (
        <div className='mb-4 p-3 bg-red-100 text-red-700 rounded-md text-sm'>
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className='space-y-4'>
        <div>
          <label className='block text-sm font-medium text-gray-700 mb-1'>
            Username
          </label>
          <input
            type='text'
            name='username'
            required
            value={formData.username}
            onChange={handleChange}
            className='w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500'
          />
        </div>

        <div>
          <label className='block text-sm font-medium text-gray-700 mb-1'>
            Password
          </label>
          <input
            type='password'
            name='password'
            required
            value={formData.password}
            onChange={handleChange}
            className='w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500'
          />
        </div>

        <button
          type='submit'
          className='w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-md transition duration-150'
        >
          Sign In
        </button>
      </form>
    </div>
  );
}
