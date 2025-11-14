const express = require("express");
const router = express.Router();

// creates a router on / that renders the index view
router.get("/", (req, res) => {
  res.render("index");
});

// exports the router so we can import it in server.js
module.exports = router;
