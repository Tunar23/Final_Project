const config = require("../config");
const UserInfoModel = require("../model/UserInfo.model");
const bcrypt = require("bcrypt");
const { generateAccessToken, generateRefreshToken } = require("../utils/token");

const loginUser = async (req, res) => {
  const { username, password } = req.body;

  try {
    const user = await UserInfoModel.findOne({ username, isDelete: false });
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return res.status(401).json({ message: "Invalid password" });
    }

    res.json({
      message: "Login successful",
      user: {
        _id: user._id,
        username: user.username,
        email: user.email,
        role: user.role,
      },
      token: generateAccessToken,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Login failed" });
  }
};

const register = async (req, res) => {
  try {
    const { username, email, password, role } = req.body;

    if (!username || !email || !password) {
      return res.status(400).json({ message: "Bütün sahələr doldurulmalıdır" });
    }

    const existingUser = await UserInfoModel.findOne({ email });
    if (existingUser) {
      return res
        .status(400)
        .json({ message: "Bu email ilə artıq qeydiyyat var" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new UserInfoModel({
      username,
      email,
      password: hashedPassword,
      role: role || "Customer",
    });

    await newUser.save();

    res.status(201).json({
      message: "Qeydiyyat uğurla tamamlandı",
      user: {
        id: newUser._id,
        username: newUser.username,
        email: newUser.email,
        role: newUser.role,
      },
    });
  } catch (error) {
    console.error("Register error:", error);
    res.status(500).json({ message: "Serverdə xəta baş verdi" });
  }
};

module.exports = {
  loginUser,
  register,
};
