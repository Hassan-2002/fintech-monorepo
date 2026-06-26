import express from "express";

const app = express();

// Test 1: app.get("/")
app.get("/", (req, res) => {
  res.send("matched get /");
});

// Test 2: app.all("/")  
app.all("/test-all", (req, res) => {
  res.send("matched all /test-all");
});

// Test 3: app.use with path
app.use("/test-use", (req: any, res: any) => {
  res.send("matched use /test-use");
});

app.listen(3333, () => console.log("test server on 3333"));

// Wait then test
setTimeout(async () => {
  const tests = ["/", "/test-all", "/test-use"];
  for (const path of tests) {
    try {
      const res = await fetch(`http://localhost:3333${path}`);
      console.log(`GET ${path} => ${res.status}: ${await res.text()}`);
    } catch (e: any) {
      console.log(`GET ${path} => ERROR: ${e.message}`);
    }
  }
  process.exit(0);
}, 1000);
