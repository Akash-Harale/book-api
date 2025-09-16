const express = require("express");
const dotenv = require("dotenv");
const { bookRouter } = require("./routes/book.routes");
dotenv.config();

const port = process.env.PORT || 3000;

const app = express();
app.use(express.json());

app.use("/books", bookRouter);

// if no route matches
app.use((req, res, next) => {
  res.status(404).json({ error: "Route not found" });
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
