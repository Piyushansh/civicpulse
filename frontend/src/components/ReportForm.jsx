import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function ReportForm() {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'Roads',
    lat: 28.6139, // Default to Delhi center
    lng: 77.2090
  });

  // NEW: State to hold the physical image file
  const [imageFile, setImageFile] = useState(null);

  const [currentUser, setCurrentUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (!savedUser) {
      alert("You must be logged in to report a civic issue!");
      navigate('/login');
    } else {
      setCurrentUser(JSON.parse(savedUser));
    }
  }, [navigate]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // NEW: Function to capture the file when the user selects it
  const handleImageChange = (e) => {
    setImageFile(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // 1. Create a FormData object (The digital envelope for mixed data)
    const submitData = new FormData();

    // 2. Prepare the text data (Title, description, user ID)
    const issuePayload = {
      ...formData,
      user: { id: currentUser.id }
    };

    // 3. Put the text data into the envelope as a JSON Blob
    submitData.append(
      'issue',
      new Blob([JSON.stringify(issuePayload)], { type: 'application/json' })
    );

    // 4. Put the image file into the envelope (if the user selected one)
    if (imageFile) {
      submitData.append('image', imageFile);
    }

    try {
      const response = await fetch('http://localhost:8081/api/issues', {
        method: 'POST',
        // IMPORTANT: We do NOT set 'Content-Type' here!
        // The browser automatically sets it to 'multipart/form-data' for us.
        body: submitData
      });

      if (response.ok) {
        alert('Issue reported successfully!');
        navigate('/');
      } else {
        alert('Failed to report issue.');
      }
    } catch (err) {
      console.error(err);
      alert('Cannot connect to server.');
    }
  };

  if (!currentUser) return null;

  return (
    <div className="max-w-2xl mx-auto bg-white p-8 rounded-xl shadow-sm border border-gray-200 mt-6 mb-10">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Report a Civic Issue</h2>

      <div className="mb-6 p-4 bg-blue-50 border border-blue-100 rounded-lg flex items-center gap-3">
        <span className="text-2xl">👤</span>
        <p className="text-blue-800 text-sm">
          Reporting publicly as: <span className="font-bold">{currentUser.username}</span>
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Issue Title</label>
          <input
            type="text" name="title" required
            value={formData.title} onChange={handleChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
            placeholder="e.g., Deep pothole on Main Street"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
          <select
            name="category"
            value={formData.category} onChange={handleChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
          >
            <option>Roads</option>
            <option>Sanitation</option>
            <option>Water Supply</option>
            <option>Electricity</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
          <textarea
            name="description" required rows="4"
            value={formData.description} onChange={handleChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
            placeholder="Please provide details about the location and severity..."
          ></textarea>
        </div>

        {/* NEW: The Image Upload Field */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Attach Photo (Optional)</label>
          <input
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-md transition duration-150 mt-4"
        >
          Submit Report
        </button>
      </form>
    </div>
  );
}