const express= require("express");
const router= express.Router();
const wrapAsync= require("../utils/wrapAsync.js");
const Listing= require("../models/listing.js");
const {isLoggedIn, isOwner,validationListing}= require("../middleware.js");




//view all listing (index route)
router.get("/", wrapAsync( async (req,res)=>{
    let allListings= await Listing.find();
    res.render("./listings/index.ejs", {allListings});
}));


//add new listing (new route) 
router.get("/new",isLoggedIn, (req,res)=>{
    res.render("./listings/new.ejs");
});
//create route
router.post("/",isLoggedIn,validationListing, wrapAsync(async (req,res,next)=>{
    const newListing= new Listing(req.body.listing);
    newListing.owner=req.user._id;
    await newListing.save();
    req.session.flash={success: "New Listing Created!"};
    res.redirect("/listings");
}));


//Edit route
router.get("/:id/edit",isLoggedIn,isOwner, wrapAsync( async (req,res,next)=>{
    
    let {id}=req.params;
    let listing=await Listing.findById(id);
    if(!listing){
        req.session.flash={
            error: "Listing you requested for does not exits"
        }
        return res.redirect("/listings");
    }
    res.render("./listings/edit.ejs",{listing});

    })
);

router.put("/:id",isLoggedIn,isOwner, validationListing, wrapAsync(async (req,res)=>{
    let {id}=req.params;
    await Listing.findByIdAndUpdate(id, {...req.body.listing});
    req.session.flash={success: "Listing edited!"};
    res.redirect(`/listings/${id}`);
}));


// DELETE route
router.delete("/:id",isLoggedIn,isOwner, wrapAsync(async (req,res)=>{
    let {id}= req.params;
    await Listing.findByIdAndDelete(id);
    req.session.flash={success: "Listing Deleted!"};
    res.redirect("/listings");
}));


// view specific listing (show route)
router.get("/:id", wrapAsync(async(req,res)=>{
    let {id}= req.params;
    let listing= await Listing.findById(id)
    .populate({path: "reviews", populate: { path:"author"}})
    .populate("owner");
    if(!listing){
        req.session.flash={
            error: "Listing you requested for does not exits"
        }
        return res.redirect("/listings");
    }
    res.render("./listings/show.ejs", {listing});
}));



module.exports=router;