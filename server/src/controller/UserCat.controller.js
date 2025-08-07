const UserCatModel = require("../model/UserCat.model");
const UserInfoModel = require("../model/UserInfo.model");



// User category create ...

const createUserCat = async (req, res) => {
    const { name, isParent, parentId } = req.body;
    try {
        const userCat = {
            name,
            isParent,
            children: [],
            parent: parentId || null,
        }
        const newUserCat = await UserCatModel.create(userCat);
        if(!isParent){
            const parentUserCat = await UserCatModel.findById(parentId);
            parentUserCat.children.push(newUserCat._id);
            await parentUserCat.save();
        }

        res.status(201).json({
            message: "User category created successfully",
            data: newUserCat
        })

    } catch (error) {
        res.status(500).json({ 
            message: "Error creating user category", 
            error: error.message
        });
    }
};

// Edit user category ...

const editUserCat = async (req, res) => {
    const { name, isParent, parentId } = req.body;
    const { id } = req.params;
    try {
        const foundUserCat = await UserCatModel.findById(id);
        if(!foundUserCat || foundUserCat.isDelete) {
            return res.status({
                message: "User category not found",
                error: "User category not found"
            });
        }

        foundUserCat.name = name || foundUserCat.name;
        foundUserCat.isParent = isParent === undefined ? foundUserCat.isParent : isParent;

        let parentUserCat = null;

        if(parentId){
            parentUserCat = await UserCatModel.findById(parentId);
            if(!parentUserCat){
                return res.status(404).json({
                    message: "Parent user category not found",
                    error: "Parent user category not found"
                });
            }
        }

        const foundParentIdStr = foundUserCat.parentId ? foundUserCat.parentId.toString() : null;

        if(!isParent && parentId && parentId !== foundParentIdStr){
            if(parentUserCat){
                parentUserCat.children.push(foundUserCat._id);
                foundUserCat.parentId = parentId;
            }
        }

        if(isParent && !parentId && parentUserCat){
            parentUserCat.children = parentUserCat.children.filter(item => item.toString() !== foundUserCat._id.toString());
            foundUserCat.parentId = null;
        }

        if(parentUserCat){
            await parentUserCat.save();
        }
        await foundUserCat.save();
        res.status(200).json({
            message: "User category updated successfully",
            data: foundUserCat
        });

    } catch (error) {
        res.status(500).json({
            message: "Error editing user category",
            error: error.message
        });
    }
};

// Delete user category ...

const deleteUserCat = async (req, res) => {
    const categoryId = req.params.id;
    try {
        const userCat = await UserCatModel.findById(categoryId).where({isDelete: false}).lean();
        if(!userCat){
            return res.status(404).json({
                message: "User category not found",
                error: "User category not found"
            });
        };

        const list = new Set();
        // Rekursiv funksiya
        async function treeFunction(id){
            list.add(id.toString());
            if(userCat?.children?.length){
                for (const childId of userCat.children) {
                    await treeFunction(childId);
                }
            }
        }
        await treeFunction(categoryId);
        const userCatIds = Array.from(list);
        // Delete user category
        await UserCatModel.deleteMany(
            {_id: { $in: userCatIds },}
        );
        // Delete user info 
        await UserInfoModel.deleteMany(
            {categoryId: { $in: userCatIds },}
        );
        res.status(200).json({
            message: "User category deleted successfully",
            data: userCat
        });
    } catch (error) {
        res.status(500).json({
            message: "Error deleting user category",
            error: error.message
        });
    }
};

// Get All User Categories ...

const getAllUserCat = async (req, res) => {
    try {
        const userCat = await UserCatModel.find({isActive: true}).populate({
            path: 'children',
            select: 'name isParent'
        }).populate({
            path: 'parentId',
            select: 'name'
        });
        res.status(200).json({
            message: "User categories retrieved successfully",
            data: userCat
        });
    } catch (error) {
        console.log(error, "Error getting all user categories");
        res.status(500).json({
            message: "Error getting user categories",
            error: error.message
        });
    }
};

// Get User Category for Admin ...

const getUserCatForAdmin = async (req, res) => {
    try {
        const userCat = await UserCatModel.find({isDelete: false}).populate({
            path: 'children',
            select: 'name isParent'
        }).populate({
            path: 'parentId',
            select: 'name'
        });
        res.status(200).json({
            message: "User categories retrieved successfully",
            data: userCat
        });
    } catch (error) {
        console.log(error, "Error getting user category for admin");
        res.status(500).json({
            message: "Error getting user category for admin",
            error: error.message
        });
    }
};

// Get Single User Category ... 

const getSingleUserCat = async (req, res) => {
    const { id } = req.params
    try {
        const userCat = await UserCatModel.findById(id).populate({
            path: 'children',
            select: 'name'
        }).populate({
            path: 'parentId',
            select: 'name'
        }).where({
            isDelete: false
        });
        if (!userCat || userCat.isDelete) {
            return res.status(404).json({
                message: "User category not found",
                error: "User category not found"
            });
        }
        res.status(200).json({
            message: "User category retrieved successfully",
            data: userCat
        });
    } catch (error) {
        console.log(error, "Error getting single user category");
        res.status(500).json({
            message: "Error getting single user category",
            error: error.message
        });
    }   
};


module.exports = {
    createUserCat,
    editUserCat,
    deleteUserCat,
    getAllUserCat,
    getUserCatForAdmin,
    getSingleUserCat
}