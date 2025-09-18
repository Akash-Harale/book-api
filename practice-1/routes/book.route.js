import express from "express";
import {
  getAllBooks,
  getBookById,
  postBook,
} from "../controllers/book.controller.js";
import { createId } from "../middlewares/createId.middleware.js";

export const router = express.Router();

// create
router.post("/", createId, postBook);

// read
router.get("/", getAllBooks);
router.get("/:id", getBookById);

// update

// delete
