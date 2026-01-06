const express= require("express");
const app=express();
const path= require("path");
const methodOverride=require("method-override");
const ejsMate= require("ejs-mate");
const ExpressError=require("./utils/ExpressError.js");
const session= require('express-session');


const listings= require("./routes/listing.js");
const reviews= require("./routes/review.js");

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



const sessionOptions= {
    secret: "mysupersecret",
    resave: false,
    saveUninitialized: true,
    cookie: {
        expires: Date.now() + 7 * 24  * 60 * 60 * 1000,
        //                  days,hr, min , sec , milisec = it is stored for 7 days
        maxAge: 7 * 24  * 60 * 60 * 1000,
        httpOnly: true
    }
};

app.use(session(sessionOptions));



// root route
app.get("/",(req,res)=>{
    res.send("Welcome to root page");
});

app.use((req,res,next)=>{
    res.locals.flash = req.session.flash || {};
    delete req.session.flash;
    next();
});

app.use("/listings", listings);
app.use("/listings/:id/reviews", reviews);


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