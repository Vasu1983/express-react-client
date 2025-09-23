const express=require('express');
const app=express();
require('dotenv').config();
const cors=require('cors');
const PORT=process.env.PORT ||3000;
app.use(cors({origin:process.env.CLIENT_URL}));
app.use(express.json());
// app.use(express.urlencoded({extended:true}));
app.get('/',(req,res)=>{res.send('Server is Running')});
app.post('/',(req,res)=>{
    console.log(req.body);
    res.json({Server_Response:'Hai ' + req.body.name + '! , '+ req.body.message});
    });
app.listen(PORT,()=>{console.log('Server is Running')})