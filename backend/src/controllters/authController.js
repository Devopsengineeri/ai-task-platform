import User from "../models/User.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

// generate JWT token
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: "7d",
  });
};

// title: Register a new user
// description: This endpoint allows a new user to register by providing their name, email, and password. The password is hashed before being stored in the database for security. Upon successful registration, a JWT token is generated and returned to the user for authentication in future requests.
// public: bublic

export const registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res
        .status(400)
        .json({ message: "Please provide all required fields" });
    }
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }
    // password hashing
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({ name, email, password: hashedPassword });
    const token = generateToken(user._id);
    return res
      .status(201)
      .json({ message: "User registered successfully", user, token });
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Error registering user", error: error.message });
  }
};

// title: Login a user
// description: This endpoint allows an existing user to log in by providing their email and password. The provided password is compared with the hashed password stored in the database. If the credentials are valid, a JWT token is generated and returned to the user for authentication in future requests.
// public: public

export const loginUser = async (req, res) => {
  console.log(req.body, "asfdg");

  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res
        .status(400)
        .json({ message: "Please provide all required fields" });
    }
    const findUser = await User.findOne({ email });
    if (!findUser) {
      return res.status(400).json({ message: "Invalid credentials" });
    }
    const isMatch = await bcrypt.compare(password, findUser.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid credentials" });
    }
    const token = generateToken(findUser);
    return res
      .status(200)
      .json({ message: "User logged in successfully", user: findUser, token });
  } catch (error) {
    return res.status(500).json({ message: "Error logging in user" });
  }
};
