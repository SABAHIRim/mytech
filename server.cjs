// server.cjs
const jsonServer = require('json-server');
const path = require('path');
const jsonServer = require('json-server');


const server = jsonServer.create();
const router = jsonServer.router(path.join(__dirname, 'db.json'));
const middlewares = jsonServer.defaults();

server.use(middlewares);

// Routes personnalisées
server.use((req, res, next) => {
  if (req.url === '/api/BigBasket/GetAllCategory') {
    req.url = '/BigBasket/GetAllCategory';
  } else if (req.url === '/api/BigBasket/GetAllProducts') {
    req.url = '/BigBasket/GetAllProducts';
  }
  next();
});

server.use(router);

server.listen(3000, () => {
  console.log('JSON Server is running on http://localhost:3000');
});
