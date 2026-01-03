const mongoose= require("mongoose");
const Schema= mongoose.Schema;

let reviewSchema= new Schema({
    comment: {
        type: String
    },

    rating:{
        type: Number,
        min: 0,
        max: 5
    },

    createdAt:{
        type: Date,
        default: Date.now()
    }
});

module.exports= mongoose.model("Review", reviewSchema);