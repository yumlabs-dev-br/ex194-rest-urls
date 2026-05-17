const express = require('express');
const app = express();
app.use(express.json());

const products = [
  { id: 1, name: 'Notebook', price: 2999.90 },
  { id: 2, name: 'Mouse',    price:   49.90 },
];
let nextId = 3;

// BUG: URLs com verbos — viola princípios REST
// Renomear para: GET /products, POST /products, GET /products/:id, DELETE /products/:id
app.get('/getAllProducts', (req, res) => res.json(products));

app.post('/createProduct', (req, res) => {
  const p = { id: nextId++, ...req.body };
  products.push(p);
  res.status(201).json(p);
});

app.get('/getProductById/:id', (req, res) => {
  const p = products.find(x => x.id === Number(req.params.id));
  if (!p) return res.status(404).json({ error: 'Not found' });
  res.json(p);
});

app.post('/deleteProduct/:id', (req, res) => {
  const idx = products.findIndex(x => x.id === Number(req.params.id));
  if (idx !== -1) products.splice(idx, 1);
  res.json({ deleted: true }); // também deveria ser 204
});

app.listen(3000);
