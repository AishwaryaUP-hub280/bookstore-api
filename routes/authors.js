const express = require("express");
const router = express.Router();

// Sample data
let authors = [
  { id: 1, name: "J.K. Rowling" },
  { id: 2, name: "J.R.R. Tolkien" }
];

// GET all authors
router.get("/", (req, res) => {
  res.json(authors);
});

// GET single author
router.get("/:id", (req, res) => {
  const author = authors.find(a => a.id == req.params.id);
  if (!author) return res.status(404).send("Author not found");
  res.json(author);
});

// POST add author
router.post("/", (req, res) => {
  const newAuthor = {
    id: authors.length + 1,
    name: req.body.name
  };
  authors.push(newAuthor);
  res.status(201).json(newAuthor);
});

// PUT update author
router.put("/:id", (req, res) => {
  const author = authors.find(a => a.id == req.params.id);
  if (!author) return res.status(404).send("Author not found");

  author.name = req.body.name || author.name;
  res.json(author);
});

// DELETE author
router.delete("/:id", (req, res) => {
  authors = authors.filter(a => a.id != req.params.id);
  res.send("Author deleted");
});

module.exports = router;