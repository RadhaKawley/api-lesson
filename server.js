//impor dotenv file
require('dotenv').config();
//import express - downloaded using 'npm install express'
const express = require("express");
//import mysql2 library --'npm install mysql2'
const mysql = require("mysql2");
//import morgan-download using 'npm install morgan'
const morgan = require("morgan");
//create an app instance - represents our server/api
const app = express();
//define the port our server will run on
const PORT = 3000;
//lets us read JSON in request
app.use(express.json());
app.use(morgan('dev')); 
/** To test ther server  running*/
app.get("/",(req,res)=>{
  res.json({message: "Server is running" })  
})

//sql connection pool
const pool = mysql.createPool({
  // host: "localhost",
  // user: "root",
  // password: "#RadhaSQL#", //replace with your actual sql password
  // database: "social",
  host: process.env.host,
  user: process.env.user,
  password:process.env.password, //replace with your actual sql password
  database: process.env.database,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});
// new user into db
//post request
app.post("/create-user", (req, res) => {
  const { name, email, age } = req.body;

  //write a parameterised sql query
  //'?' are placeholders
  const sql = "INSERT INTO users (name, email, age) VALUES (?, ?, ?)";

  //run query using our connection pool
  pool.query(sql, [name, email, age], (err, result) => {
    if (err) {
      console.error("Error inserting user:", err.message);
      return res.status(500).json({ error: "Database Error" });
    }

    res.status(201).json({
      id: result.insertId,
      message: `User ${name} created successfully`,
    });
  });
});

//get request
app.get("/users", (req, res) => {
  //SELECT * -> to give every column
  //FROM -> from the users table
  const sql = "SELECT * FROM users";

  //run the query
  pool.query(sql, (err, results) => {
    if (err) {
      console.error("Error fetching users:", err.message);
      return res.status(500).json({ error: "Database Error" });
    }
    //successful get request
    res.status(200).json(results);
  });
});

app.get("/getUser",async(req,res)=>{
  //throw new Error("This ia a error");
  const [rows,fields]=await pool.promise().query('select*from users');
  //console.log(rows);
  const result=rows.map(row=>({
    mame:row.name,
    email:row.email,
    age:row.age
  }));
  res.json(result);
})

/** POST user endpoint taking jason payload{name ,email,age
 * INSERT query into data base with data from JSon payload
 * respond with a 201 CREATED
} */
app.post('/new-user',async(req,res)=>{
  const json=req.body;
  if(!json.name|| !json.email || !json.age)
  {
    res.status(400).json({
      message:'you need to provide name email and age'
  })
  return;
}
if(Object.keys(json).length>3)
{
   res.status(400).json({
      message:'you have provided too many parameters'
  })
  return;
}
  try{
  await pool.promise().query('insert into users(name,email,age) values(?,?,?)',[json.name,json.email,json.age]);
  }catch(err){
    if(err.errno===1062){
      res.status(404).json({
        message:'Duplicate email found!'
      });
      return;
    }
    //throw err;
  }
  //console.log(json.name);
  //res.status(404).send('Duplicate Email Entry');
  res.status(201).send('ok');
  //res.send('ok');
})
/**PUT  */
app.put('/getUser/:id',async(req,res)=>{
  const json=req.body;
  const id=req.params.id;
  await pool.promise().query('update users set name=?,email=?,age=? where id=?',[json.name,json.email,json.age,id]);
  //console.log('ID',id);
  res.status(204).send();
  //res.send('PUT');

})

/**Error handling */
app.use((err,req,res,next)=>{
  console.log(err);
  next();
})
//start server and make it listen to incoming requests
 app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
 });