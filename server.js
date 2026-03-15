const net = require ('node:net') ; 

const server = net.createServer () ; 
const port = 6700 ; 
const host = "127.0.0.1" ; 

server.on ("connection" , (socket) => {
  socket.on ("data", (data) => {
    const reqData = data.toString() ; 
    // console .log("Got ur data") ; 
    socket.write ("res : " + reqData) ; 
  }) ; 

  socket .on ("end" , () => {
    console. log ("Client Disconnected !") ; 
  })
}) ;

server .listen (port, host, () => {
  console .log (`Server running at ${host} : ${port}`) ; 
})

