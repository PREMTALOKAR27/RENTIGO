if(process.env.NODE_ENV != "production"){
    require("dotenv").config();
}


const express= require("express");
const app=express();
const path= require("path");
const methodOverride=require("method-override");
const ejsMate= require("ejs-mate");
const ExpressError=require("./utils/ExpressError.js");
const session= require('express-session');
const MongoStore= require("connect-mongo").default;
const passport= require("passport");
const LocalStrategy= require("passport-local");
const User= require("./models/user.js");


const listingsRouter= require("./routes/listing.js");
const reviewsRouter= require("./routes/review.js");
const userRouter= require("./routes/user.js");
const legalRouter=require("./routes/legal.js");
const bookingRouter= require("./routes/bookings.js");



app.set("view engine", "ejs");
app.set("views", path.join(__dirname,"views"));
app.use(express.urlencoded({extended: true}));
app.use(methodOverride("_method"));
app.engine("ejs", ejsMate);
app.use(express.static(path.join(__dirname, "/public")));

const dbUrl= process.env.ATLASDB_URL;

// create connection with mongodb
const mongoose= require("mongoose");
main().then(()=>{console.log("connected successfuly")})
.catch((err)=> console.log(err));

async function main(){
    await mongoose.connect(dbUrl);
}

const store = MongoStore.create({
  mongoUrl: dbUrl,
  crypto: {
    secret: process.env.SECRET,
  },
  touchAfter: 24 * 3600, // reset session after 24 hr (sec)
});

store.on("error", (err)=>{
    console.log("ERROR in MONGO SESSION STORE", err);
});

const sessionOptions= {
    store,
    secret: process.env.SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
        expires: Date.now() + 7 * 24  * 60 * 60 * 1000,
        //                  days,hr, min , sec , milisec = it is stored for 7 days
        maxAge: 7 * 24  * 60 * 60 * 1000,
        httpOnly: true
    }
};

app.use(session(sessionOptions));

app.use(passport.initialize());
app.use(passport.session());
passport.use(new LocalStrategy(User.authenticate()));
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());

app.use((req,res,next)=>{
    res.locals.flash = req.session.flash || {};
    delete req.session.flash;

    res.locals.currUser=req.user;
    next();
});

app.use("/listings", listingsRouter);
app.use("/listings/:id/reviews", reviewsRouter);
app.use("/", userRouter);
app.use("/",legalRouter);
app.use("/",bookingRouter);

 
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