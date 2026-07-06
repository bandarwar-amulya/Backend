const fs=require("fs");
fs.readFile("starter.txt","utf-8",(err,filename)=>{
    if(err){
        console.log("error reading starter.txt:",err);
        return;
    }
    fs.readFile(`${filename}.txt`,"utf-8",(err,inputdata)=>{
if(err){
            console.log("error reading inp file:",err);
            return;
}
fs.readFile("append.txt","utf-8",(err,appendata)=>{
    if(err){
        console.log("error reading append.txt:",err);
        return;
    }
    const finalcontent=`${inputdata} ${appendata} Date & Time: ${new Date().toLocaleString()}`;
    fs.writeFile("output.txt",finalcontent,(err)=>{
        if(err){
            console.log("eror writing output.txt:",err);
            return;
        }
    })
})
    })
})