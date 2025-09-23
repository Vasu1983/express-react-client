const express=require('express');
const app=express();
require('dotenv').config();
const cors=require('cors');
const PORT= process.env.PORT || 5000;
app.use(cors({origin:process.env.REACT_APP_CLIENT_URL}));
// app.use(cors());
app.use(express.json());
// app.use(express.urlencoded({extended:true}));
app.get('/',(req,res)=>{res.send(`Server is Running at ${process.env.PORT} , client running at ${process.env.REACT_APP_CLIENT_URL}`)});
app.post('/',(req,res)=>{
    console.log(req.body);
    res.json({Server_Response:'Hai ' + req.body.name + '! , '+ req.body.message});
    });
app.listen(PORT,()=>{console.log('Server is Running'); console.log('client running at ' + process.env.REACT_APP_CLIENT_URL);})