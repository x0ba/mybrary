// import express
const express = require("express");

// __dirname is available by default in CommonJS
// set app the the express function
const app = express();
// import express-ejs-layouts
const expressLayouts = require("express-ejs-layouts");
// imports router
const indexRouter = require("./routes/index.js");
const authorRouter = require("./routes/authors.js");

// imports stuff required for database
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const bodyParser = require("body-parser");
dotenv.config();

// sets the view engine to ejs
app.set("view engine", "ejs");

// sets the views directory to the currentdirectory/views
app.set("views", __dirname + "/views");

// sets the layouts file (every single file put inside this file,
// so we dont have to duplicate boilerplate html code)
app.set("layout", "layouts/layout");

// tells express application to use expressLayouts
app.use(expressLayouts);

// tells express application where public folder is, where css, js, etc is
app.use(express.static("public"));

app.use(bodyParser.urlencoded({ limit: "10mb", extended: false }));

mongoose.connect(process.env.DATABASE_URL, {
  tls: true,
  tlsAllowInvalidCertificates: false,
  serverSelectionTimeoutMS: 5000,
});
const db = mongoose.connection;
db.on("error", (error) => console.error(error));
db.once("open", () => console.log("Connected to Mongoose"));

// tells app to use the index router
app.use("/", indexRouter);

// tells app to use authors router
app.use("/authors", authorRouter);

// tells app to listen on a certain port
app.listen(process.env.PORT || 3000);
