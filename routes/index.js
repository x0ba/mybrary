import express from "express";
const router = express.Router();

// creates a router on / that sends a response hello world
router.get("/", (req, res) => {
  res.render("index");
});

// exports the router so we can import it in server.js
export default router;
