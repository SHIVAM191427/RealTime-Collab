import bcrypt from "bcryptjs";
import User from "../models/User.js";
import generateToken from "../utils/generateToken.js";

export const registerUser = async (req, res, next) => {
  try {
    const { email, password, name } = req.body;
    if (!email || !password) {
      res.status(400);
      return next(new Error("Email and password are required"));
    }

    const existing = await User.findOne({ email });
    if (existing) {
      res.status(400);
      return next(new Error("User already exists"));
    }

    const hashed = await bcrypt.hash(password, 10);
    const user = await User.create({ email, password: hashed, name: name || "" });

    const token = generateToken(user);
    res.status(201).json({
      _id: user._id,
      email: user.email,
      name: user.name,
      token
    });
  } catch (err) {
    next(err);
  }
};

export const loginUser = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      res.status(400);
      return next(new Error("Email and password are required"));
    }

    const user = await User.findOne({ email });
    if (!user) {
      res.status(401);
      return next(new Error("Invalid credentials"));
    }

    const valid = await bcrypt.compare(password, user.password);
    if (!valid) {
      res.status(401);
      return next(new Error("Invalid credentials"));
    }

    const token = generateToken(user);
    res.json({
      _id: user._id,
      email: user.email,
      name: user.name,
      token
    });
  } catch (err) {
    next(err);
  }
};
