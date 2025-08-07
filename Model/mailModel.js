const mongoose = require("mongoose");
const {ObjectId} = mongoose.Schema.Types;
const mailSchema = mongoose.Schema(
   {
    //  Sample: {
    //     type: String, 
    //     required:[true,"please this field is required"]
    //     unique: true,
    //     default:"anything"
    // }

     receiver: {
      type: ObjectId,
      ref: "users",
      required: true,
    },
     sender: {
      type: ObjectId,
      ref: "users",
      required: true,
    },
     subject: {
        type: String,
        required: true,
        minlength: [2,"minimum length should be more than 2 letter words"],
        maxlength: [100, "subject too long"]
    },
    content: {
        type: String,
        required: true
    },
    status: {
       type: String,
       enum: ["unread", "read", "archived"],
       default: "unread"
}
    },


    {
        timestamps: true
    }
);

module.exports = mongoose.model("mail", mailSchema)