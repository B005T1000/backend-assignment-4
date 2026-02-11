const request = require('supertest');
const express = require('express');

// Import the server and books array
const app = require('../server');

// Helper to reset books array for each test
let books;
beforeEach(() => {
  books = [
    {
      id: 1,
      title: 'The Great Gatsby',
      author: 'F. Scott Fitzgerald',
      genre: 'Fiction',
      copiesAvailable: 5
    },
    {
      id: 2,
      title: 'To Kill a Mockingbird',
      author: 'Harper Lee',
      genre: 'Fiction',
      copiesAvailable: 3
    },
    {
      id: 3,
      title: '1984',
      author: 'George Orwell',
      genre: 'Dystopian Fiction',
      copiesAvailable: 7
    }
  ];
});

describe('Books API', () => {
  it('GET /api/books returns all books', async () => {
    const res = await request(app).get('/api/books');
    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body.length).toBe(3);
  });

  it('GET /api/books/:id returns a specific book', async () => {
    const res = await request(app).get('/api/books/1');
    expect(res.statusCode).toBe(200);
    expect(res.body.title).toBe('The Great Gatsby');
  });

  it('GET /api/books/:id returns 404 for invalid id', async () => {
    const res = await request(app).get('/api/books/999');
    expect(res.statusCode).toBe(404);
    expect(res.body.error).toBe('Book not found');
  });

  it('POST /api/books creates a new book', async () => {
    const newBook = {
      title: 'New Book',
      author: 'New Author',
      genre: 'New Genre',
      copiesAvailable: 10
    };
    const res = await request(app).post('/api/books').send(newBook);
    expect(res.statusCode).toBe(201);
    expect(res.body.title).toBe('New Book');
  });

  it('PUT /api/books/:id updates a book', async () => {
    const res = await request(app).put('/api/books/1').send({ title: 'Updated Title' });
    expect(res.statusCode).toBe(200);
    expect(res.body.title).toBe('Updated Title');
  });

  it('PUT /api/books/:id returns 404 for invalid id', async () => {
    const res = await request(app).put('/api/books/999').send({ title: 'Updated Title' });
    expect(res.statusCode).toBe(404);
    expect(res.body.error).toBe('Book not found');
  });

  it('DELETE /api/books/:id removes a book', async () => {
    const res = await request(app).delete('/api/books/1');
    expect(res.statusCode).toBe(200);
    expect(res.body.id).toBe(1);
  });

  it('DELETE /api/books/:id returns 404 for invalid id', async () => {
    const res = await request(app).delete('/api/books/999');
    expect(res.statusCode).toBe(404);
    expect(res.body.error).toBe('Book not found');
  });
});
