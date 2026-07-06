let fs=require("fs");
const data=fs.readFileSync("files/input.txt","utf-8");
const date=`${data} Date&Time:${new Date().toLocaleDateString()}`;
fs.writeFileSync("files/output.txt",date);
console.log("Content copied successfully with timestamp!");