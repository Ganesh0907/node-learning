const http = require('http');

const server = http.createServer((req,res) => {
    if(req.url === '/'){
        return res.end('Welcome to Our Home Page')
    }
    if(req.url === '/about')
    {
        return res.end('Here is our short history')
    }
    res.end(`
        <h1>Oops! </h1>
        <p>We Can't Seem the page your are looking for</p>
        <a href="/">Back to Home</a>`)
})

server.listen(5000)


 