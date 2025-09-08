import jwt from "jsonwebtoken";
import User from "../models/User.js";

// Note: It's assumed your JWT_SECRET is properly configured in your environment variables.

/**
 * Generates a JSON Web Token (JWT) for a user.
 * @param {string} id - The user's ID.
 * @param {string} role - The user's role.
 * @returns {string} The generated JWT.
 */
const generateToken = (id, role) => {
  return jwt.sign({ id, role }, process.env.JWT_SECRET, {
    expiresIn: "7d",
  });
};

/**
 * @desc    Register a new user
 * @route   POST /api/users/register
 * @access  Public
 */
export const registerUser = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    // TODO: Add input validation here (e.g., using Joi or express-validator)
    // This is crucial for security and data integrity.

    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: "User with this email already exists" });
    }

    // The User model should handle password hashing via a pre-save hook for security.
    const user = await User.create({ name, email, password, role });

    // Generate a token that includes the user's ID and role.
    const token = generateToken(user._id, user.role);

    res.status(201).json({
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      token,
    });
  } catch (err) {
    console.error(err); // Log the full error for debugging purposes.
    res.status(500).json({ message: "Internal Server Error" }); // Send a generic message to the client.
  }
};

/**
 * @desc    Authenticate user & get token
 * @route   POST /api/users/login
 * @access  Public
 */
export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });

    // Check if the user exists and the password matches.
    // The matchPassword method should be defined in your User model to handle bcrypt comparison.
    if (user && (await user.matchPassword(password))) {
      const token = generateToken(user._id, user.role);

      res.json({
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        token,
      });
    } else {
      res.status(401).json({ message: "Invalid email or password" });
    }
  } catch (err) {
    console.error(err); // Log the full error for debugging.
    res.status(500).json({ message: "Internal Server Error" });
  }
};

/**
 * @desc    Get user profile
 * @route   GET /api/users/profile
 * @access  Private
 */
export const getUserProfile = async (req, res) => {
  try {
    // req.user is populated by authentication middleware after decoding the JWT.
    const user = await User.findById(req.user._id).select("-password");

    if (user) {
      res.json(user);
    } else {
      res.status(404).json({ message: "User not found" });
    }
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};