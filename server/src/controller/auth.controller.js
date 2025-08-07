const config = require("../config");
const UserInfoModel = require("../model/UserInfo.model");
const bcrypt = require("bcrypt");
const { generateAccessToken, generateRefreshToken } = require("../utils/token");


const login = async (req, res) => {
  const { username, password } = req.body;

  try {
    const user = await UserInfoModel.findOne({ username });
    if (!user) {
      return res.status(401).json({ message: "Invalid credentials" });
    }
    const match = await bcrypt.compare(password, user.password);
    if (!match) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const accessToken = generateAccessToken({ username: user.username });
    const refreshToken = generateRefreshToken({ username: user.username });

    const isProduction = config.node_env === "production";

    res.cookie("accessToken", accessToken, {
      httpOnly: true,
      maxAge: 60 * 60 * 1000, // 1 saat
      secure: isProduction,
      sameSite: isProduction ? "strict" : "none",
    });

    res.cookie("refreshToken", refreshToken, {
      httpOnly: true,
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 gün
      secure: isProduction,
      sameSite: isProduction ? "strict" : "none",
    });

    res.json({
      message: "Login successful",
      user: {
        username: user.username,
        _id: user._id,
      },
    });
  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({
      message: "Internal Server Error",
      error: error.message,
    });
  }
};

const current_user = (req, res) => {
  const user = req.user;
  try {
    res.status(200).json({
      message: "User is authorized",
      user,
    });
  } catch (error) {
    res.status(500).json({
      message: "Internal server error",
      error: error,
    });
  }
};

module.exports = {
  login,
  current_user,
};
