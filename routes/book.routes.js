const express = require("express");
const {
  getAllBooks,
  getBookById,
  postBook,
  putBook,
  patchBook,
  deleteBook,
} = require("../controllers/book.controller");
const { assignId } = require("../middlewares/assignId");

const router = express.Router();

// CREATE
router.post("/post", assignId, postBook);

// READ
router.get("/", getAllBooks);
router.get("/:id", getBookById);

// UPDATE
router.put("/:id", putBook);
router.patch("/:id", patchBook);

// DELETE
router.delete("/:id", deleteBook);

module.exports = {
  bookRouter: router,
};
