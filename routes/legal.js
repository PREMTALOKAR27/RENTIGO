const express = require("express");
const router= express.Router();

router.get("/terms", (req, res) => {
  res.render("legal/term.ejs");
});

router.get("/privacy", (req, res) => {
  res.render("legal/privacy.ejs");
});

module.exports=router;