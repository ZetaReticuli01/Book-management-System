"use client"
import React,{useState} from 'react';
import { useRouter } from 'next/navigation';
import axios from 'axios';
import styles from "../page.module.css"

const Add = () => {
    const [book,setBook]=useState({
        title:"",
        desc:"",
        price:null,
        cover:""
    });
    const router = useRouter(); 
    const handleChange=(e)=>{
        setBook(prev=>({...prev,[e.target.name]:e.target.value}))
        console.log(book)
    }

    const handleClick=async e=>{
        e.preventDefault()
        try{
            await axios.post("http://localhost:8800/books",book)
            router.push("/")
        }
        catch(err){
            console.log(err)
        }
    }

  return (
    <div className="form">
      <h1>Add a Book</h1>
      <input type="text" placeholder='title' className={styles.i1}  onChange={handleChange} name="title"></input>
      <input type="text" placeholder='desc' className={styles.i1} onChange={handleChange} name="desc"></input>
      <input type="number" placeholder='price' className={styles.i1} onChange={handleChange} name="price"></input>
      <input type="text" placeholder='cover' className={styles.i1} onChange={handleChange} name="cover"></input>

      <button className={styles.formAdd}onClick={handleClick}>Add</button>
    </div>
  );
};

export default Add;
