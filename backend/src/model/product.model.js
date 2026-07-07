const mongoose=require("mongoose");
const ProductSchema=new mongoose.Schema({
    name:{
        type: String,
        required: true,
        trim:true,
    },
    product_type:{
        type:String,
        required:true,
    },
    product_id:{
        type:Number,
        unique:true,
        required:true,
        min:1,
    },
},
{
    timeStamps:true,
},
);
module.exports=mongoose.model("Product",ProductSchema);