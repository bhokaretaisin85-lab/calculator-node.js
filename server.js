const http = require('http');
const { requestHandler } = require('./requestHandler');

const server = http.createServer(requestHandler);

server.listen(3000, () => {
  console.log('Calculator chal raha hai!');
  console.log('Kholo: http://localhost:3000');
});