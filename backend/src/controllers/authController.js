import bcrypt from "bcryptjs";
import User from "../models/User.js";
import jwt from "jsonwebtoken";

// register new user
export const registerUser = async (req, res) => {
  const { name, email, password } = req.body;

  console.log(name, email, password);

  // adding the salt and  hashing the password before saving the password
  const salt = await bcrypt.genSalt(10);
  const hashPassword = await bcrypt.hash(password, salt);

  const user = await User.create({
    name,
    email,
    password: hashPassword,
  });

  res.send(user);
};

// login
export const loginUser = async (req, res) => {
  const { email, password } = req.body;

  // fund the user
  const user = await User.findOne({ email });
  if (!user) {
    return res.status(400).json({ message: "user not found" });
  }

  // compare pass
  const isMatch = await bcrypt.compare(password, user.password);

  if (!isMatch) {
    return res.status(400).json({ message: "Invalid" });
  }

  // generate tocken
  const token = jwt.sign(
    {
      id: user._id,
    },
    process.env.JWT_SECRET,
    { expiresIn: "1d" },
  );
  
  // success
  res.json({ message: "Login success", token });
};
