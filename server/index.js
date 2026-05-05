import express from 'express'
import 'dotenv/config'
import urlRoutes from './routes/urlRoutes.js'
import connectDB from './config/db.js'

const app = express()
const PORT = process.env.PORT || 5000

app.use(express.json())
app.use('/api', urlRoutes)

connectDB()
.then(()=>{
    app.listen(PORT,()=>{
        console.log(`The server is running on port ${PORT}`)
    })
})
.catch((error)=>{
    console.log("Error Connecting to db.js")
})
