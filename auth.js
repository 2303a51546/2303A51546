const http = require('http');

const data = JSON.stringify({
  email: "2303a51546@sru.edu.in",
  name: "polneni srinithya",
  rollNo: "2303a51546",
  accessCode: "bDreAq",
  clientID: "f865eb3d-9f43-47f1-87dd-2b4343cedbf3",
  clientSecret: "qjBTGsFZNbREetTy"
});

const options = {
  hostname: '4.224.186.213',
  path: '/evaluation-service/auth',
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Content-Length': Buffer.byteLength(data)
  }
};

const req = http.request(options, (res) => {
  let body = '';
  res.on('data', chunk => body += chunk);
  res.on('end', () => {
    console.log('Response:', body);
  });
});

req.on('error', (e) => {
  console.error('Error:', e.message);
});

req.write(data);
req.end();