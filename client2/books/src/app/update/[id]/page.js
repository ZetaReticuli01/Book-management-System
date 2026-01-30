"use client";

import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import axios from "axios";
import styles from "../../page.module.css";
import Link from "next/link";

const Update = () => {
  const [book, setBook] = useState({
    title: "",
    desc: "",
    price: null,
    cover: "",
  });
  const [error, setError] = useState(false);
  const router = useRouter();
  const { id } = useParams(); // Get the bookId from URL params

  // Fetch the book details based on the bookId
  useEffect(() => {
    const fetchBook = async () => {
      try {
        const res = await axios.get(`http://localhost:8800/books/${id}`);
        setBook(res.data);
      } catch (err) {
        console.log("Error fetching book details:", err);
        setError(true);
      }
    }

    if (id) {
      fetchBook()
    }
  }, [id])

  // Handle input change
  const handleChange = (e) => {
    setBook((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  // Handle update submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.put(`http://localhost:8800/books/${id}`, book);
      router.push("/"); // Navigate to the homepage after successful update
    } catch (err) {
      console.log("Error during book update:", err.response ? err.response.data : err.message);
      setError(true);
    }
  }

  return (
    <div className={styles.form}>
      <h1>Update Book</h1>
      <input
        className={styles.i1}
        type="text"
        name="title"
        value={book.title}
        onChange={handleChange}
        placeholder="Title"
      />
      <input
        className={styles.i1}
        type="text"
        name="desc"
        value={book.desc}
        onChange={handleChange}
        placeholder="Description"
      />
      <input
        className={styles.i1}
        type="number"
        name="price"
        value={book.price}
        onChange={handleChange}
        placeholder="Price"
      />
      <input
        className={styles.i1}
        type="file"
        name="cover"
        value={book.cover}
        onChange={handleChange}
        placeholder="Cover URL"
      />
      <button onClick={handleSubmit} className={styles.formUpdate}>
        Update Book
      </button>
      {error && <p>Something went wrong! Please try again.</p>}
      <Link href="/">See all books</Link>
    </div>
  );
};

export default Update;
