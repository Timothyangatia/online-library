import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

export default function FncDisplayBooks() {
  const [books, setBooks] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:5000/allbooks')
      .then(res => setBooks(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div>
      <h3>All Books</h3>
      <table className="table table-striped">
        <thead>
          <tr>
            <th>Title</th>
            <th>Author</th>
            <th>Topic</th>
            <th>Format</th>
            <th>Pub Year</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {books.map(book => (
            <tr key={book._id}>
              <td>{book.booktitle}</td>
              <td>{book.author}</td>
              <td>{book.Topic}</td>
              <td>{book.formate}</td>
              <td>{book.PubYear}</td>
              <td>
                <Link to={`/edit/${book._id}`} className="btn btn-primary">Edit</Link>
                <Link to={`/Delete/${book._id}`} className="btn btn-danger">Delete</Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}