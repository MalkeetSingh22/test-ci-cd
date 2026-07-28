var express = require("express");
var router = express.Router();
// let api = require("../controllers/apiController");
/* GET home page. */
// router.get("/", api.getUsers);
router.get("/", function (req, res) {
  res.send("Hello from Docker");
});
module.exports = router;
