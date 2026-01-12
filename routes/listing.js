const express= require("express");
const router= express.Router();
const wrapAsync= require("../utils/wrapAsync.js");
const {isLoggedIn, isOwner,validationListing}= require("../middleware.js");
const listingController= require("../controllers/listings.js");
const bookingController= require("../controllers/bookings.js");
const multer= require("multer");
const {storage}= require("../cloudConfig.js");
const upload= multer({storage});



router.route("/")
.get(wrapAsync(listingController.index))  // index route (view all listing)
.post(isLoggedIn,upload.single("listing[image]"),validationListing, wrapAsync(listingController.createListing));// create route

router.get("/mylistings",isLoggedIn,wrapAsync(listingController.showMyListings));// show MyListings route (role= hotel-owner) 

//create form 
router.get("/new",isLoggedIn, listingController.renderNewForm);

router.route("/:id")
.put(isLoggedIn,isOwner,upload.single("listing[image]"), validationListing, wrapAsync(listingController.editListing)) //edit route
.delete(isLoggedIn,isOwner, wrapAsync(listingController.deleteListing))// delete route
.get(wrapAsync(listingController.showListing));// show route (view specific listing)


//Edit form
router.get("/:id/edit",isLoggedIn,isOwner, wrapAsync(listingController.renderEditForm));

router.route("/:id/book")
.get(isLoggedIn, wrapAsync(bookingController.renderBookForm)) //book listings form
.post(isLoggedIn, wrapAsync(bookingController.createBooking));// create booking


module.exports=router;