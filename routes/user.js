const express= require('express');
const router= express.Router();
const User= require("../models/user.js");
const wrapAsync = require('../utils/wrapAsync.js');
const passport= require("passport");

//signup form route
router.get("/signup", (req,res)=>{
    res.render("users/signup.ejs");
});

// sing up route
router.post("/signup",wrapAsync( async (req,res)=>{
    try{
        let {username,email,password}= req.body;
        const newUser={username,email};
        const registerUser=await User.register(newUser,password);
        req.session.flash={
            success: "Welcome to wanderlust!"
        };
        console.log(registerUser);
        res.redirect("/listings");        
    }
    catch(err){
        req.session.flash={
            error: err.message
        }
        res.redirect("/singup");
    }

}));


// login form route
router.get("/login", (req,res)=>{
    res.render("users/login.ejs");
}); 

router.post("/login", (req, res,next) => {
  passport.authenticate("local", (err,user, info) => {
    if (!user) {
      req.session.flash={
        error: info.message
      }
      return res.redirect("/login");
    }

    req.logIn(user, () => {
      req.session.flash={
        success:"welcome back to wanderlust !"
      }
      res.redirect("/listings");
    });
  })(req,res,next);
});


module.exports= router;