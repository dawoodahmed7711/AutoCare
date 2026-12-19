import mongoose from "mongoose" 

const userSchema = new mongoose.Schema({
    username:{
         type:String,
         required : [true , "Please Enter a Valid Username"],
         unique: true
    },
    email:{
        type:String,
        required:[true,"Please Enter a Valid Gmail"],
        unique: true
    },
    password:{
        type:String,
        required:[true , "Please Enter a Valid Username"]
    },
    isVerified:{
        type:Boolean,
        default:false
    },
    isAdmin: {
        type: Boolean,
        default: false
    },
    forgotpasswordToken: String,
    forgotpasswordTokenExpiry: Date,
    VerifyToken: String,
    VerifyTokenExpiry: Date,
   
});
const User =
  mongoose.models.User ||
  mongoose.model("User", userSchema);

export default User;
