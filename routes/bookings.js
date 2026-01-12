const express= require("express");
const router= express.Router();
const wrapAsync= require("../utils/wrapAsync.js");
const {isLoggedIn, isOwner}= require("../middleware.js");
const bookingsController = require("../controllers/bookings");

router.get("/mybookings",isLoggedIn,wrapAsync(bookingsController.renderMyBooking)); // show my bookings (role=guest)
router.post("/mybookings/:id",isLoggedIn,wrapAsync(bookingsController.changeMyBookingStatus)); // change mybooking status (role=guest)
router.delete("/mybookings/:id",isLoggedIn, wrapAsync(bookingsController.deleteMyBooking)); // remove my booking (role= guest)

router.get("/ownerbookings",isLoggedIn, wrapAsync(bookingsController.renderOwnerBooking));// show ower bookings (role = hotel-owner)

router.post("/ownerbookings/:id", isLoggedIn,isOwner, wrapAsync(bookingsController.changeOwnerBookingStatus));//change owner booking status (role= hotel-owner)

module.exports=router;