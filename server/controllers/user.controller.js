import validator from "validator";
import User from "../models/user.model.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET);
};

//Login user
export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });

    if (!user) {
      return res.json({
        success: false,
        message: "User doesn't exists",
      });
    }

    const ismatch = await bcrypt.compare(password, user.password);

    if (ismatch) {
      const token = generateToken(user._id);
      return res.json({ success: true, token });
    } else {
      return res.json({ success: false, message: "Invalid User Password" });
    }
  } catch (error) {
    console.log(error);
    return res.json({ success: true, message: error.message });
  }
};

//Register user
export const registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    //*check user alredy exits or not

    const userExits = await User.findOne({ email });
  
    if (userExits) {
      return res.json({ success: false, message: "User alredy exists.." });
    }

    //* validating email formating and strong password
    if (!validator.isEmail(email)) {
      return res.json({
        success: false,
        message: "Please enter a valid email",
      });
    }
    if (password.length < 8) {
      return res.json({
        success: false,
        message: "Please enter a strong password",
      });
    }

    //* Hashing user password
    const salt = await bcrypt.genSalt(10);
    const hashPassword = await bcrypt.hash(password, salt);

    const user =await User.create({
      name,
      email,
      password: hashPassword,
    });

    const token = generateToken(user._id);

    res.json({ success: true, token });
  } catch (error) {
    console.log("register error : ", error);
    return res.json({
      success: false,
      message: error.message,
    });
  }
};

//Login Admin
export const loginAdmin = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (
      email === process.env.ADMIN_EMAIL &&
      password === process.env.ADMIN_PASSWORD
    ) {
        const token=jwt.sign(email+password,process.env.JWT_SECRET);
        res.json({success:true,token})
    }else{
        return res.json({success:false,message:"invalid email or password"})
    }
  } catch (error) {}
};
