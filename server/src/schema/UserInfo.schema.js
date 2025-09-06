const { default: mongoose } = require('mongoose');


const UserInfoSchema = mongoose.Schema({
    username: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true  
    },
     role: {
        type: String,
        enum: ["Admin", "CarRenter", "Customer"],
        default: "Customer"
    },
    isActive: {
        type: Boolean,
        default: true
    },
    isDelete: {
        type: Boolean,
        default: false
    }
});

module.exports = UserInfoSchema;