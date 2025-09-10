require('dotenv').config();
const express = require("express");
const app = express();
const port = process.env.PORT || 4000;


app.get("/",(req,res)=>{
    res.send("Hello World");
});

app.get("/home",(req,res)=>{
    res.send("Welcome to home route");
});

app.get("/about",(req,res)=>{
    res.send("Welcome to about route");
});


app.listen(port,()=>{
    console.log(`server is listening on port: ${port}`);
});