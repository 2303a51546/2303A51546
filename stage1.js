const http = require('http');
const logger = require('./logger');

const TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiIyMzAzYTUxNTQ2QHNydS5lZHUuaW4iLCJleHAiOjE3ODE3NjU3ODUsImlhdCI6MTc4MTc2NDg4NSwiaXNzIjoiQWZmb3JkIE1lZGljYWwgVGVjaG5vbG9naWVzIFByaXZhdGUgTGltaXRlZCIsImp0aSI6ImY0YjYzZjAwLTRhMGYtNDBhNi1iNDc3LTJjYzFjZGQ0Y2EzNSIsImxvY2FsZSI6ImVuLUlOIiwibmFtZSI6InBvbG5lbmkgc3Jpbml0aHlhIiwic3ViIjoiZjg2NWViM2QtOWY0My00N2YxLTg3ZGQtMmI0MzQzY2VkYmYzIn0sImVtYWlsIjoiMjMwM2E1MTU0NkBzcnUuZWR1LmluIiwibmFtZSI6InBvbG5lbmkgc3Jpbml0aHlhIiwicm9sbE5vIjoiMjMwM2E1MTU0NiIsImFjY2Vzc0NvZGUiOiJiRHJlQXEiLCJjbGllbnRJRCI6ImY4NjVlYjNkLTlmNDMtNDdmMS04N2RkLTJiNDM0M2NlZGJmMyIsImNsaWVudFNlY3JldCI6InFqQlRHc0ZaTmJSRWV0VHkifQ.xETxkjNTavk328NRVK4P8yAZ0WXEM7K7UGciJM6ADJk";

const WEIGHTS = {
  Placement: 3,
  Result: 2,
  Event: 1
};

function fetchNotifications() {
  return new Promise((resolve, reject) => {
    logger('fetchNotifications', 'API Call', 'started');

    const options = {
      hostname: '4.224.186.213',
      path: '/evaluation-service/notifications',
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${TOKEN}`
      }
    };

    http.get(options, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        const parsed = JSON.parse(data);
        logger('fetchNotifications', 'API Response', parsed);
        resolve(parsed.notifications);
      });
    }).on('error', (err) => {
      logger('fetchNotifications', 'API Error', err.message);
      reject(err);
    });
  });
}

function getTopNotifications(notifications, n = 10) {
  logger('getTopNotifications', notifications.length, 'sorting started');

  const sorted = notifications.sort((a, b) => {
    const weightDiff = WEIGHTS[b.Type] - WEIGHTS[a.Type];
    if (weightDiff !== 0) return weightDiff;
    return new Date(b.Timestamp) - new Date(a.Timestamp);
  });

  const top = sorted.slice(0, n);
  logger('getTopNotifications', n, top);
  return top;
}

async function main() {
  logger('main', 'start', 'running');

  const notifications = await fetchNotifications();
  const top10 = getTopNotifications(notifications, 10);

  console.log('\n✅ Top 10 Priority Notifications:\n');
  top10.forEach((n, i) => {
    console.log(`${i + 1}. [${n.Type}] ${n.Message} - ${n.Timestamp}`);
  });

  logger('main', 'end', top10);
}

main();