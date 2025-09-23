
  
import React, { useState } from 'react';
import axios from 'axios';
import Aiapp from './Aiagent';
import Feedback  from './feedback';
import './App.css'
// The main component that contains the form and status display.
const App = () => {
  
const serverUrl = process.env.REACT_APP_SERVER_URL;
  // State variables for the form inputs and the status message.
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState('Type your name and message above.');

  // Handle the form submission.
  const handleSubmit=async(e)=>{
    e.preventDefault();
    const data={name,message};
    const response = await axios.post('https://express-react-client-da7l.vercel.app/', data, {
      headers: { "Content-Type": 'application/json' },
      timeout: 5000 // Add a timeout to handle slow responses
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
        console.error("No response from server:", error.request);
      } else {
        // Something happened in setting up the request that triggered an error.
        setStatus('Error setting up request');
        console.error("Error setting up request:", error.message);
      }
    });
    
  }

  return (
    <div className='container'>
       <div className='item'>
      <Aiapp/>
      </div>
      <div className='item'>
      <Feedback/>
      
      </div>
     
    </div>
  );
};

export default App;

