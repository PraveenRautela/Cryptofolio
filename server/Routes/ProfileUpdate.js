const express = require("express");
const router = express.Router();
const Profile = require("../models/Profile"); //we select the table
const { fetchuser } = require("../middleware/fetchuser");

router.post(
  "/profileupdate",
  fetchuser,
  async (req, ress) => {
    console.log("update section")
    console.log(req.body.ProfileUrl)
    const userId = req.user.id;
    let query = { userId: userId };
    
    try {
      if (userId) {
        let newvalue = { $set: { url: req.body.ProfileUrl } };
        await Profile.updateOne(query, newvalue);
        console.log("1 document updated");
        ress.send({ success: true, UserId: userId });
      } else {
        console.log("no user id found");
        ress.status(400).send({ success: false, message: "User ID not found" });
      }
    } catch (error) {
      console.log(error);
      ress.status(500).send({ success: false, message: "Server error" });
    }
  }
);

module.exports = router;
