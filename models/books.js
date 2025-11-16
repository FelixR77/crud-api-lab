const mongoose = require('mongoose');

const bookSchema = mongoose.Schema({
  name: String,
  genre: String,
  Author: String,
});

const Book = mongoose.model('Book', bookSchema);

module.exports = Book;
