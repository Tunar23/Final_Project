const { default: mongoose } = require("mongoose");

const CarCategorySchema = mongoose.Schema({
    type: {
        type: String,
        required: true,
        trim: true
    },
    isParent: {
        type: Boolean,
        default: false
    },
    parentId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "CarCategory",
        default: null
    },
    children: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: "CarCategory",
            required: true
        }
    ],
    isActive: {
        type: Boolean,
        default: true
    },
    isDelete: {
        type: Boolean,
        default: false
    }
}, {timestamps: true});

module.exports = CarCategorySchema;