import { books } from "../controllers/book.controller.js";

export const createId = (req, res, next) => {
  const id = books.length + 1;
  req.body.id = id;
  console.log(id, typeof id, req.body);

  next();
};
