const express= require('express');
const router= express.Router();
const wrapAsync = require('../utils/wrapAsync.js');
const { saveRedirectUrl } = require('../middleware.js');
const userController= require("../controllers/users.js");

router.route("/signup")
.get(userController.renderSignupForm)    // signup form route
.post(wrapAsync( userController.signup));// signup route

router.route("/login")
.get(userController.renderLoginForm)        // login from route
.post(saveRedirectUrl,userController.login);// login route


//logout route
router.get("/logout",userController.logout);


module.exports= router;