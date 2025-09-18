import express from "express";
import { router as bookRouter } from "./routes/book.route.js";

const app = express();

app.use(express.json());
app.use("/books", bookRouter);

// if no routes match
app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

app.listen(3000, () => {
  console.log(`server is running on port 3000`);
});
