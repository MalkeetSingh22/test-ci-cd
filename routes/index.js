var express = require("express");
var router = express.Router();
let api = require("../controllers/apiController");
/* GET home page. */
router.get("/", api.getUsers);

module.exports = router;
