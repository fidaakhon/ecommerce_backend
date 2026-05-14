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

export { registerUser };
