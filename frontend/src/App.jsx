import React, { useState, useEffect } from 'react';
import Register from './components/Register';
import Login from './components/Login';
import ReportForm from './components/ReportForm';
import MapView from './components/MapView';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';

function App() {
  const [currentUser, setCurrentUser] = useState(null);

  // Check if a user session exists when the app initializes
  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      setCurrentUser(JSON.parse(savedUser));
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('user');
    setCurrentUser(null);
    window.location.reload();
  };

  return (
    <Router>
      <div className='min-h-screen bg-gray-50 flex flex-col font-sans'>
        {/* Navigation Bar */}
        <nav className='bg-blue-700 text-white shadow-lg sticky top-0 z-50'>
          <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
            <div className='flex justify-between h-16 items-center'>
              <div className='flex-shrink-0 flex items-center gap-2'>
                <span className='text-2xl'>🏢</span>
                <span className='font-bold text-xl tracking-tight'>
                  CivicPulse
                </span>
              </div>
              <div className='hidden md:flex space-x-8 items-center font-medium'>
                <Link
                  to='/'
                  className='hover:text-blue-200 transition duration-150'
                >
                  Live Map Feed
                </Link>
                <Link
                  to='/report'
                  className='hover:text-blue-200 transition duration-150'
                >
                  Report an Issue
                </Link>

                {/* Condition-based menu items depending on login status */}
                {currentUser ? (
                  <>
                    <span className='text-blue-200 font-normal'>
                      Hi, {currentUser.username}
                    </span>
                    <button
                      onClick={handleLogout}
                      className='hover:text-red-200 text-sm bg-red-600 px-3 py-1 rounded transition'
                    >
                      Logout
                    </button>
                  </>
                ) : (
                  <>
                    <Link
                      to='/register'
                      className='hover:text-blue-200 transition duration-150'
                    >
                      Sign Up
                    </Link>
                    <Link
                      to='/login'
                      className='hover:text-blue-200 transition duration-150'
                    >
                      Login
                    </Link>
                  </>
                )}

                <Link
                  to='/dashboard'
                  className='bg-white text-blue-700 px-4 py-2 rounded-md shadow hover:bg-gray-100 transition'
                >
                  Authority Login
                </Link>
              </div>
            </div>
          </div>
        </nav>

        {/* Main Content Area */}
        <main className='flex-grow max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8'>
          <Routes>
            <Route path='/' element={<MapView />} />
            <Route path='/report' element={<ReportForm />} />
            <Route path='/register' element={<Register />} />
            <Route path='/login' element={<Login />} />
            <Route
              path='/dashboard'
              element={
                <div className='bg-white rounded-xl shadow-sm border border-gray-200 p-8 text-center'>
                  <h2 className='text-2xl font-bold text-gray-900'>
                    Admin Dashboard
                  </h2>
                  <p className='text-gray-500 mt-2'>
                    Charts and analytics will go here.
                  </p>
                </div>
              }
            />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
