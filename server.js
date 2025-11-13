// import express
import express from "express";
import { fileURLToPath } from "url";
import { dirname } from "path";

// get __dirname equivalent in ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// set app the the express function
const app = express();
// import express-ejs-layouts
import expressLayouts from "express-ejs-layouts";
// imports router
import indexRouter from "./routes/index.js";
import mongoose from "mongoose";
import dotenv from "dotenv";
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

mongoose.connect(process.env.DATABASE_URL, { useNewUrlParser: true });
const db = mongoose.connection;
db.on("error", (error) => console.error(error));
db.once("open", () => console.log("Connected to Mongoose"));

// tells app to use the index router
app.use("/", indexRouter);

// tells app to listen on a certain port
app.listen(process.env.PORT || 3000);
