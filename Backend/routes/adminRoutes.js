const express = require("express");
const Admin = require("../models/Admin");
const routes = express.Router();
const jwt = require("jsonwebtoken");

// Register
routes.post("/register", async (req, res) => {
  try {
    const { email, password } = req.body;
    const data = await Admin.findOne({ email });

    if (data) {
      return res.json({ msg: "Duplicate email" });
    }

    const user = new Admin(req.body); // ✅ fixed
    await user.save();

    res.json({ msg: "Registered successfully" });
  } catch (er) {
    console.error(er);
    res.json({ msg: "Sorry, try again" });
  }
});

// Login
routes.post("/login", async (req, res) => { // ✅ use POST for login
  try {
    const { email, password } = req.body;
    const isExit = await Admin.findOne({ email });

    if (!isExit) {
      return res.json({ msg: "Data not Match" });
    }

    if (isExit.password === password) {
      const token = jwt.sign(
        { id: isExit._id },
        process.env.JWT_SECRET,
        { expiresIn: "1d" }
      );

      return res.json({
        msg: "Login Successfully",
        data: {
          token,
          email: isExit.email,
          id: isExit._id,
          role: "admin"
        }
      });
    } else {
      res.json({ msg: "Incorrect Password" });
    }
  } catch (er) {
    console.error(er);
    res.json({ msg: "Sorry, try again" });
  }
});

module.exports = routes;