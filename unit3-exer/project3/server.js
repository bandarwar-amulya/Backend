const http=require("http");
const fs=require("fs");
const template=fs.readFileSync("./template/index.html","utf-8");
const server=http.createServer((req,res)=>{
    let content="";
  let statuscode=200;
    if(req.url==="/"||req.url==="/home"){
        content="you are in home page";
    }
    else if(req.url==="/contact"){
        content="you are in contact page";
    }
    else if(req.url==="/about"){
        content="you are in about page";
    }
    else{
        content="Error 404:page not found";
    }
    res.writeHead(statuscode,{"content-type":"text/html"});
    const html = template.replace("{{content}}", content);
    res.end(html);
})
server.listen(8000,"127.0.0.1",()=>{
    console.log("server running at http://127.0.0.1:8000")
})