export const books = [
  {
    id: 1,
    name: "Vande Mataram",
    author: "P L Deshpande",
  },
  {
    id: 2,
    name: "Maratha",
    author: "Acharya Atre",
  },
];

export const postBook = (req, res) => {
  const { id, name, author } = req.body;
  if (!id) return res.status(400).json({ error: "problem in creating ID" });
  if (!name || !author) {
    return res.status(400).json({ error: "name and author are required " });
  }

  books.push({ id, name, author });
  res.status(201).json({ message: "Book created successfully" });
};

export const getAllBooks = (req, res) => {
  return res.status(200).json(books);
};

export const getBookById = (req, res) => {
  const id = parseInt(req.params.id);
  if (isNaN(id)) return res.status(400).json({ error: "Invalid id" });

  const bookIndex = books.findIndex((el) => el.id == id);

  if (bookIndex == -1)
    return res
      .status(404)
      .json({ message: `The book with id: ${id} does not exist` });

  res.status(200).json(books[bookIndex]);
};
