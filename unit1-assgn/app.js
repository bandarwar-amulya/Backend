const readline=require("readline");
const rl=readline.createInterface({
    input:process.stdin,
    output:process.stdout
})
const user=[]
rl.question("what is your name: ",(name)=>{
    user.name=name;
rl.question("what is your age: ",(age)=>{
    user.age=age;
rl.question("What is your city: ", (city) => {
    user.city = city;
  console.log(`my name is:${user.name}`)
  console.log(`my age is:${user.age}`)
  console.log(`City: ${user.city}`);
  rl.close()
  })
  })
  })