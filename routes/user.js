const express= require('express');
const router= express.Router();
const User= require("../models/user.js");
const wrapAsync = require('../utils/wrapAsync.js');
const passport= require("passport");
const { saveRedirectUrl } = require('../middleware.js');

//signup  route
router.get("/signup", (req,res)=>{
    res.render("users/signup.ejs");
});


router.post("/signup",wrapAsync( async (req,res)=>{
    try{
        let {username,email,password}= req.body;
        const newUser={username,email};
        const registerUser=await User.register(newUser,password);

        req.logIn(registerUser, (err)=>{
          req.session.flash={
            success: "Welcome to wanderlust!"
          };
          res.redirect("/listings");   
        })

        console.log(registerUser);
    }
    catch(err){
        req.session.flash={
            error: err.message
        }
        res.redirect("/signup");
    }

}));


// login route
router.get("/login", (req,res)=>{
    res.render("users/login.ejs");
}); 

router.post("/login",saveRedirectUrl, (req, res,next) => {
  passport.authenticate("local", (err,user, info) => {
    if (!user) {
      req.session.flash={
        error: info.message
      }
      return res.redirect("/login");
    }

    req.logIn(user, (err) => {
      if (err) return next(err);

      req.session.flash={
      success:"welcome back to wanderlust !"
      }

      let redirectUrl= res.locals.redirectUrl || "/listings";
      return res.redirect(redirectUrl);
    });
   
    
  })(req,res,next);
});



//logout route
router.get("/logout",(req,res,next)=>{
  req.logout((err)=>{
    if(err) return next(err);

    req.session.flash={
      success: "you are logged out !"
    }
    res.redirect("/listings");
  });
});

module.exports= router;