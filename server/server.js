import express from 'express'
import cors from 'cors'
import connectdb from './config/db.js'
import dotenv from 'dotenv'

dotenv.config()

const app = express()

app.use(cors())
app.use(express.json())

app.get('./',(req,res)=>{
    res.send('Api is running')
})

connectdb()

app.listen(5000,()=>{
    console.log("Server is running on port 5000")
})