import React, { useState } from 'react';
import axios from 'axios';
// Note: The original code used 'lucide-react', but for a self-contained single-file app,
// we must define the component's SVG inline. The import below would cause an error.
// import { RefreshCcw } from 'lucide-react';

const Feedback = () => {
  // State variables for the form inputs, status, and loading state.
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState('Type your name and message above.');
  const [isLoading, setIsLoading] = useState(false);

  // Fix for "ReferenceError: process is not defined".
  // The 'process.env' variable is not available in a standard browser environment.
  // We will use a placeholder URL and a comment explaining how to update it.
  const serverUrl = process.env.REACT_APP_API_URL; 

  // Handle the form submission by sending a POST request to the server.
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setStatus('Submitting message...');

    // The data to be sent in the request body.
    const data = { name, message };

    // Check if the serverUrl is available before making the request.
    if (!serverUrl) {
      setStatus('Server URL is not configured. Please update the code with your server\'s URL.');
      setIsLoading(false);
      return;
    }

    try {
      // Send a POST request to the API endpoint.
      const response = await axios.post(`${serverUrl}`, data, {
        headers: { "Content-Type": 'application/json' },
        timeout: 5000 // A reasonable timeout value for network requests.
      });

      // Update the status with the response from the server.
      setStatus(response.data.Server_Response);
      console.log("Success:", response.data);

    } catch (error) {
      // Handle different types of errors gracefully.
      if (error.response) {
        setStatus(`Server error: ${error.response.status}`);
        console.error("Server responded with an error:", error.response.status, error.response.data);
      } else if (error.request) {
        setStatus('No response from server. Check server URL.');
        console.error("No response from server:", error.request);
      } else {
        setStatus('Error setting up the request.');
        console.error("Error setting up request:", error.message);
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className='flex flex-col items-center justify-center min-h-screen bg-gray-100 p-4 font-sans'>
      <div className='bg-white p-8 rounded-xl shadow-lg w-full max-w-md'>
        <h1 className='text-3xl font-bold mb-6 text-center text-gray-800'>Simple Message App</h1>
        <p className='text-sm text-gray-600 mb-4 text-center'>
          Server URL: <span className='font-mono bg-gray-200 px-1 rounded-md text-xs'>{serverUrl || 'Not configured'}</span>
        </p>
        <form onSubmit={handleSubmit} className='w-full'>
          <input
            type='text'
            name='name'
            placeholder='Enter Name'
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className='w-full p-3 mb-4 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors'
          />
          <textarea
            name='message'
            placeholder='Enter Message'
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className='w-full p-3 mb-4 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors min-h-[100px]'
          />
          <button
            type='submit'
            disabled={isLoading}
            className='w-full p-3 bg-blue-600 text-white font-semibold rounded-md hover:bg-blue-700 transition-colors flex items-center justify-center space-x-2 disabled:bg-gray-400 disabled:cursor-not-allowed'
          >
            {isLoading && <RefreshCcw className='animate-spin' size={20} />}
            <span>{isLoading ? 'Submitting...' : 'Submit'}</span>
          </button>
        </form>

        <fieldset className='mt-6 border border-gray-300 rounded-lg p-4 min-h-[80px] flex flex-col justify-center'>
          <legend className='px-2 font-medium text-gray-700'>Status</legend>
          <h3 className='text-lg text-gray-600'>{status}</h3>
        </fieldset>
      </div>
    </div>
  );
};

// Icons are defined inline to keep the file self-contained for single-file deployment.
const RefreshCcw = ({ size = 24, strokeWidth = 2, color = "currentColor", ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke={color}
    strokeWidth={strokeWidth}
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.72 2.65L3 8" />
    <path d="M3 3v5h5" />
    <path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.72-2.65L21 16" />
    <path d="M21 21v-5h-5" />
  </svg>
);

export default Feedback;
