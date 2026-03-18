const express = require('express');
const client = require('prom-client');

const app = express();

client.collectDefaultMetrics();

app.get('/', (req, res) => {
  res.send("Hello from Docker 🚀");
});

app.get('/metrics', async (req, res) => {
  res.set('Content-Type', client.register.contentType);
  res.end(await client.register.metrics());
});

app.listen(3000, () => {
  console.log("App running on port 3000");
});