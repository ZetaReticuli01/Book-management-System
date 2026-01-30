"use client";

import React, { useState, useEffect } from "react";
import axios from "axios";
import Link from "next/link";
import styles from "./page.module.css";

const Books = () => {
  const [books, setBooks] = useState([]);

  useEffect(() => {
    const fetchAllBooks = async () => {
      try {
        const res = await axios.get("http://localhost:8800/books");

        // SAFETY: ensure books is always an array
        if (Array.isArray(res.data)) {
          setBooks(res.data);
        } else if (Array.isArray(res.data.data)) {
          setBooks(res.data.data);
        } else if (Array.isArray(res.data.books)) {
          setBooks(res.data.books);
        } else {
          setBooks([]);
        }
      } catch (err) {
        console.log(err);
        setBooks([]);
      }
    };

    fetchAllBooks();
  }, []);

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:8800/books/${id}`);
      setBooks((prevBooks) =>
        prevBooks.filter((book) => book.id !== id)
      );
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className={styles.Books}>
      <h1 className={styles.pos}>Book Shop</h1>

      <div className={styles.books}>
        {books.length === 0 ? (
          <p>No books available</p>
        ) : (
          books.map((book) => (
            <div className={styles.book} key={book.id}>
              {book.cover && (
                <img
                  src={book.cover}
                  className={styles.bookImage}
                  alt="Book cover"
                />
              )}

              <h2>{book.title}</h2>
              <p>{book.desc}</p>
              <span>{book.price}</span>

              <button
                className={styles.delete}
                onClick={() => handleDelete(book.id)}
              >
                Delete
              </button>

              <button className={styles.update}>
                <Link href={`/update/${book.id}`}>Update</Link>
              </button>
            </div>
          ))
        )}
      </div>

      <button>
        <Link href="/add">Add new book</Link>
      </button>
    </div>
  );
};

export default Books;
