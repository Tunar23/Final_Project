const UserInfoModel = require("../model/UserInfo.model");
const bcrypt = require("bcrypt");

// User info create ...
const createUserInfo = async (req, res) => {
  const { username, email, password, role } = req.body;
  try {
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    const user = {
      username,
      email,
      password: hashedPassword,
      role: role ? role : "Customer"
    };

    const UserCreated = await UserInfoModel.create(user);
    res.status(201).json({ message: "User created successfully", UserCreated });
  } catch (error) {
    console.log("Error creating user info:", error.message);
    res.status(500).json({ message: "Error creating user info" });
  }
};

// User info edit ...
const editUserInfo = async (req, res) => {
  const { id } = req.params;
  const { username, email, password, role } = req.body;

  try {
    const user = await UserInfoModel.findById(id);
    if (!user || user.isDelete) {
      return res.status(404).json({ message: "User not found" });
    }

    user.username = username || user.username;
    user.email = email || user.email;
    user.role = role || user.role;

    if (password) {
      const saltRounds = 10;
      const hashedPassword = await bcrypt.hash(password, saltRounds);
      user.password = hashedPassword;
    }

    const UserUpdated = await user.save();
    res.status(200).json({ message: "User updated successfully", UserUpdated });
  } catch (error) {
    console.log("Error editing user info:", error.message);
    res.status(500).json({ message: "Error editing user info" });
  }
};

// User info delete (soft delete) ...
const deleteUser = async (req, res) => {
  const { id } = req.params;

  try {
    const user = await UserInfoModel.findById(id);
    if (!user || user.isDelete) {
      return res.status(404).json({ message: "User not found" });
    }

    user.isDelete = true; // soft delete
    await user.save();

    res.status(200).json({
      message: "User deleted successfully",
      userId: user._id,
    });
  } catch (error) {
    console.log("Error deleting user info:", error.message);
    res.status(500).json({ message: "Error deleting user info" });
  }
};

// User info get all ...
const getAllUser = async (req, res) => {
  try {
    const users = await UserInfoModel.find({ isDelete: false });

    res.status(200).json({
      message: "User Info Retrieved Successfully",
      users,
      total: users.length,
    });
  } catch (error) {
    console.log("Error getting all user info:", error.message);
    res.status(500).json({ message: "Error getting all user info" });
  }
};

// User info get for admin ...
const getUserForAdmin = async (req, res) => {
  const { id } = req.params;
  try {
    const user = await UserInfoModel.findById(id).where({ isDelete: false });

    if (!user) {
      return res.status(404).json({
        message: "User not found",
        error: "User not found",
      });
    }
    res.status(200).json({
      message: "User Info Retrieved Successfully",
      user,
    });
  } catch (error) {
    console.log("Error getting user info for admin:", error.message);
    res.status(500).json({ message: "Error getting user info for admin" });
  }
};

// Get Single User info ...
const getSingleUserInfo = async (req, res) => {
  const { id } = req.params;
  try {
    const user = await UserInfoModel.findById(id).where({
      isActive: true,
      isDelete: false,
    });

    if (!user) {
      return res.status(404).json({
        message: "User not found",
        error: "User not found",
      });
    }

    res.status(200).json({
      message: "User Info Retrieved Successfully",
      user,
    });
  } catch (error) {
    console.log("Error getting single user info:", error.message);
    res.status(500).json({ message: "Error getting single user info" });
  }
};

module.exports = {
  createUserInfo,
  editUserInfo,
  deleteUser,
  getAllUser,
  getUserForAdmin,
  getSingleUserInfo,
};
