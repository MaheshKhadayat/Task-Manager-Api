const http = require('http');

httpserver = http.createServer((req,res)=>{
    res.end('hello world')
});

httpserver = http.createServer((req,res)=>{
    if(req.url == '/'){
        res.end('home page')
    }else if(req.url == '/about'){
        res.end('about page');
    }
    

});

httpserver.listen(3000,()=>{
    console.log('server running on 3000 ports')
})

