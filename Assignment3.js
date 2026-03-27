// part 1
// question 1
const fs = require("fs");
const data = fs.createReadStream("read.txt", "utf-8");
data.on("data", (chunk) => {
  console.log(chunk);
});

// question 2
const copy = fs.createReadStream("read.txt", "utf-8");
const writeStream = fs.createWriteStream("copy.txt");
copy.on("data", (chunk) => {
  writeStream.write(chunk);
});

// question 3

const zlib = require("zlib");
fs.createReadStream("read.txt")
  .pipe(zlib.createGzip())
  .pipe(fs.createWriteStream("./read.txt.gz"));

// part 2

const port = 3004;
const http = require("http");
const users = JSON.parse(fs.readFileSync("user.json", "utf-8"));
const server = http.createServer((req, res) => {
  let { url, method } = req;

// question 1

  if (url === "/user" && method === "POST") {
    let post = "";
    req.on("data", (chunk) => {
      post += chunk;
    });
    req.on("end", () => {
      post = JSON.parse(post);
      let { name, age , email } = post;
      let exist = users.find((user)=> user.email == email);
      if(exist){
        res.end("user already exist");
      }
      else{
    const id = Date.now();
      users.push({ id, name, age, email });
      fs.writeFileSync("user.json", JSON.stringify(users));
      res.end("added");
      }
    });
  }

  // question 2 

  else if (url.startsWith("/user/") && method === "PATCH") {
    const id = url.split("/")[2];
    let patch = "";
    req.on("data", (chunk) => {
      patch += chunk;
    });
    req.on("end", () => {
      patch = JSON.parse(patch);
      const update = users.findIndex((user) => user.id == id);
      if (update > -1) {
        users[update] = { ...users[update], ...patch };
        fs.writeFileSync("user.json", JSON.stringify(users));
        res.end("update");
      } else {
        res.end("not found");
      }
    });
  } 
  
  // question 3

else if (url.startsWith("/user/") && method === "DELETE") {
  const id = url.split("/")[2];
  const index = users.findIndex((user) => user.id == id);
  if (index === -1) {
    return res.end("not found" );
  }
  users.splice(index, 1);
  fs.writeFileSync("user.json", JSON.stringify(users));
  res.end("deleted ");
}

// question 4

  else if (url === "/user" && method === "GET") {
     res.end(JSON.stringify(users));
  }

// question 5
else if (url.startsWith("/user/") && method === "GET") {
  const id = Number(url.split("/")[2]);

  const user = users.find((user) => user.id == id);

  if (user) {
    res.end(JSON.stringify(user));
  } else {
    res.end("User not found");
  }
}
    else {
    res.end("invalid request");
  }
});
server.listen(port, () => {
  console.log(`running`);
});


// part 3
/*
question 1 => execute multiple operations concurrently while avoiding blocking

question 2 => asynchronous operations (files/network/timers), event loop, worker threads

question 3 => 1. deliver job (i.e. file/api) 2. libuv manages delivery 3. callback executed when job is finished and added to the event queue 4. event loop to execute the callback

question 4 => call stack - list of currently executing code & Event Queue - list of multiple callbacks waiting to execute. event loop to the call stack is how you wait for the Job to complete.

question 5 => used for resource exhaustive jobs (file/Crypto), default pool has 4 threads.

question 6 => blocking - waiting (slowly), non-blocking - running (quickly)

*/
