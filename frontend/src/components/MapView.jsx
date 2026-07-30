import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';

// Fixes a known React-Leaflet bug where marker icons disappear
import L from 'leaflet';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});
L.Marker.prototype.options.icon = DefaultIcon;

export default function MapView() {
  // Create a state to hold our real database issues
  const [issues, setIssues] = useState([]);

  // Fetch the issues from Spring Boot the moment the map loads
  useEffect(() => {
    fetch('http://localhost:8081/api/issues')
      .then((response) => response.json())
      .then((data) => {
        console.log('Fetched data from database:', data);
        setIssues(data);
      })
      .catch((error) => console.error('Error fetching issues:', error));
  }, []);

  return (
    <div className='bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden'>
      <div className='p-4 bg-gray-50 border-b border-gray-200'>
        <h2 className='text-xl font-bold text-gray-800'>
          Live Community Issues
        </h2>
        <p className='text-sm text-gray-500'>
          Showing {issues.length} recently reported civic problems in the area.
        </p>
      </div>

      {/* Map Container - Centered on Delhi */}
      <MapContainer
        center={[28.6139, 77.209]}
        zoom={13}
        style={{ height: '500px', width: '100%', zIndex: 0 }}
      >
        <TileLayer
          url='https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png'
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        />

        {/* Loop through our REAL database issues and place pins */}
        {issues.map((issue) => (
          <Marker key={issue.id} position={[issue.lat, issue.lng]}>
            <Popup>
              <div className='font-sans min-w-[200px]'>
                <strong className='text-blue-700 block text-base'>
                  {issue.title}
                </strong>
                <span
                  className={`inline-block mt-1 px-2 py-1 text-xs rounded-full ${
                    issue.status === 'Open'
                      ? 'bg-red-100 text-red-700'
                      : issue.status === 'In Progress'
                        ? 'bg-yellow-100 text-yellow-700'
                        : 'bg-green-100 text-green-700'
                  }`}
                >
                  {issue.status}
                </span>
                {/* We also added the description to the popup! */}
                <p className='text-sm mt-3 text-gray-700 border-t pt-2'>
                  {issue.description}
                </p>
                <p className='text-xs mt-2 text-gray-400'>
                  Category: {issue.category}
                </p>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}
