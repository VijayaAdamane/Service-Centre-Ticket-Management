import mongoose from "mongoose";

const userSchema = new mongoose.Schema({

    firstName: {
        type: String,
        required: true
    },

    lastName: {
        type: String,
        required: true
    },

    email: {
        type: String,
        required: true,
        unique: true
    },

    mobile: {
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

        enum: [
            "ADMIN",
            "OWNER",
            "TECHNICIAN",
            "CUSTOMER"
        ],

        required: true
    },

    companyId: {

        type: mongoose.Schema.Types.ObjectId,

        ref: "Company"
    },

    serviceCenterId: {

        type: mongoose.Schema.Types.ObjectId,

        ref: "ServiceCenter"
    },

    profilePhoto: String,

    emailVerified: {

        type: Boolean,

        default: false
    },

    mobileVerified: {

        type: Boolean,

        default: false
    },

    isActive: {

        type: Boolean,

        default: true
    }

}, {

    timestamps: true

});

export default mongoose.model("User", userSchema);