const CarCategoryModel = require("../model/CarCat.model");
const CarInfoModel = require("../model/CarInfo.model");


// Create Car Category...

const createCarCategory = async (req, res) => {
    const { type, isParent, parentId } = req.body;
    try {
        const CarCategory = {
            type,
            isParent,
            parentId: parentId ? parentId : null,
            children: []
        }
        const newCarCategory = await CarCategoryModel.create(CarCategory);

        if(!isParent){
            const parentCarCategory = await CarCategoryModel.findById(parentId);
            parentCarCategory.children.push(newCarCategory._id);
            await parentCarCategory.save();
        }        
        res.status(201).json({
            message: "Car Category created successfully",
            data: newCarCategory
        })
    } catch (error) {
        res.status(500).json({ message: "Error creating car category" });
    } 
};

// Edit Car Category...

const editCarCategory = async (req, res) => {
    const { type, isParent, parentId } = req.body;
    const { id } = req.params;
    try {
        const foundCarCategory = await CarCategoryModel.findById(id);
        if(!foundCarCategory || foundCarCategory.isDelete) {
            return res.status(404).json({ message: "Car Category not found" });
        }
        foundCarCategory.type = type || foundCarCategory.type;
        foundCarCategory.isParent = isParent === undefined ? foundCarCategory.isParent : isParent;

        let parentCarCategory = null;

        if(parentId) {
          parentCarCategory = await CarCategoryModel.findById(parentId);
          if(!parentCarCategory) {
            return res.status(404).json({ message: "Parent Car Category not found" });
          }
        }

        const foundParentIdStr = foundCarCategory.parentId ? foundCarCategory.parentId.toString() : null;
        
        if(!isParent && parentId && parentId !== foundParentIdStr) {
            if(parentCarCategory){
                parentCarCategory.children.push(foundCarCategory._id);
                foundCarCategory.parentId = parentId;
            }
        }
        if (isParent && !parentId && parentCarCategory) {
            parentCarCategory.children = parentCarCategory.children.filter((item) => item.toString() !== foundCarCategory._id.toString());
            foundCarCategory.parentId = null;
        }
        if (parentCarCategory) {
            await parentCarCategory.save();
        }

        await foundCarCategory.save();

        res.status(200).json({ 
            message: "Car Category updated successfully",
            data: foundCarCategory
        });
    } catch (error) {
        console.error("error", error);
        res.status(500).json({ 
            message: "Error editing car category",
            error: error.message
        });
    }
};

// Get all car categories... 

const getCarCategories = async (req, res) => {
    try {
        const carCategories = await CarCategoryModel.find({isActive: true}).populate({
            path: 'children',
            select: 'type isParent'
        }).populate({
            path: 'parentId',
            select: 'type'
        });
        res.status(200).json({
            message: "Car categories retrieved successfully",
            data: carCategories
        });
    } catch (error) {
        console.error("error", error);
        res.status(500).json({
            message: "Error fetching car categories",
            error: error.message
        });
    }
};

// Get Info for Admin ...
const getCarCategoryInfoAdmin = async (req, res) => {
    try {
        const CarCategory = await CarCategoryModel.findById({isDelete: false}).populate({
            path: 'children',
            select: 'type isParent'
        }).populate({
            path: 'parentId',
            select: 'type'
        });
        res.status(200).json({
            message: "Car category info retrieved successfully",
            data: CarCategory
        })
    } catch (error) {
        console.error("error", error);
        res.status(500).json({
            message: "Error fetching car category info",
            error: error.message
        });
    }
};

// Get Single Car Category...

const getCarCategory = async (req, res) => {
    const { id } = req.params;
    try {
        const CarCategory = await CarCategoryModel.findById(id).populate({
            path: 'parentId',
            select: 'type'
        }).populate({
            path: 'children',
            select: 'type'
        }).where({
            isDelete: false
        });
        if (!CarCategory || CarCategory.isDelete) {
            return res.status(404).json({
                message: "Car category not found",
                error: "Car category not found"
            });
        }
        res.status(200).json({
            message: "Car category retrieved successfully",
            data: CarCategory
            });
    } catch (error) {
        console.error("error", error);
        res.status(500).json({
            message: "Error fetching car category",
            error: error.messag
        });   
    }
};

// Delete Car Category...

const deleteCarCategory = async (req, res) => {
    const categoryId = req.params;
    try {
        const CarCategory = await CarCategoryModel.findById(categoryId).where({isDelete: false}).lean();
        if(!CarCategory) {
            return res.status(404).json({ 
            message: "Car Category not found",
            error: "Car Category not found"
            });
        };
        const list = new Set();

        //Rekursiv funksiya
        async function treeFunction(id) {
            list.add(id.toString());
            if(CarCategory?.children?.length){
                for (const childId of CarCategory.children){
                    await treeFunction(childId);
                }
            }
        }

        await treeFunction(categoryId);

        const CarCategoryIds = Array.from(list);

        //Delete Category 
        await CarCategoryModel.deleteMany(
            { _id: { $in: CarCategoryIds } }
        );
        // Delete CarInfo
        await CarInfoModel.deleteMany(
            { categoryId: { $in: CarCategoryIds } }
        );
        res.status(200).json({
            message: "Car Category deleted successfully",
            data: CarCategoryIds
        })

    } catch (error) {
        res.status(500).json({ message: "Error deleting car category" });
    }
};


module.exports = {
    createCarCategory,
    editCarCategory,
    getCarCategories,
    getCarCategoryInfoAdmin,
    getCarCategory,
    deleteCarCategory
}
