const express = require("express");
const cors = require("cors");
const db = require("./config/db.js");

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.status(200).send("Online Book Store backend is working!");
});

app.get("/books", (req, res) => {
  const sql = "SELECT * FROM books";

  db.query(sql, (error, results) => {
    if (error) {
      console.error("Error retrieving books:", error.message);

      return res.status(500).json({
        message: "Unable to retrieve book records.",
        status: "failure",
      });
    }

    return res.status(200).json({
      message: "Book records retrieved successfully!",
      status: "success",
      data: results,
    });
  });
});

app.post("/books", (req, res) => {
  const {
    book_acc_no,
    book_title,
    book_writer,
    book_type,
    price,
    edition,
    publisher,
  } = req.body;

  const cleanPrice = String(price ?? "").trim();

  if (
    !book_acc_no?.trim() ||
    !book_title?.trim() ||
    !book_writer?.trim() ||
    !book_type?.trim() ||
    !cleanPrice ||
    !edition?.trim() ||
    !publisher?.trim()
  ) {
    return res.status(400).json({
      message: "Please fill in all required fields.",
      status: "failure",
    });
  }

  if (
    book_acc_no.trim().length > 30 ||
    book_title.trim().length > 255 ||
    book_writer.trim().length > 100 ||
    book_type.trim().length > 100 ||
    edition.trim().length > 50 ||
    publisher.trim().length > 150
  ) {
    return res.status(400).json({
      message: "One or more fields exceed the maximum allowed length.",
      status: "failure",
    });
  }

  if (!/^\d+(\.\d{1,2})?$/.test(cleanPrice) || Number(cleanPrice) > 99999999.99) {
    return res.status(400).json({
      message: "Please enter a valid price with up to two decimal places.",
      status: "failure",
    });
  }

  const sql = `
    INSERT INTO books
    (book_acc_no, book_title, book_writer, book_type, price, edition, publisher)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `;

  const params = [
    book_acc_no.trim(),
    book_title.trim(),
    book_writer.trim(),
    book_type.trim(),
    Number(cleanPrice),
    edition.trim(),
    publisher.trim(),
  ];

  db.query(sql, params, (error, result) => {
    if (error) {
      console.error("Error adding book:", error.message);

      if (error.code === "ER_DUP_ENTRY") {
        return res.status(409).json({
          message: "This book accession number already exists.",
          status: "failure",
        });
      }

      return res.status(500).json({
        message: "Unable to add book. Please try again later.",
        status: "failure",
      });
    }

    return res.status(201).json({
      message: "Book added successfully!",
      status: "success",
      data: result.insertId,
    });
  });
});

app.get("/books/:id", (req, res) => {
  const { id } = req.params;

  if (
    !/^[1-9]\d*$/.test(id) ||
    Number(id) > 2147483647
  ) {
    return res.status(400).json({
      message: "Please provide a valid book ID.",
      status: "failure",
    });
  }

  const sql = "SELECT * FROM books WHERE id = ?";

  db.query(sql, [id], (error, results) => {
    if (error) {
      console.error("Error fetching book:", error.message);

      return res.status(500).json({
        message: "Unable to retrieve book details.",
        status: "failure",
      });
    }

    if (results.length === 0) {
      return res.status(404).json({
        message: "Book record not found.",
        status: "failure",
      });
    }

    return res.status(200).json({
      message: "Book details retrieved successfully!",
      status: "success",
      data: results[0],
    });
  });
});

