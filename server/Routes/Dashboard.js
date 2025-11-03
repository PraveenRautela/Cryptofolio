const express = require("express");
const router = express.Router();
const User = require("../models/User"); //we select the table
const Profile = require("../models/Profile");

const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const jwtSecret = "abcdefghijklmnopqrstuvwxyz";
const { fetchuser } = require("../middleware/fetchuser");

router.post("/dashboard", fetchuser, async (req, res) => {
  console.log("dashboard data")
  const id = req.user.id;
  console.log(id);

  const userdata = await User.find({ _id: id })
    .select("-password")
    .select("-mob");
  res.send({id:id})
});

router.post("/getUserData", fetchuser, async (req, res) => {
  console.log("Fetching user data...");
  const id = req.user.id;
  try {
    const userdata = await User.findOne({ _id: id }).select("-password");
    const userProfile = await Profile.find({ userId: id });
    res.json({ Data: userdata, userProfile: userProfile });
  } catch (err) {
    console.error("Error in getUserData:", err);
    res.status(500).json({ message: "Failed to fetch user data" });
  }
});

module.exports = router;
