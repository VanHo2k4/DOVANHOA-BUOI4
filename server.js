const express = require('express');
const app = express();
const port = 3000;

// Sample products data
const products = [
  { id: 1, title: 'Laptop', price: 1000, slug: 'laptop' },
  { id: 2, title: 'Mouse', price: 20, slug: 'mouse' },
  { id: 3, title: 'Keyboard', price: 50, slug: 'keyboard' },
  { id: 4, title: 'Monitor', price: 200, slug: 'monitor' },
  { id: 5, title: 'Headphones', price: 100, slug: 'headphones' }
];

// GET /products with query parameters
app.get('/products', (req, res) => {
  let filtered = products;

  // Filter by title (includes)
  if (req.query.title) {
    filtered = filtered.filter(p => p.title.toLowerCase().includes(req.query.title.toLowerCase()));
  }

  // Filter by maxPrice
  if (req.query.maxPrice) {
    const maxPrice = parseFloat(req.query.maxPrice);
    filtered = filtered.filter(p => p.price <= maxPrice);
  }

  // Filter by minPrice
  if (req.query.minPrice) {
    const minPrice = parseFloat(req.query.minPrice);
    filtered = filtered.filter(p => p.price >= minPrice);
  }

  // Filter by slug (equal)
  if (req.query.slug) {
    filtered = filtered.filter(p => p.slug === req.query.slug);
  }

  res.json(filtered);
});

// GET /products/:id
app.get('/products/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const product = products.find(p => p.id === id);
  if (product) {
    res.json(product);
  } else {
    res.status(404).json({ error: 'Product not found' });
  }
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});