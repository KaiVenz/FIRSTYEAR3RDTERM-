const http = require("http")

const server = http.createServer((req,res) => {
    
    res.end("This is the working UI...")
})

server.listen(3000)

//TO RUN node server.js

// NODE 
// API 
