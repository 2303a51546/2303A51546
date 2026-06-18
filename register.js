const http = require('http');

const data = JSON.stringify({
  email: "2303A51546@sru.edu.in",
  name: "Polneni Srinithya",
  mobileNo: "9652294627",
  githubUsername: "2303a51546",
  rollNo: "2303A51546",
  accessCode: "bDreAq"
});

const options = {
  hostname: '4.224.186.213',
  path: '/evaluation-service/register',
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Content-Length': data.length
  }
};

const req = http.request(options, (res) => {
  let body = '';
  res.on('data', chunk => body += chunk);
  res.on('end', () => {
    console.log('Response:', body);
  });
});

req.write(data);
req.end();