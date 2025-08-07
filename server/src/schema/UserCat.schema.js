const { default: mongoose } = require('mongoose');


const UserCatSchema = mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    isParent: {
        type: Boolean,
        default: false
    },
    parentId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'UserCat',
        default: null
    },
    children: [
       {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'UserCat',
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
});

module.exports = UserCatSchema;