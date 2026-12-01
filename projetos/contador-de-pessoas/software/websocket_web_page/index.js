const express = require('express');
const http = require('http');
const WebSocket = require('ws');

const app = express();
const server = http.createServer(app);
const port = process.env.PORT || 4000;

const wss = new WebSocket.Server({ server });

app.use(express.static('public'));

let dados = '0,0,Segunda - 00:00,0';

wss.on('connection', ws => {
  console.log('Nova conexão');
  ws.send(dados);

  ws.on('message', message => {
    dados = message.toString();
  });

  // A cada 100 ms verifica o socket e reenvia os dados se o buffer estiver livre
  const timer = setInterval(() => {
    if (ws.readyState === WebSocket.OPEN && ws.bufferedAmount === 0) {
      ws.send(dados);
    }
  }, 100);

  ws.on('close', () => {
    clearInterval(timer);
  });
});

server.listen(port, () => {
  console.log(`listening on port ${port}`);
});
