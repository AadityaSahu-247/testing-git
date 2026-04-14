 require('dotenv').config()
 const express = require('express')
const app = express()
const port = 4000

const githubData = { "login":"aaditya"}

app.get('/', (req, res) => {
  res.send('<h2>Hello </h2>')
})

app.get('/twitter',(req,res) =>{
      res.send('aadityasahu211@')
})

app.get('/bc',(req,res) =>{
      res.send('bsdk')
})

app.get('/github',(req,res)=>{res.json(githubData)})


app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${port}`)
})  