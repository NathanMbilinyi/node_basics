const express = require('express');
const pool = require('./db');
const app =express();

//   dotenv.config();
const PORT=3000;

//   const PORT = process.env.PORT || 3000; // Use port from .env or default to 3000


app.use(express.json());

app.get('/', async(req,res)=>{
    const insertdAta= await pool.query('SELECT * FROM students')
    return res.status(200).json(insertdAta.rows);
// res.send('Hello World');
})



app.post('/add',async(req, resp) =>{

  const{name, age}= req.body;
  const insertdAta= await pool.query('INSERT INTO students(name, age) VALUES($1, $2) RETURNING *', [name, age])
 return resp.status(201).json(insertdAta.rows[0]);
})

app.delete('/delete/:id', async(req, resp) =>{
   const {id}  = req.params;
   const deleteData = await pool.query("DELETE FROM students WHERE id =$1",[id])
   return resp.status(204).json(deleteData.rows);
})

app.put('/update/:id', async(req, resp)=>{
  const{id} = req.params;
  const {name, age}= req.body;
  const updateDta = await pool.query('UPDATE students SET name=$1, age=$2 WHERE id =$3 RETURNING *', [name, age, id])
  return resp.status(200).json(updateDta.rows[0]);
})

app.get('/student/:id', async(req, resp)=>{
  
  const{id} = req.params;
  const getData = await pool.query('SELECT * FROM students WHERE id =$1', [id])
  return resp.status(200).json(getData.rows[0]);
})



  app.listen(PORT, () => {
    console.log(`Server running on port 3000`);
  });