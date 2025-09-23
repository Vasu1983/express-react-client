
  
import React, { useState } from 'react';
import axios from 'axios';

// The main component that contains the form and status display.
const App = () => {
  // State variables for the form inputs and the status message.
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState('Type your name and message above.');
  const serverUrl = process.env.REACT_APP_API_URL;
  // https://express-react-client-vasu.vercel.app/
  // https://itsmevasu.vercel.app/
  // Handle the form submission.
  const handleSubmit=async(e)=>{
    e.preventDefault();
    const data={name,message};
    const response = await axios.post(serverUrl, data, {
      headers: { "Content-Type": 'application/json' },
      timeout: 50 // Add a timeout to handle slow responses
    })
    .then(response => {
      // This block runs when the request is successful (HTTP 2xx status code)
      //Getting modified data from server instead of changing at client level
    setStatus(response.data.Server_Response);
    // Making data modification at client level.
    // setStatus('Hai ' + response.data.Server_Response.name +'!.. ' + ' ' + response.data.Server_Response.message)
    // console.log('Hai ' + response.data.Server_Response.name +'!.. ' + ' ' + response.data.Server_Response.message);
      console.log("Success:", response.data);
    })
    .catch(error => {
      // This block runs when an error occurs
      if (error.response) {
        // The request was made, and the server responded with a status code
        // that falls out of the range of 2xx. This is for invalid input/server errors.
        setStatus('Server responded with an error');
        console.error("Server responded with an error:", error.response.status);
        console.error("Error data:", error.response.data);
        
        if (error.response.status === 400) {
          // Handle a "Bad Request" error specifically
          setStatus('Bad Request');
          console.error("Invalid input detected.");
        }
      } else if (error.request) {
        // The request was made but no response was received.
        // This often means the server is down or unreachable.
        setStatus('No response from Server or unreachable Server');
        console.error("Vasu...No response from server:", error.request);
      } else {
        // Something happened in setting up the request that triggered an error.
        setStatus('Error setting up request');
        console.error("Error setting up request:", error.message);
      }
    });
    
  }

  return (
    <div className='flex flex-col items-center justify-center min-h-screen bg-gray-100 p-4 font-sans'>
      <div className='bg-white p-8 rounded-xl shadow-lg w-full max-w-md'>
        <h1 className='text-3xl font-bold mb-6 text-center text-gray-800'>Env var: {process.env.REACT_APP_SERVER_URL}</h1>
        <form onSubmit={handleSubmit} className='w-full'>
          <input
            type='text'
            name='name'
            placeholder='Enter Name'
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className='w-full p-3 mb-4 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500'
          />
          <textarea
            name='message'
            placeholder='Enter Message'
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className='w-full p-3 mb-4 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 min-h-[100px]'
          />
          <button
            type='submit'
            className='w-full p-3 bg-blue-600 text-white font-semibold rounded-md hover:bg-blue-700 transition-colors mb-6'
          >
            Submit
          </button>
        </form>
        {/*
          Adding a fixed height to the fieldset to prevent the layout from shifting.
        */}
        <fieldset className='border border-gray-300 rounded-lg p-4 min-h-[80px] flex flex-col justify-center'>
          <legend className='px-2 font-medium text-gray-700'>{name || 'Status'}</legend>
          <h3 className='text-lg text-gray-600'>{status}</h3>
        </fieldset>
      </div>
    </div>
  );
};

export default App;

