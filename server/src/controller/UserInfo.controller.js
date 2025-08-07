const UserCatModel = require("../model/UserCat.model");
const UserInfoModel = require("../model/UserInfo.model");
const bcrypt = require("bcrypt");

// User info create ...

const createUserInfo = async (req, res) => {
  const { categoryId, username, email, password } = req.body;
  const image = req.file;
  try {
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    const user = {
      categoryId,
      username,
      email,
      password: hashedPassword,
      image: image.path,
    };

    const UserCreated = await UserInfoModel.create(user);
    await UserCatModel.findByIdAndUpdate(
      categoryId,
      { $push: { children: UserCreated._id } },
      { new: true, useFindAndModify: false }
    );
    res.status(201).json({ message: "User created successfully", UserCreated });
  } catch (error) {
    console.log("Error creating user info:", error.message);
    res.status(500).json({ message: "Error creating user info" });
  }
};

// User info edit ...

const editUserInfo = async (req, res) => {
  const { id } = req.params;
  const { categoryId, username, eamil, password } = req.body;
  const image = req.file;
  try {
    const user = await UserInfoModel.findById(id);
    if (!user || user.isDelete) {
      return res.status(404).json({ message: "User not found" });
    }

    user.categoryId = categoryId || user.categoryId;
    user.username = username || user.username;
    user.email = eamil || user.email;
    user.image = image ? image.filename : user.image;

    if (password) {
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

// User info delete ...

const deleteUser = async (req, res) => {
  const { id } = req.params;

  try {
    const user = await UserInfoModel.findById(id);
    if (!user || user.isDelete) {
      return res.status(404).json({ message: "User not found" });
    }

    const list = new Set();

    // Rekursiv Funksiya
    async function treeFunction(id) {
      list.add(id.toString());
      if (user?.children?.length) {
        for (const childId of user.children) {
          await treeFunction(childId);
        }
      }
    }
    await treeFunction(id);

    const userIds = Array.from(list);

    // Delete user info
    await UserInfoModel.deleteMany({ categoryId: { $in: userIds } });

    res.status(200).json({
      message: "User deleted successfully",
      userIds,
    });
  } catch (error) {
    console.log("Error deleting user info:", error.message);
    res.status(500).json({ message: "Error deleting user info" });
  }
};

// User info get all ...

const getAllUser = async (req, res) => {
  try {
    const user = await UserInfoModel.find().populate("categoryId", "name");
    res.status(200).json({
      message: "User info retrieved successfully",
      user,
      total: user.length,
    });
  } catch (error) {
    console.log("Error getting all user info:", error.message);
    res.status(500).json({ message: "Error getting all user info" });
  }
};

// User info get for admin ...

const getUserForAdmin = async (req, res) => {
  const id = req.params.id;
  try {
    const user = await UserInfoModel.findById(id)
      .populate("categoryId", "name")
      .where({ isDelete: false });

    if (!user) {
      return res.status(404).json({
        message: "User not found",
        error: "User not found",
      });
    }
    res.status(200).json({
      message: "User info retrieved successfully",
      user,
    });
  } catch (error) {
    console.log("Error getting user info for admin:", error.message);
    res.status(500).json({ message: "Error getting user info for admin" });
  }
};

// Get Single User info ...

const getSingleUserInfo = async (req, res) => {
  const id = req.params.id;
  try {
    const user = await UserInfoModel.findById(id)
      .populate("categoryId", "name")
      .where({ isActive: true });
    if (!user) {
      return res.status(404).json({
        message: "User not found",
        error: "User not found",
      });
    }
    res.status(200).json({
      message: "User info retrieved successfully",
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
