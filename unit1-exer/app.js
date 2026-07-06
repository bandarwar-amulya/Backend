const readline=require("readline")
const rl=readline.createInterface({
    input:process.stdin,
    output:process.stdout
})
rl.question("what is your name",(name)=>{
    console.log(`my name is:${name}`);
    rl.close();
})
rl.on("close",()=>{
    console.log("program closed");
    process.exit(0)
})