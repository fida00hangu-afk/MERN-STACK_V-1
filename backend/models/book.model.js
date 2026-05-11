import mongoose from "mongoose";

const bookSchema = new mongoose.Schema({
    name: String,
    Image: String,
    title: String,
    category: String,
    price: String
})


const Book = mongoose.model("Book", bookSchema)

export default Book