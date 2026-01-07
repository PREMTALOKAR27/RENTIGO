const mongoose= require("mongoose");
const Schema=mongoose.Schema;
const Review= require("./review.js");


const listingSchema= new Schema({
    title: {
        type: String,
        required: true
    },

    description:{
        type: String
    },

    image: {
        filename: String,
        Url:String,
        type: String,
        default: "https://images.unsplash.com/photo-1765802249797-b285e210d8b6?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDIxfEZ6bzN6dU9ITjZ3fHxlbnwwfHx8fHw%3D",
        set: (v)=> v==="" ? "https://images.unsplash.com/photo-1765802249797-b285e210d8b6?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDIxfEZ6bzN6dU9ITjZ3fHxlbnwwfHx8fHw%3D" : v
    },

    price:{
        type: Number
    },

    location: {
        type: String
    },

    country: {
        type: String
    },

    reviews: [
        {
            type: Schema.Types.ObjectId,  
            ref:"Review"
        }
      
    ],

    owner:{
        type: Schema.Types.ObjectId,
        ref:"User"
    },
});


listingSchema.post("findOneAndDelete", async(listing)=>{
    if(listing){
        await Review.deleteMany({_id : {$in: listing.reviews}});
    }
});

const Listing = mongoose.model("Listing", listingSchema);
module.exports=Listing;