const express = require('express');

const server = express()
const port = 3000;
const hostname = "0.0.0.0" ;


server.listen(port, hostname, () => {
  console.log(`Server is running on ${hostname}:${port}`);
});