app.put("/books/:id", (req, res) => {
  const { id } = req.params;

  if (
    !/^[1-9]\d*$/.test(id) ||
    Number(id) > 2147483647
  ) {
    return res.status(400).json({
      message: "Please provide a valid book ID.",
      status: "failure",
    });
  }

  const {
    book_acc_no,
    book_title,
    book_writer,
    book_type,
    price,
    edition,
    publisher,
  } = req.body;

  const cleanPrice = String(price ?? "").trim();

  if (
    !book_acc_no?.trim() ||
    !book_title?.trim() ||
    !book_writer?.trim() ||
    !book_type?.trim() ||
    !cleanPrice ||
    !edition?.trim() ||
    !publisher?.trim()
  ) {
    return res.status(400).json({
      message: "Please fill in all required fields.",
      status: "failure",
    });
  }

  if (
    book_acc_no.trim().length > 30 ||
    book_title.trim().length > 255 ||
    book_writer.trim().length > 100 ||
    book_type.trim().length > 100 ||
    edition.trim().length > 50 ||
    publisher.trim().length > 150
  ) {
    return res.status(400).json({
      message: "One or more fields exceed the maximum allowed length.",
      status: "failure",
    });
  }

  if (!/^\d+(\.\d{1,2})?$/.test(cleanPrice) || Number(cleanPrice) > 99999999.99) {
    return res.status(400).json({
      message: "Please enter a valid price with up to two decimal places.",
      status: "failure",
    });
  }

  const sql = `
    UPDATE books SET
    book_acc_no = ?,
    book_title = ?,
    book_writer = ?,
    book_type = ?,
    price = ?,
    edition = ?,
    publisher = ?
    WHERE id = ?
  `;

  const params = [
    book_acc_no.trim(),
    book_title.trim(),
    book_writer.trim(),
    book_type.trim(),
    Number(cleanPrice),
    edition.trim(),
    publisher.trim(),
    id,
  ];

  db.query(sql, params, (error, result) => {
    if (error) {
      console.error("Error updating book:", error.message);

      if (error.code === "ER_DUP_ENTRY") {
        return res.status(409).json({
          message: "This book accession number already exists.",
          status: "failure",
        });
      }

      return res.status(500).json({
        message: "Unable to update book. Please try again later.",
        status: "failure",
      });
    }

    if (result.affectedRows === 0) {
      db.query(
        "SELECT id FROM books WHERE id = ?",
        [id],
        (checkError, results) => {
          if (checkError) {
            console.error("Error checking book:", checkError.message);

            return res.status(500).json({
              message: "Unable to verify book record.",
              status: "failure",
            });
          }

          if (results.length === 0) {
            return res.status(404).json({
              message: "Book record not found.",
              status: "failure",
            });
          }

          return res.status(200).json({
            message: "Book details are already up to date!",
            status: "success",
          });
        }
      );

      return;
    }

    return res.status(200).json({
      message: "Book updated successfully!",
      status: "success",
    });
  });
});

app.delete("/books/:id", (req, res) => {
  const { id } = req.params;

  if (
    !/^[1-9]\d*$/.test(id) ||
    Number(id) > 2147483647
  ) {
    return res.status(400).json({
      message: "Please provide a valid book ID.",
      status: "failure",
    });
  }

  const sql = "DELETE FROM books WHERE id = ?";

  db.query(sql, [id], (error, result) => {
    if (error) {
      console.error("Error deleting book:", error.message);

      return res.status(500).json({
        message: "Unable to delete book record.",
        status: "failure",
      });
    }

    if (result.affectedRows === 0) {
      return res.status(404).json({
        message: "Book record not found.",
        status: "failure",
      });
    }

    return res.status(200).json({
      message: "Book deleted successfully!",
      status: "success",
    });
  });
});

app.use((req, res) => {
  return res.status(404).json({
    message: "The requested API endpoint does not exist.",
    status: "failure",
  });
});

app.use((error, req, res, next) => {
  if (res.headersSent) {
    return next(error);
  }

  if (error.type === "entity.parse.failed") {
    return res.status(400).json({
      message: "Invalid JSON request body.",
      status: "failure",
    });
  }

  console.error("Unexpected server error:", error.message);

  return res.status(500).json({
    message: "An unexpected server error occurred.",
    status: "failure",
  });
});

db.connect((error) => {
  if (error) {
    console.error("Database connection failed:", error.message);
    process.exit(1);
  }

  console.log("MySQL Database successfully connected!");

  app.listen(PORT, () => {
    console.log(`Server listening at port: ${PORT}`);
  });
});
