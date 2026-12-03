//import express - downloaded using 'npm install express'
const express = require("express");
//import mysql2 library
//const mysql = require("mysql2");

//create an app instance - represents our server/api
const app = express();
//define the port our server will run on
const PORT = 3000;
//lets us read JSON in request
app.use(express.json()); 



//define a route
//http://localhost:3000/
app.get("/", (req, res) => {
  res.send("Hello from my first API:)");
});
//post route
app.post("/create-user",(req,res)=>{
   //res.send("Hello from my first API:)");
  const {id,name}=req.body;
  console.log("Recived from Postman",req.body);
  res.send(`User name ${name} with id ${id} was created!`);

 });
 //sending a jason object back
 app.post("/create-user1",(req,res)=>{
   //res.send("Hello from my first API:)");
  const name=req.body.name;
  res.json({
    message:"you created user",
    name:name
  })
 });
 //new routes
 app.get('/hello',(req,res)=>{
  res.json({message:'Hello'});
 });
 app.post('/data',(req,res)=>{
  res.json(req.body);
 });
 //put end points
 app.put('/update-user/:id',(req,res)=>{
    const userId=req.params.id;
    res.json({
      message:'You updated a user',
      userId:userId
    })
 });
 app.get('/profile',(req,res)=>{
  res.json({
    name:'radha',
    role:'entry level',
    favSong:'Any Song'
  })
 });

 app.post('/echo',(req,res)=>{
  const body=req.body;
  res.json({
    ...body,
    staus:'recived'
  })
 });

//start server and make it listen to incoming requests
 app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
 });