const fs = require("fs");

// fs.writeFileSync('./test.txt',"hey there");

// Async 
// fs.writeFile('./test.txt',"hello world this this ",(err)=>{});

// read
//  const result= fs.readFileSync('./contact.txt',"utf-8");
//  console.log(result)
//  console.log(fs.statSync("./test.txt"));
//  fs.mkdirSync("my-docss/a/b",{recursive:true});


//  blocking and non blocking concept

//blocking
     // console.log("1") 
    // const result =fs.readFileSync("contact.txt","utf-8");
    // console.log(result);

    // console.log("2");

// non blocking

console.log("1")
fs.readFile("contact.txt","utf-8",(err,result)=>{
    console.log(result);
});
console.log("2");
console.log("3");
console.log("4");
