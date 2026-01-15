const Listing = require("../models/listing.js");
const Booking= require("../models/booking.js");

module.exports.renderBookForm = async (req,res)=>{
    let {id}= req.params;
    const listing= await Listing.findById(id);
    res.render("booking/book.ejs",{listing});
};


module.exports.createBooking=async (req,res)=>{
    let {id}= req.params;
    let {checkIn, checkOut}= req.body;
    const listing= await Listing.findById(id);

    const conflict = await Booking.findOne({
    listing: id,
    status: "confirmed",
    checkIn: { $lte: checkOut },
    checkOut: { $gte: checkIn }
    });

    if (conflict) {
        req.session.flash={
                error: "Selected dates already booked"
        };
        return res.redirect(`/listings/${id}/book`);
    }

    if(new Date(checkIn) >= new Date(checkOut)){
        req.session.flash={
            error: "Invalid date selection"
        };
        return res.redirect(`/listings/${id}/book`);
    }

    const days =(new Date(checkOut) - new Date(checkIn)) /(1000 * 60 * 60 * 24);

    const totalPrice = days * listing.price;

    const booking=  new Booking({
        listing: id,
        user: req.user._id,
        checkIn,
        checkOut,
        totalPrice
    });
  
    await booking.save();
    res.redirect("/mybookings");  
};

module.exports.renderMyBooking=async (req,res)=>{

    const bookings= await Booking.find({user:req.user._id}).populate("listing");
    res.render("booking/userBooking.ejs",{bookings});

};

module.exports.changeMyBookingStatus=async (req,res)=>{
    let {id}=req.params;
    await Booking.findByIdAndUpdate(id,{status:"cancelled"});
    req.session.flash = { success: "Booking cancelled" };
    res.redirect("/mybookings");
};

module.exports.deleteMyBooking=async (req,res)=>{
    let {id}=req.params;
    await Booking.findByIdAndDelete(id);
    req.session.flash = { success: "Booking removed" };
    res.redirect("/mybookings");
};

module.exports.renderOwnerBooking=async (req,res)=>{
    let ownerId= req.user._id;
    let bookings= await Booking.find()
    .populate({
        path:"listing",
        match: { owner: ownerId }
    })
    .populate("user");

    bookings = bookings.filter((b) => b.listing !== null);
    res.render("booking/owerBooking.ejs",{bookings});
};

module.exports.changeOwnerBookingStatus=async(req,res)=>{
    let {id}= req.params;
    let {status}= req.body;
    await Booking.findByIdAndUpdate(id,{status:status});
    res.redirect("/ownerbookings");
};