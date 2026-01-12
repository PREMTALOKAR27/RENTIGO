const User= require("../models/user.js");
const passport= require("passport");

module.exports.renderSignupForm= (req,res)=>{
    res.render("users/signup.ejs");
};

module.exports.signup=async (req,res)=>{
    try{
        let {username,email,role,password}= req.body;
        const newUser={username,email,role};
        const registerUser=await User.register(newUser,password);

        req.logIn(registerUser, (err)=>{
          req.session.flash={
            success: "Welcome to Rentigo!"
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

};


module.exports.renderLoginForm=(req,res)=>{
    res.render("users/login.ejs");
};

module.exports.login= (req, res,next) => {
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
      success:"welcome back to Rentigo !"
      }

      let redirectUrl= res.locals.redirectUrl || "/listings";
      return res.redirect(redirectUrl);
    });
   
    
  })(req,res,next);
};

module.exports.logout=(req,res,next)=>{
  req.logout((err)=>{
    if(err) return next(err);

    req.session.flash={
      success: "you are logged out !"
    }
    res.redirect("/listings");
  });
};