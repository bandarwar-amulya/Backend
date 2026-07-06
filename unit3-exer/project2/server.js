const http=require("http");
const fs=require("fs");
const server=http.createServer((req,res)=>{
    fs.readFile("./template/index.html","utf-8",(err,data)=>{
        if(err){
            res.writeHead(500,{"content-type":"text/pain"});
            res.end("error loading file");
            return;
        }
        res.writeHead(300,{"content-type":"text/html"});
        res.end(data);
    })
})
server.listen(8001,()=>{
    console.log("server running at http://127.0.0.1:8001")
})