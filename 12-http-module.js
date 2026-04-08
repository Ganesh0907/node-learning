const http = require('http');

const server = http.createServer((req,res) => {
    
    res.write('Welcome to our home page,Ganesh is a developer')
    res.write('Ganesh is a MERN Stack Developer')
    res.end()
})

server.listen(5000)


 