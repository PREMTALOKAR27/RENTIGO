const express= require('express');
const router= express.Router({mergeParams: true});
const wrapAsync= require("../utils/wrapAsync.js");
const Listing= require("../models/listing.js");
const Review= require("../models/review.js");
const {validationReview, isLoggedIn, isReviewAuthor}= require("../middleware.js");




// review (post route)
router.post("/",isLoggedIn ,validationReview, wrapAsync(async (req,res)=>{
    let {id}= req.params;
    let listing= await Listing.findById(id);
    let newReview= new Review(req.body.review);
    newReview.author=req.user._id;

    listing.reviews.push(newReview);
    console.log(newReview);
    await newReview.save();
    await listing.save();
    req.session.flash={success: "New Review Created!"};
    res.redirect(`/listings/${id}`);
}));

//review (delete route)
router.delete("/:reviewId",isLoggedIn,isReviewAuthor, wrapAsync(async(req,res)=>{
    let{id,reviewId}= req.params;

    await Listing.findByIdAndUpdate(id, {$pull: {reviews: reviewId}});
    await Review.findByIdAndDelete(reviewId);
    req.session.flash={success: "Review Deleted!"};
    res.redirect(`/listings/${id}`);
}));

module.exports= router;
