const express=require('express');
const app=express();
require('dotenv').config();
const cors=require('cors');
const PORT=process.env.PORT||3000;
app.use(cors({origin:process.env.CLIENT_URL}));
// const allowedOrigins = [
//     'http://localhost:3000',
//     'https://itsmevasu.vercel.app'
//   ];
  
//   const corsOptions = {
//     origin: function (origin, callback) {
//       if (allowedOrigins.indexOf(origin) !== -1 || !origin) {
//         callback(null, true);
//       } else {
//         callback(new Error('Not allowed by CORS'));
//       }
//     }
//   };
  
  // app.use(cors(corsOptions));
app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.get('/',(req,res)=>{res.send('Server is Running')});
app.post('/',(req,res)=>{
    console.log(req.body);
    res.json({Server_Response:'Hai ' + req.body.name + '! , '+ req.body.message});
    });
app.listen(PORT,()=>{console.log('Server is running')});