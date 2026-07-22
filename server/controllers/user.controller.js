const User = require("../models/User");
const sendResponse = require("../utils/sendResponse");


// ===============================
// Get User Profile
// ===============================
const getUserProfile = async (req, res) => {

  try {

    const user = await User.findById(req.user._id)
      .select("-password");


    if (!user) {

      return sendResponse(
        res,
        404,
        false,
        "User not found"
      );

    }


    return sendResponse(
      res,
      200,
      true,
      "Profile fetched successfully",
      user
    );


  } catch (error) {

    return sendResponse(
      res,
      500,
      false,
      error.message
    );

  }

};




// ===============================
// Update User Profile
// ===============================
const updateUserProfile = async (req, res) => {

  try {

    const {
      name,
      email,
      phone
    } = req.body;



    const user = await User.findById(
      req.user._id
    );


    if (!user) {

      return sendResponse(
        res,
        404,
        false,
        "User not found"
      );

    }



    if (email) {

      const existingUser =
        await User.findOne({
          email: email.toLowerCase()
        });



      if (
        existingUser &&
        existingUser._id.toString() !== user._id.toString()
      ) {

        return sendResponse(
          res,
          400,
          false,
          "Email already exists"
        );

      }

    }



    user.name = name || user.name;

    user.email = email
      ? email.toLowerCase()
      : user.email;


    user.phone = phone || user.phone;



    await user.save();



    return sendResponse(
      res,
      200,
      true,
      "Profile updated successfully",
      {
        _id:user._id,
        name:user.name,
        email:user.email,
        phone:user.phone,
        role:user.role
      }
    );



  } catch(error){

    return sendResponse(
      res,
      500,
      false,
      error.message
    );

  }

};




// ===============================
// Change Password
// ===============================
const changePassword = async(req,res)=>{

  try{

    const {
      currentPassword,
      newPassword
    } = req.body;



    if(!currentPassword || !newPassword){

      return sendResponse(
        res,
        400,
        false,
        "Please fill all fields"
      );

    }



    if(newPassword.length < 6){

      return sendResponse(
        res,
        400,
        false,
        "Password must be at least 6 characters"
      );

    }



    const user =
      await User.findById(req.user._id)
      .select("+password");



    if(!user){

      return sendResponse(
        res,
        404,
        false,
        "User not found"
      );

    }



    const isMatch =
      await user.matchPassword(currentPassword);



    if(!isMatch){

      return sendResponse(
        res,
        400,
        false,
        "Current password is incorrect"
      );

    }



    user.password = newPassword;

    await user.save();



    return sendResponse(
      res,
      200,
      true,
      "Password changed successfully"
    );



  }catch(error){

    return sendResponse(
      res,
      500,
      false,
      error.message
    );

  }

};



module.exports = {

  getUserProfile,

  updateUserProfile,

  changePassword

};