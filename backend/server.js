const express=require('express');
const app=express();
require('dotenv').config();
const cors=require('cors');
const PORT=process.env.PORT ||3000;
app.use(cors({  origin:'https://express-react-client.vercel.app'}));
app.use((req, res, next) => {
    res.setHeader('Access-Control-Allow-Origin', 'https://express-react-client.vercel.app/'); // Or '*' for public APIs
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
    // res.setHeader('Access-Control-Allow-Credentials', 'true'); // If sending credentials
    if (req.method === 'OPTIONS') {
      return res.sendStatus(200); // Handle preflight requests
    }
    next();
  });
app.use(express.json());
// app.use(express.urlencoded({extended:true}));
app.get('/',(req,res)=>{res.send('Server is Running')});
app.post('/',(req,res)=>{
    console.log(req.body);
    res.json({Server_Response:'Hai ' + req.body.name + '! , '+ req.body.message});
    });
app.listen(PORT,()=>{console.log('Server is Running'); console.log(process.env.CLIENT_URL);})