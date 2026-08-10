const path = require("path");
const EventEmitter = require("events");
const fs = require("fs");
const zlib = require("zlib");
const http = require("http");
const os = require("node:os");

//1

function files(file) {
  return {
    File : __filename,
    Dir : __dirname
  }
}
const myFile = "D:\\edu\\ROUTE\\Assignments\\Assignment2\\index.js";
 console.log( files(myFile));
 

//2

function file_name(file) {
  return path.basename(file);
}
console.log(file_name(myFile));


//3

function formatting(fileObj) {
  return path.format(fileObj);
}
myFileObj = {
  root: "D:\\",
  dir: "D:\\edu\\ROUTE\\Assignments\\Assignment2",
  base: "index.js",
  ext: ".js",
  name: "index",
};
console.log(formatting(myFileObj));


//4

function returnExt(file) {
  return path.extname(file);
}
console.log(returnExt(myFile));


//5

function parsed(file) {
  const parsed = path.parse(file);
  return {
    name : parsed.name,
    Ext : parsed.ext,
  }
}
console.log(parsed(myFile));



//6

function isAbs(file) {
  return path.isAbsolute(file);
}
console.log(isAbs(myFile));


//7

function joining(...inputs) {
  return path.join(...inputs);
}
console.log(joining(__dirname, "imgs", "logo.png"));


//8

function resolving(...inputs) {
  return path.resolve(...inputs);
}
console.log(resolving("src", "app.js"));


//9

function joining_(file1, file2) {
  return path.join(file1, file2);
}
console.log(joining_('\\folder',"data\\vocal.mp3"));


//10

function deleteFile(file){
if(fs.existsSync(file)){
  fs.unlink(file, (err)=>{
    if(err){
      console.log(err);
      
    }else{
      console.log(`the ${path.basename(file)} is deleted`);
      
    }
  });
}
}
let test = path.resolve('./test.txt')
deleteFile(test);


//11

function mkFolder(path){
  try{
 fs.mkdirSync(path , { recursive: true } );
 console.log('make successfully');
  }catch(err){
 console.log(err);
  }
}
let testPath = 'src/imgs'
mkFolder(testPath);


//12

const events = new EventEmitter();
events.on("start", () => {
  console.log( "Welcome event triggered!");
});
events.emit( "start");


//13

events.on("login", (data) => {
  console.log("user logged in:", data);
});
events.emit("login", "retaj");

//14

const data = fs.readFileSync("./notes.txt", "utf-8");
console.log(`the file content => ${data}`);


//15

fs.writeFile("./async.txt", "Async save", (err) => {
    if (err) {
        console.log(err);
    } else {
        console.log("File written successfully");
    }
});


//16

function checkDirectory(dir) {
    return fs.existsSync(dir) ;
}
console.log(checkDirectory("./src"));


//17

function osfunctions(){
  return  {
    'platform' : os.platform(),
    'arch' :os.arch()
  }
}
console.log(osfunctions());


//18

let readPath = path.resolve("./index.html");
let readStream = fs.createReadStream(readPath);
readStream.on("data", (chunk) => {
  console.log(chunk.toString());
});


//19

let writePath = path.resolve("./index.html");
let copyingPath = path.resolve("./index-copy.html");
let readingStream = fs.createReadStream(writePath);
let writeStream = fs.createWriteStream(copyingPath);

readingStream.on("data", (chunk) => {
    writeStream.write(chunk);
});

readingStream.on("end", () => {
    writeStream.end();
    console.log("File copied using streams");
});


//20

fs.createReadStream("./index.html")
  .pipe(zlib.createGzip())
  .pipe(fs.createWriteStream("./index.html.gz"))
  .on("finish", () => {
    console.log("File compressed successfully!");
  });



// //http ====================================================


let users = JSON.parse(fs.readFileSync(path.resolve("./users.json"), "utf-8"));
const server = http.createServer((req, res) => {
  const { url, method } = req;

  // 21  add user ======================================================================
  if (url == "/user" && method == "POST") {
    let data = '';
    req.on("data", (chunk) => {
      data = JSON.parse(chunk);
      
    });
    req.on("end", () => {
      let{email} = data;
      
      let exist = users.find(u => u.email == email);
      if (exist) {
        res.end("user already exist");
      }else{
        users.push(data);
        fs.writeFileSync(path.resolve('./users.json'),JSON.stringify(users))
        res.end(JSON.stringify(users));
      }
    })
    
    
  }


  //22 update user ================================================================
else if (url.startsWith("/user/")  && method == "PATCH"){
  let data = "";
  let id = url.split("/")[2];
  req.on("data", (chunk)=>{
    data = JSON.parse(chunk);
  })
  req.on("end", () => {
    let {name , age ,email} = data;
    let userData = users.find(u => u.id == id);
    if (userData) {
      name ? userData.name = name : null;
      age ? userData.age = age : null;
      email ? userData.email = email : null;
      fs.writeFileSync(path.resolve('./users.json'),JSON.stringify(users))
        res.end(JSON.stringify(users));

    }else{
      res.end("user not found");
    }

  })
}


  //23 delete user by id================================================================
  else if (url.startsWith("/user/")&& method == "DELETE"){
 
let id = url.split("/")[2];
    let userIndex = users.findIndex((u)=> u.id == id);
    if (userIndex >= 0) {
      users.splice(userIndex,1);
      fs.writeFileSync(path.resolve('./users.json'),JSON.stringify(users))
        res.end(JSON.stringify(users));
    }else{
      res.end("user not found");
    }
 
  }

  
  //24 get all users ====================================================================
  else if (url == "/user" && method == "GET") {
    res.end(JSON.stringify(users));
  } 
    //25 get user by id ================================================================
    else if(url.startsWith("/user/")&& method == "GET"){
      let id = url.split('/')[2];
      let exist = users.find((u)=> u.id == id);
      if (exist) {
        res.end(JSON.stringify(exist))
      }else{
        res.end('user not found')
      }
    }
  else {
    res.writeHead(404, {
      "Content-Type": "application/json",
    });
    res.end(
      JSON.stringify({
        msg: "Not found",
      }),
    );
  }
});

server.listen(3000, () => {
  console.log("server is running on port 3000");
});
