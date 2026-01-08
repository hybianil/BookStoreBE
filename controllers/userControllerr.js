const userModel = require("../models/userModel");
const jwt = require("jsonwebtoken");

exports.registerUser = async (req, res) => {
  let userName = req.body.userName;
  let email = req.body.email;
  let password = req.body.password;

  try {
    if (userName && email && password) {
      // operations
      let existingUser = await userModel.findOne({ email: email });
      if (existingUser) {
        res
          .status(409)
          .json({ message: "user with the emailid already exists" });
      } else {
        let newUser = new userModel({ userName, password, email });
        await newUser.save();
        res.status(201).json(newUser);
      }
    } else {
      res.status(400).json({ message: "Please fill the fields" });
    }
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
};

exports.loginUser = async (req, res) => {
  try {
    let email = req.body.email;
    let password = req.body.password;

    let existingUser = await userModel.findOne({ email: email });
    if (existingUser) {
      if (existingUser.password == password) {
        let payload = {
          email: existingUser.email,
          userType: existingUser.userType,
          userName: existingUser.userName,
        };

        let token = await jwt.sign(payload, process.env.jwtSecret);

        res.status(200).json({
          message: "Login Successfull",
          token: token,
          user: existingUser,
        });
      } else {
        res.status(401).json({ message: "Password Is Incorrect" });
      }
    } else {
      res
        .status(404)
        .json({ message: "There is no user with this email id registered" });
    }
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Error Occurred in Server" });
  }
};

exports.googleLogin = async (req, res) => {
  try {
    let { userName, email, profilePic } = req.body;

    let existingUser = await userModel.findOne({ email: email });

    if (existingUser) {
      let payload = {
        email: existingUser.email,
        userType: existingUser.userType,
        userName: existingUser.userName,
      };

      let token = await jwt.sign(payload, process.env.jwtSecret);

      res.status(200).json({
        message: "Google login success",
        token: token,
        user: existingUser,
      });
    } else {
      let newUser = new userModel({
        userName,
        email,
        profilePic,
        // in real apps we generate random passwords
        password: "googlePswd",
      });

      newUser.save();

      let payload = {
        email: newUser.email,
        userType: newUser.userType,
        userName: newUser.userName,
      };

      let token = await jwt.sign(payload, process.env.jwtSecret);

      res
        .status(201)
        .json({ message: "sucessfull", token: token, user: newUser });
    }
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Error occurred in server" });
  }
};

exports.updateProfile = async (req, res) => {
  try {
    let { userName, password, bio } = req.body;

    let image = req.file.filename;
    console.log(image);

    let { id } = req.params;

    let updatedUser = await userModel.findByIdAndUpdate(
      { _id: id },
      { userName, password, bio, profilePic: image },
      { new: true }
    );

    //  new true used to return the updated data

    res.status(200).json({ message: "Succesfully Updated", updatedUser });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Something went wrong in server" });
  }
};
