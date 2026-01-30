import express from "express";
import mysql from "mysql";
import cors from "cors";

const app = express();

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "Ashuzeta9060@",
  database: "test",
});

app.use(cors());
app.use(express.json());

// Test route
app.get("/", (req, res) => {
  res.json("Backend running");
});

// GET all books
app.get("/books", (req, res) => {
  const q = "SELECT * FROM books";
  db.query(q, (err, data) => {
    if (err) return res.status(500).json(err);
    return res.json(data);
  });
});

// GET book by ID (IMPORTANT)
app.get("/books/:id", (req, res) => {
  const q = "SELECT * FROM books WHERE id=?";
  db.query(q, [req.params.id], (err, data) => {
    if (err) return res.status(500).json(err);
    return res.json(data[0]);
  });
});

// ADD book
app.post("/books", (req, res) => {
  const q =
    "INSERT INTO books (`title`,`description`,`price`,`cover`) VALUES (?)";

  const values = [
    req.body.title,
    req.body.description,
    Number(req.body.price),
    req.body.cover,
  ];

  db.query(q, [values], (err, data) => {
    if (err) return res.status(500).json(err);
    return res.json({ success: true });
  });
});

// DELETE book
app.delete("/books/:id", (req, res) => {
  const q = "DELETE FROM books WHERE id=?";
  db.query(q, [req.params.id], (err) => {
    if (err) return res.status(500).json(err);
    return res.json({ success: true });
  });
});

// UPDATE book
app.put("/books/:id", (req, res) => {
  const q =
    "UPDATE books SET `title`=?, `description`=?, `price`=?, `cover`=? WHERE id=?";

  const values = [
    req.body.title,
    req.body.description,
    Number(req.body.price),
    req.body.cover,
    req.params.id,
  ];

  db.query(q, values, (err) => {
    if (err) return res.status(500).json(err);
    return res.json({ success: true });
  });
});

app.listen(8800, () => {
  console.log("Backend running on port 8800");
});
