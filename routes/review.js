const express= require('express');
const router= express.Router({mergeParams: true});
const wrapAsync= require("../utils/wrapAsync.js");
const ExpressError=require("../utils/ExpressError.js");
const Listing= require("../models/listing.js");
const Review= require("../models/review.js");
const {reviewSchema}= require("../schema.js");

const validationReview = (req,res,next)=>{
    let {error}= reviewSchema.validate(req.body);
    if(error){
        let errMsg= error.details.map((el)=> el.message).join(",");
        throw new ExpressError(400, errMsg);
    }
    else{
        next();
    }
};

// review (post route)
router.post("/",validationReview, wrapAsync(async (req,res)=>{
    let {id}= req.params;
    let listing= await Listing.findById(id);
    let newReview= new Review(req.body.review);

    listing.reviews.push(newReview);

    await newReview.save();
    await listing.save();
    req.session.flash={success: "New Review Created!"};
    res.redirect(`/listings/${id}`);
}));

//review (delete route)
router.delete("/:reviewId", wrapAsync(async(req,res)=>{
    let{id,reviewId}= req.params;

    await Listing.findByIdAndUpdate(id, {$pull: {reviews: reviewId}});
    await Review.findByIdAndDelete(reviewId);
    req.session.flash={success: "Review Deleted!"};
    res.redirect(`/listings/${id}`);
}));

module.exports= router;
