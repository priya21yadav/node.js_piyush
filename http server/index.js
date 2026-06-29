const http = require("http");
const fs = require("fs");
const url = reqire("url ")

const myServer = http.createServer((req, res) => {
  if (req.url==='/favicon.ico') return res.end();
  const log = `${Date.now()}:  ${req.url} New Req Received\n`;
  const myUrl=url.parse(req.url);
  fs.appendFile("log.txt", log, (err, data) => {
    // res.end("Hello from Server Again");
    switch(req.url){
      case'/':res.end("homepage");
      break;
      case'/about':res.end("i am piyush garg");
      break;
      default:
        res.end("404 not found");
        }

  })
  // console.log(req.headers);
  // res.end("hello from Server");

});

myServer.listen(8000, () => console.log("Server Started !")); 