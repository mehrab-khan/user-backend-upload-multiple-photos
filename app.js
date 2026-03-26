import express from 'express'
import route from './routes/route.js'
import cors from 'cors'
import connectDB from './db/connectdb.js'

const app = express()
const port = 3000
const databaseUrl = 'mongodb://localhost:27017/'

//connect database
connectDB(databaseUrl)

//bodyParser init
app.use(express.json())

//to serve images
app.use('/uploads',express.static('uploads'))

//cors start
app.use(cors())

//route
app.use('/api',route)

//start app listening
app.listen(port, ()=>{
    console.log("Server is running...")
})