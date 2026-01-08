const express= require("express");
const router= express.Router();
const wrapAsync= require("../utils/wrapAsync.js");
const {isLoggedIn, isOwner,validationListing}= require("../middleware.js");
const listingController= require("../controllers/listings.js");


router.route("/")
.get(wrapAsync(listingController.index))  // index route (view all listing)
.post(isLoggedIn,validationListing, wrapAsync(listingController.createListing));// create route

//create form 
router.get("/new",isLoggedIn, listingController.renderNewForm);

router.route("/:id")
.put(isLoggedIn,isOwner, validationListing, wrapAsync(listingController.editListing)) //edit route
.delete(isLoggedIn,isOwner, wrapAsync(listingController.deleteListing))// delete route
.get(wrapAsync(listingController.showListing));// show route (view specific listing)


//Edit form
router.get("/:id/edit",isLoggedIn,isOwner, wrapAsync(listingController.renderEditForm));


module.exports=router;