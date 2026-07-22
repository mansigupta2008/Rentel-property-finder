const User = require("../models/User");
const jwt = require("jsonwebtoken");


// Generate Token
const tokenGenerate = (id) => {
  return jwt.sign(
    { id },
    process.env.JWT_SECRET,
    { expiresIn: "7d" }
  );
};


// Register
const registerUser = async (req, res) => {
  try {

    const { name, email, password } = req.body;

    const exist = await User.findOne({ email });

    if (exist) {
      return res.status(400).json({
        message: "Email already exists"
      });
    }


    const user = await User.create({
      name,
      email,
      password
    });


    res.cookie(
      "token",
      tokenGenerate(user._id),
      {
        httpOnly: true
      }
    );


    res.status(201).json({
      success: true,
      message: "Register successful",
      user
    });


  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }
};



// Login
const loginUser = async (req, res) => {
  try {

    const { email, password } = req.body;


    const user = await User.findOne({ email })
      .select("+password");


    if (!user) {
      return res.status(401).json({
        message: "Invalid email or password"
      });
    }


    const match = await user.matchPassword(password);


    if (!match) {
      return res.status(401).json({
        message: "Invalid email or password"
      });
    }


    res.cookie(
      "token",
      tokenGenerate(user._id),
      {
        httpOnly:true
      }
    );


    res.json({
      success:true,
      message:"Login successful",
      user:{
        id:user._id,
        name:user.name,
        email:user.email,
        role:user.role
      }
    });


  } catch(error){

    res.status(500).json({
      message:error.message
    });

  }
};




// Logout
const logoutUser = (req,res)=>{

  res.clearCookie("token");

  res.json({
    success:true,
    message:"Logout successful"
  });

};




// Current User
const getMe = async(req,res)=>{

  res.json({
    success:true,
    user:req.user
  });

};



module.exports = {
  registerUser,
  loginUser,
  logoutUser,
  getMe
};