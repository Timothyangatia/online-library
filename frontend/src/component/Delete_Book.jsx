import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';

export default function DeleteBook() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [book, setBook] = useState({});

  useEffect(() => {
    axios.get(`http://localhost:5000/getbook/${id}`)
      .then(res => setBook(res.data))
      .catch(err => console.error(err));
  }, [id]);

  const onDelete = () => {
    axios.post(`http://localhost:5000/deleteBook/${id}`)
      .then(res => {
        console.log(res.data);
        navigate('/DisplayBooksF1');
      })
      .catch(err => console.error(err));
  };

  return (
    <div>
      <h3>Delete Book</h3>
      <p>Are you sure you want to delete this book?</p>
      <p>Title: {book.booktitle}</p>
      <p>Author: {book.author}</p>
      <button onClick={onDelete} className="btn btn-danger">Delete</button>
      <button onClick={() => navigate('/DisplayBooksF1')} className="btn btn-secondary">Cancel</button>
    </div>
  );
}