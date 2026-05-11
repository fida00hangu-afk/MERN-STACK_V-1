import express from 'express'
import dotenv from 'dotenv'
import mongoose from 'mongoose'
import bookRoutes from './routes/book.routes.js'
import userRoutes from './routes/user.routes.js'
import cors from 'cors'
dotenv.config()

const app = express()

app.use(cors());


const PORT = process.env.PORT || 3000
const DATABASE = process.env.MONGODB_URI

//conected databse 
try {
    await mongoose.connect(DATABASE)
    console.log("connected to data base");
} catch (error) {
    console.log(error, "errror in connection of mongodb atlas");

}

//routes
app.use(express.json())
app.use('/book', bookRoutes);
app.use('/user', userRoutes)



app.listen(PORT, (req, res) => {
    console.log(`server is running on PORT ${PORT} SUMAYYA`)
})