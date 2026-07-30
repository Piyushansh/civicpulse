import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

export default function Register() {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
  });
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    setError('');

    try {
      const response = await fetch('http://localhost:8081/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setMessage('Registration successful! Redirecting to map...');
        setTimeout(() => {
          navigate('/'); // Redirect to homepage after success
        }, 2000);
      } else {
        const text = await response.text();
        setError(text || 'Registration failed. Try again.');
      }
    } catch (err) {
      console.error(err);
      setError('Cannot connect to the authorization server.');
    }
  };

  return (
    <div className='max-w-md mx-auto bg-white p-8 rounded-xl shadow-sm border border-gray-200 mt-10'>
      <h2 className='text-2xl font-bold text-gray-900 mb-6 text-center'>
        Create an Account
      </h2>

      {message && (
        <div className='mb-4 p-3 bg-green-100 text-green-700 rounded-md text-sm'>
          {message}
        </div>
      )}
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
            placeholder='johndoe'
          />
        </div>

        <div>
          <label className='block text-sm font-medium text-gray-700 mb-1'>
            Email Address
          </label>
          <input
            type='email'
            name='email'
            required
            value={formData.email}
            onChange={handleChange}
            className='w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500'
            placeholder='john@example.com'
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
            placeholder='••••••••'
          />
        </div>

        <button
          type='submit'
          className='w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-md transition duration-150'
        >
          Sign Up
        </button>
      </form>

      <p className='mt-4 text-center text-sm text-gray-600'>
        Already have an account?{' '}
        <span className='text-blue-600 cursor-not-allowed hover:underline'>
          Log in
        </span>
      </p>
    </div>
  );
}
