const fs = require('fs');

function logger(functionName, input, output) {
  const logEntry = {
    timestamp: new Date().toISOString(),
    function: functionName,
    input: input,
    output: output
  };
  console.log("[LOG]", JSON.stringify(logEntry));
  fs.appendFileSync('app.log', JSON.stringify(logEntry) + '\n');
}

module.exports = logger;