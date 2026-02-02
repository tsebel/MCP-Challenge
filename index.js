const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

const books = [
  { id: 1, title: 'The Hobbit', author: 'J.R.R. Tolkien' },
  { id: 2, title: '1984', author: 'George Orwell' },
  { id: 3, title: 'Clean Code', author: 'Robert C. Martin' }
];

app.get('/books', (req, res) => {
  res.json(books);
});

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
