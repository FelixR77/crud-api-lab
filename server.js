const dotenv = require('dotenv');
dotenv.config();
const express = require('express');
const app = express();

const mongoose = require('mongoose');

const Book = require('./models/books.js');

mongoose.connect(process.env.MONGODB_URI);

mongoose.connection.on('connected', () => {
  console.log(`Connected to MongoDB ${mongoose.connection.name}.`);
});

app.use(express.json());

// CREATE - POST - /books
app.post('/books', async (req, res) => {
  const createdBook = await Book.create(req.body);
  res.json(createdBook)
});

// READ - GET - /books
app.get('/books', async (req, res) => {
	// Add a message to test the route
	const foundBooks = await Book.find();
    res.json(foundBooks);
});

app.delete('/books/:bookId', async (req, res) => {
	// Add a message to test the route
	const deletedBook = await Book.findByIdAndDelete(req.params.bookId);
    res.json(deletedBook);
});

// UPDATE - PUT - /book/:bookId
app.put('/books/:bookId', async (req, res) => {
    const updatedBook = await Book.findByIdAndUpdate(
	    req.params.bookId, 
	    req.body,
	    {new: true} // gives an updated resources rather than the original
    );
});

app.listen(3000, () => {
  console.log('The express app is ready!');
});
