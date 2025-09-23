import { GoogleGenAI } from "@google/genai";
// import LoadingSpinner from "./LoadingSpinner";
import { useState } from "react";
import { ClipLoader } from 'react-spinners';

// async function main() {
//   const response = await ai.models.generateContent({
//     model: "gemini-2.5-flash",
//     contents: "Explain how AI works in a few words",
//   });
//   console.log(response.text);


// }
const LoadingSpinner = () => {
    return <ClipLoader size={50} color={'#3498db'} />;
  };
const Aiapp=()=>{
    const ai = new GoogleGenAI({ apiKey: "AIzaSyARjB2_JfK5da1AqBZznvZ0pFwLEAkV94o" });
    const [prompt,setPrompt]=useState();
    const[loading,setLoading]=useState(false);
    const[answer,setAnswer]=useState();
    
    const handleSubmit=async(e)=>{
        e.preventDefault();
        console.log(`Button clicked.... waiting for ai model to fetch results about ${prompt}`);
        setLoading(true);
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
          }).then(response=>{console.log('Your prompt response ' + response.text);
            
            setAnswer(response.text);
          })
          .catch(error=>{console.log(error.response)})
          .finally(()=>{console.log('Completed');setLoading(false);});
          
}
return(
    // <div className='flex flex-col items-center justify-center min-h-screen bg-gray-100 p-4 font-sans'>
    //   <div className='bg-white p-8 rounded-xl shadow-lg w-full max-w-md'>
    <div>
        <h1 className='text-3xl font-bold mb-6 text-center text-gray-800'>AI Agent</h1>
        <form onSubmit={handleSubmit} className='w-full'>
          
          <textarea
            name='prompt'
            placeholder='Enter Prompt'
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            className='w-full p-3 mb-4 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 min-h-[100px]'
          />
          <button
            type='submit'
            className='w-full p-3 bg-blue-600 text-white font-semibold rounded-md hover:bg-blue-700 transition-colors mb-6'
          >
            {loading? <LoadingSpinner/>:'Submit' } 
          </button>
          <textarea
            rows='20'
            cols='200'
            name='answerarea'
            placeholder='Your Prompt Response'
            value={answer}
            // onChange={(e) => setPrompt(e.target.value)}
            className='w-full p-3 mb-4 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 min-h-[100px]'
          />
        </form>
        
      </div>
      
);
}
export default Aiapp;