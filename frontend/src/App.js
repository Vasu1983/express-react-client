import React, { useState } from 'react';
import Aiapp from './Aiagent';
import Feedback  from './feedback';
import './App.css'
// The main component that contains the form and status display.
const App = () => {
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

