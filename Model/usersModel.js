const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const UsersSchema = mongoose.Schema(
   {
    
/// title is an example of a data field structure
   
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
        required: true
    },
     password: {
        type: String,
        required: true
    },
  
   },


    {
        timestamps: true
    }
);
// UserSchema.pre("save", async function (next) {
//   try {
//     const salt = await bcrypt.genSalt(10);
//     const hashedPassword = await bcrypt.hash(this.password, salt);
//     this.password = hashedPassword;
//     next();
//   } catch (error) {
//     next(error);
// }
// });
UsersSchema.pre("save", async function (next) {
  try {
    if (!this.isModified("password")) return next();

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(this.password, salt);
    this.password = hashedPassword;
    next();
  } catch (error) {
    next(error);
  }
});

module.exports = mongoose.model("users", UsersSchema)