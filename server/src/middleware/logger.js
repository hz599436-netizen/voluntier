const morgan = require('morgan');
const fs = require('fs');
const path = require('path');

const logStream = fs.createWriteStream(
  path.join(__dirname, '..', '..', 'server.log'),
  { flags: 'a' }
);

const consoleLogger = morgan('dev');
const fileLogger = morgan('combined', { stream: logStream });

module.exports = { consoleLogger, fileLogger };
