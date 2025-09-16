const { parse } = require("dotenv");
const { books } = require("../models/books.model");

const getAllBooks = (req, res) => {
  res.json(books);
};

const getBookById = (req, res) => {
  const id = parseInt(req.params.id);

  if (isNaN(id)) return res.status(400).json({ error: "Invalid book ID" });

  const book = books.find((el) => el.id == id);

  if (!book)
    return res.status(400).json({ error: `Book with id: ${id} not found` });

  res.status(200).json(book);
};

const postBook = (req, res) => {
  const { title, author, price, id } = req.body;

  if (!title || !author || !price)
    return res
      .status(400)
      .json({ error: "Title, author and price are required" });

  books.push({ id, title, author, price });
  res.status(201).json({ message: "Book added successfully" });
};

const putBook = (req, res) => {
  if (!req.params.id)
    return res.status(400).json({ error: "Book ID is required in params" });

  const id = parseInt(req.params.id);
  const { title, author, price } = req.body;
  if (isNaN(id)) return res.status(400).json({ error: "Invalid book ID" });
  const bookIndex = books.findIndex((el) => el.id === id);

  if (bookIndex === -1)
    return res.status(400).json({ error: `Book with id: ${id} not found` });

  if (!title || !author || !price) {
    return res
      .status(400)
      .json({ error: "Title, author and price are required" });
  }
  books[bookIndex] = { id, title, author, price };
  res.status(200).json({ message: "Book updated successfully" });
};

const patchBook = (req, res) => {
  const id = parseInt(req.params.id);
  if (isNaN(id)) return res.status(400).json({ error: "Invalid book ID" });

  const bookIndex = books.findIndex((el) => el.id === id);

  if (bookIndex === -1)
    return res.status(400).json({ error: `Book with id: ${id} not found` });

  const { title, author, price } = req.body;

  if (!title && !author && !price) {
    return res
      .status(400)
      .json({ error: "At least one of title, author or price is required" });
  }

  const updatedBook = { ...books[bookIndex] };

  if (title) updatedBook.title = title;
  if (author) updatedBook.author = author;
  if (price) updatedBook.price = price;

  books[bookIndex] = updatedBook;

  res.status(200).json({ message: "Book updated successfully" });
};

const deleteBook = (req, res) => {
  const id = parseInt(req.params.id);
  // chceking if id is not a number
  if (isNaN(id)) return res.status(400).json({ error: "Invalid book ID" });
  const bookIndex = books.findIndex((el) => el.id === id);

  if (bookIndex === -1)
    return res.status(400).json({ error: `Book with id: ${id} not found` });

  // deleting book
  books.splice(bookIndex, 1);
  // send response
  res.status(200).json({ message: "Book deleted successfully" });
};

module.exports = {
  getAllBooks,
  getBookById,
  postBook,
  putBook,
  patchBook,
  deleteBook,
};
