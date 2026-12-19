import mongoose from "mongoose";


const carSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },

  brand:{
    type:String,
    required:[true,"Please Enter Your Car Brand Name"]
  } ,
  model:{ 
    type:String,
    required:[true,"Please Enter Your Car Model Name"]
},
  year: {
    type:Number,
     required:true,
  },
  variant: {
    type:String,
    required:true
},

  fuelType: {
    type:String,
    required:true
  },
  transmission: {
    type:String,
    required:true,
  },
  currentMileage: {
    type:Number,
    required:true,
  }
});
const Car =
  mongoose.models.car ||
  mongoose.model("car", carSchema);

export default Car;
