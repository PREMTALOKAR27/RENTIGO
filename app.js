const express= require("express");
const app=express();
const Listing= require("./models/listing.js");
const path= require("path");
const methodOverride=require("method-override");
const ejsMate= require("ejs-mate");
const wrapAsync= require("./utils/wrapAsync.js");
const ExpressError=require("./utils/ExpressError.js");
const {listingSchema,reviewSchema}= require("./schema.js");
const Review= require("./models/review.js");

app.set("view engine", "ejs");
app.set("views", path.join(__dirname,"views"));
app.use(express.urlencoded({extended: true}));
app.use(methodOverride("_method"));
app.engine("ejs", ejsMate);
app.use(express.static(path.join(__dirname, "/public")));

// create connection with mongodb
const mongoose= require("mongoose");
main().then(()=>{console.log("connected successfuly")})
.catch((err)=> console.log(err));

async function main(){
    await mongoose.connect("mongodb://127.0.0.1:27017/wanderlust");
}


const validationListing = (req,res,next)=>{
    let {error}= listingSchema.validate(req.body);
    if(error){
        let errMsg= error.details.map((el)=> el.message).join(",");
        throw new ExpressError(400, errMsg);
    }
    else{
        next();
    }
};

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
// root route
app.get("/",(req,res)=>{
    res.send("Welcome to root page");
});

//view all listing (index route)
app.get("/listings", wrapAsync( async (req,res)=>{
    let allListings= await Listing.find();
    res.render("./listings/index.ejs", {allListings});
}));


//add new listing (new route) 
app.get("/listings/new", (req,res)=>{
    res.render("./listings/new.ejs");
});
//create route
app.post("/listings",validationListing, wrapAsync(async (req,res,next)=>{
    const newListing= new Listing(req.body.listing);
    await newListing.save();
    res.redirect("/listings");
}));


//Edit route
app.get("/listings/:id/edit", wrapAsync( async (req,res,next)=>{
    
    let {id}=req.params;
    let listing=await Listing.findById(id);
    res.render("./listings/edit.ejs",{listing});

    })
);

app.put("/listings/:id", validationListing, wrapAsync(async (req,res)=>{
    let {id}=req.params;
    await Listing.findByIdAndUpdate(id, {...req.body.listing});
    res.redirect(`/listings/${id}`);
}));


// DELETE route
app.delete("/listings/:id", wrapAsync(async (req,res)=>{
    let {id}= req.params;
    await Listing.findByIdAndDelete(id);
    res.redirect("/listings");
}));


// view specific listing (show route)
app.get("/listings/:id", wrapAsync(async(req,res)=>{
    let {id}= req.params;
    let listing= await Listing.findById(id).populate("reviews");
    res.render("./listings/show.ejs", {listing});
}));

// review (post route)
app.post("/listings/:id/reviews",validationReview, wrapAsync(async (req,res)=>{
    let {id}= req.params;
    let listing= await Listing.findById(id);
    let newReview= new Review(req.body.review);

    listing.reviews.push(newReview);

    await newReview.save();
    await listing.save();

    res.redirect(`/listings/${id}`);
}));

//review (delete route)
app.delete("/listings/:id/reviews/:reviewId", wrapAsync(async(req,res)=>{
    let{id,reviewId}= req.params;

    await Listing.findByIdAndUpdate(id, {$pull: {reviews: reviewId}});
    await Review.findByIdAndDelete(reviewId);
    
    res.redirect(`/listings/${id}`);
}));



/*
//testListing route
app.get("/testListing", async (req,res)=>{
    let sampleListing=new Listing({
        title: "My New Villa",
        description: "By the beach",
        price: 1200,
        location: "Calangute, Goa",
        country: "India"
    });

    await sampleListing.save();
    console.log("sample was saved");
    res.send("successful");
});
*/

// handle all unmatch route 
app.use((req, res, next) => {
    next(new ExpressError(404, "Page Not Found"));
});

// custom error handler
app.use((err,req,res,next)=>{
    let {statusCode=500,message="something went wrong!"}=err;
    res.status(statusCode).render("error.ejs",{message,statusCode});
});

// listen 
app.listen(8080, ()=>{
    console.log("Server running at port 8080");
});