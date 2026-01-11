const express = require('express');
const { createProxyMiddleware } = require('http-proxy-middleware');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

// API Gateway routes
app.use('/api/auth', createProxyMiddleware({
  target: 'http://localhost:5001',
  changeOrigin: true,
  pathRewrite: {
    '^/api/auth': '/api/auth'
  }
}));

app.use('/api/journals', createProxyMiddleware({
  target: 'http://localhost:5003',
  changeOrigin: true,
  pathRewrite: {
    '^/api/journals': '/api/journals'
  }
}));

app.use('/api/users', createProxyMiddleware({
  target: 'http://localhost:5002',
  changeOrigin: true,
  pathRewrite: {
    '^/api/users': '/api/users'
  }
}));

app.use('/api/media', createProxyMiddleware({
  target: 'http://localhost:5004',
  changeOrigin: true,
  pathRewrite: {
    '^/api/media': '/api/media'
  }
}));

app.use('/api/ai', createProxyMiddleware({
  target: 'http://localhost:5005',
  changeOrigin: true,
  pathRewrite: {
    '^/api/ai': '/api/ai'
  }
}));

app.get('/', (req, res) => {
  res.json({ message: 'API Gateway Running', services: {
    auth: 'http://localhost:5001',
    journals: 'http://localhost:5003',
    users: 'http://localhost:5002',
    media: 'http://localhost:5004',
    ai: 'http://localhost:5005'
  }});
});

const PORT = process.env.PORT || 8000;
app.listen(PORT, () => {
  console.log(`API Gateway running on port ${PORT}`);
});