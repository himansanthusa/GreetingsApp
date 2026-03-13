const express = require("express");
const app = express();
const port = 3001;

app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

app.get("/", (req, res) => {
  res.sendFile(__dirname + "/public/index.html");
});

app.post("/submit", (req, res) => {
  const name = req.body.name;
  res.redirect(`/greet?name=${name}`);
});

app.get("/greet", (req, res) => {
  const name = req.query.name;

  res.send(`
  <html>
  <head>
  <title>Greeting</title>

  <style>

  body {
    margin: 0;
    height: 100vh;
    display: flex;
    justify-content: center;
    align-items: center;
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    background: #101223;
  }

  .container {
    background: #1a1c30;
    padding: 60px 60px;
    border-radius: 20px;
    text-align: center;
    width: 500px;
    max-width: 90%;
    box-sizing: border-box;
    box-shadow: 0 15px 40px rgba(0,0,0,0.5);
    border: 1px solid #272a45;
  }

  h1 {
    color: #a28cff;
    font-size: 42px;
    margin-top: 0;
    margin-bottom: 30px;
    font-weight: 600;
  }

  a {
    display: inline-block;
    color: #9ba1cc;
    text-decoration: none;
    font-size: 16px;
    font-weight: 500;
    transition: 0.2s;
  }

  a:hover {
    color: #a28cff;
  }

  </style>

  </head>

  <body>

  <div class="container">

  <h1>Hello, ${name}!</h1>

  <a href="/">Go Back</a>

  </div>

  </body>
  </html>
  `);
});

app.listen(port, () => {
  console.log("Server running on http://localhost:3001");
});