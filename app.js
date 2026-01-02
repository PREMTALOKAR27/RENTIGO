const express= require("express");
const app=express();
const Listing= require("./models/listing.js");
const path= require("path");
const methodOverride=require("method-override");
const ejsMate= require("ejs-mate");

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


// root route
app.get("/",(req,res)=>{
    res.send("Welcome to root page");
});

//view all listing (index route)
app.get("/listings", async (req,res)=>{
    let allListings= await Listing.find();
    res.render("./listings/index.ejs", {allListings});
});


//add new listing (new route) 
app.get("/listings/new", (req,res)=>{
    res.render("./listings/new.ejs");
});
//create route
app.post("/listings",async (req,res)=>{
    const newListing= new Listing(req.body.listing);
    await newListing.save();
    res.redirect("/listings");
});


//Edit route
app.get("/listings/:id/edit", async (req,res)=>{
    let {id}=req.params;
    let listing=await Listing.findById(id);
    res.render("./listings/edit.ejs",{listing});
});

app.put("/listings/:id", async (req,res)=>{
    let {id}=req.params;
    await Listing.findByIdAndUpdate(id, {...req.body.listing});
    res.redirect(`/listings/${id}`);
});


// DELETE route
app.delete("/listings/:id", async (req,res)=>{
    let {id}= req.params;
    await Listing.findByIdAndDelete(id);
    res.redirect("/listings");
});


// view specific listing (show route)
app.get("/listings/:id", async(req,res)=>{
    let {id}= req.params;
    let listing= await Listing.findById(id);
    res.render("./listings/show.ejs", {listing});
});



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

// listen 
app.listen(8080, ()=>{
    console.log("Server running at port 8080");
});