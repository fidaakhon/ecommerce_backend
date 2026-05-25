import { User } from "../models/user.models.js";
import validator from "validator";

const registerUser = async (req, res) => {
  try {
    const { name, email, password } = req?.body;

    if ([name, email, password].some((item) => item == "")) {
      return res.status(401).json({
        message: "All the fields are required",
      });
    }

    if (!validator.isEmail(email)) {
      return res.status(401).json({
        message: "Please provide a valid email",
      });
    }

    const userExisted = await User.findOne({ email });

    if (userExisted) {
      return res.status(401).json({
        message: "User already existed with this email",
      });
    }

    const user = await User.create({
      name,
      email,
      password,
    });

    if (!user) {
      return res.status(400).json({ error: "User not created" });
    }

    return res.status(201).json({ user });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ error: "Internal server error" });
  }
};

const loginUser = async (req, res) => {
  try {
    const { email, password } = req?.body;
    if (!email || !password) {
      return res.status(401).json({
        message: "Email and Password both are required",
        success: false,
        status: 401,
      });
    }

    if (!validator.isEmail(email)) {
      return res.status(401).json({
        message: "Please provide a valid email",
        success: false,
        status: 401,
      });
    }

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(401).json({
        message: "User not found with this email",
        success: false,
        status: 401,
      });
    }

    const isPasswordMatch = await user.isPasswordMatch(password);

    if (!isPasswordMatch) {
      return res.status(401).json({
        message: "Invalid credentials",
        success: false,
        status: 401,
      });
    }

    const accessToken = user.generateAccessToken(); 
    const refreshToken = user.generateRefreshToken();

    return res.status(200).json({
      message: "User logged in successfully",
      success: true,
      status: 200,
      accessToken,
      refreshToken,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ error: "Internal server error" });
  }
};

const getCurrentUser = async (req, res) => {
  try {
    const user = req?.user;
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    } 
    return res.status(200).json({ user });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ error: "Internal server error" });
  }
};

const logoutUser = async (req, res) => {
  try {
    await User.findByIdAndUpdate(req?.user?._id, { refreshToken: "" });
    res.clearCookie("accessToken");
    res.clearCookie("refreshToken");
    return res.status(200).json({
      message: "User logged out successfully",
      success: true,
      status: 200,
    });

  } catch (error) {
    console.log(error);
    return res.status(500).json({ error: "Internal server error" });
  }
}

export { registerUser, loginUser, getCurrentUser, logoutUser };
