const { books } = require("../models/books.model");

const assignId = (req, res, next) => {
  const id = books.length + 1;
  req.body.id = id;
  console.log(req.body);
  next();
};

module.exports = { assignId };
