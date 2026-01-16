const Listing= require("../models/listing.js");
const NodeGeocoder = require("node-geocoder");
const clodinary= require("cloudinary").v2;

const options = {
  provider: "opencage",
  apiKey: process.env.OPENCAGE_API_KEY,
};
const geocoder = NodeGeocoder(options);


module.exports.index= async (req,res)=>{
    const { search, priceFilter, category } = req.query;
    
    let query={};
    let sortOption={};

    if (category && category.trim() !== "") {
        query.category = category;
    }

    //search logic
    if(search && search.trim() !== ""){
        query={
            $or:[
                {title: {$regex: search, $options: "i"}},
                {location:{$regex: search, $options: "i"}},
                {country: {$regex: search, $options: "i"}}
            ],
        };
    }

    //price sort logic
    if(priceFilter== "lth"){
        sortOption= {price:1};
    }
    else if(priceFilter=="htl"){
        sortOption={price: -1};
    }
    else{
        sortOption={};
    }
    
    const allListings= await Listing.find(query).sort(sortOption);
    res.render("./listings/index.ejs", {allListings});
};



module.exports.renderNewForm= (req,res)=>{
    res.render("./listings/new.ejs");
};




module.exports.createListing= async (req,res,next)=>{
    
    let url=req.file.path;
    let filename=req.file.filename;
    const newListing= new Listing(req.body.listing);
    newListing.owner=req.user._id;
    newListing.image={url,filename};   
    
    // Geocode the location to get coordinates
    try {
        if(newListing.location) {
            const results = await geocoder.geocode(newListing.location);
            if(results && results.length > 0) {
                const result = results[0];
                newListing.coordinates = {
                    latitude: parseFloat(result.latitude),
                    longitude: parseFloat(result.longitude)
                };
            }
        }
    } catch (error) {
        console.log("⚠ Geocoding error:", error.message);
    }
    
    await newListing.save();
    req.session.flash={success: "New Listing Created!"};
    res.redirect("/listings");
};




module.exports.renderEditForm= async (req,res,next)=>{
    
    let {id}=req.params;
    let listing=await Listing.findById(id);
    if(!listing){
        req.session.flash={
            error: "Listing you requested for does not exits"
        }
        return res.redirect("/listings");
    }

    res.render("./listings/edit.ejs",{listing});

};




module.exports.editListing=async (req,res)=>{
    let {id}=req.params;

    let listing= await Listing.findByIdAndUpdate(id, {...req.body.listing});

    if(req.body.listing.location !==listing.location){
    try {
        if(req.body.listing.location) {
            const results = await geocoder.geocode(req.body.listing.location);
            if(results && results.length > 0) {
                const result = results[0];
                listing.coordinates = {
                    latitude: parseFloat(result.latitude),
                    longitude: parseFloat(result.longitude)
                };
            } 
        }
    } catch (error) {
        console.log("⚠ Geocoding error:", error.message);
    }
    }

    // update only when image is edited
    if (typeof req.file !=="undefined") {
        let url= req.file.path;
        let filename= req.file.filename;
        listing.image= {url,filename};

        await listing.save();
    }
    await listing.save();
    req.session.flash={success: "Listing edited!"};
    res.redirect(`/listings/${id}`);
};



module.exports.deleteListing= async (req,res)=>{
    let {id}= req.params;
    let listing= await Listing.findById(id);
    if (listing.image && listing.image.filename) {
        await clodinary.uploader.destroy(listing.image.filename);
    }
    await Listing.findByIdAndDelete(id);
    req.session.flash={success: "Listing Deleted!"};
    res.redirect("/listings");
};



module.exports.showListing= async(req,res)=>{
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
};

module.exports.showMyListings=async(req,res)=>{
  let allListings= await Listing.find({owner: req.user._id});
  res.render("listings/myListings.ejs",{allListings});
};