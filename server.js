const net = require ('node:net') ; 
const logger = require ('./logger') ("server"); 

const server = net.createServer () ; 
const port = 6379 ; 
const host = "127.0.0.1" ; 

server.on ("connection" , (socket) => {
  socket.on ("data", (data) => {
    const reqData = data.toString() ; 
    // console .log("Got ur data") ; 

    logger.log (reqData) ; 

    // socket.write ("res : " + reqData) ; 
    socket. write ('+OK\r\n') ;
  }) ; 

  socket .on ("end" , () => {
    console. log ("Client Disconnected !") ; 
  })
}) ;

server .listen (port, host, () => {
  logger.log (`Server running at ${host} : ${port}`) ; 
})

