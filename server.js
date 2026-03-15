const net = require ('node:net') ; 
const { parseCommand, executeCommand } = require('./core');
const logger = require ('./logger') ("server"); 


const server = net.createServer () ; 
const port = 6379 ; 
const host = "127.0.0.1" ; 

server.on ("connection" , (socket) => {
  socket.on ("data", (data) => {

    let response ; 

    try {
      logger .log (data) ; 
      const { command, args } = parseCommand (data) ; 
      // logger .log (command) ; 
      // logger .log (args) ; 
      response = executeCommand (command, args) ; 

      logger.log (response) ; 

    } catch (err) {
      logger .error (err) ; 
      response = "-ERR unknown command\r\n" ; 
    }

    
    // const reqData = data.toString() ; 
    // // console .log("Got ur data") ; 

    // logger.log (reqData) ; 

    // socket.write ("res : " + reqData) ; 
    socket. write (response) ;
  }) ; 

  socket .on ("end" , () => {
    console. log ("Client Disconnected !") ; 
  })
}) ;

server .listen (port, host, () => {
  logger.log (`Server running at ${host} : ${port}`) ; 
})

