const jwt = require("jsonwebtoken");
const jwtSecret = "abcdefghijklmnopqrstuvwxyz";
const User = require("../models/User");

const fetchuser = (req, res,next) => {

  const authToken = req.body.Token;
  if (!authToken) {
    console.log("tokennotfound");
  }
  try {
    const data = jwt.verify(authToken, jwtSecret);
    req.user=data.user;
    next();
    
  } catch (e) {}
};
module.exports = { fetchuser };
