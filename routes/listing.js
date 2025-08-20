const express= require("express");
const router =  express.Router();
const wrapAsync= require("../utils/wrapAsync.js");
const {listingSchema} =require("../schema.js");
const ExpressError= require("../utils/ExpressError.js");
const Listing= require("../models/listing.js");
const  {isLoggedIn} =require("../middleware.js");
const Controller=require("../Controllers/listings.js");
const multer= require("multer")
const upload= multer({dest: "uploads/"});


const validateListing=(req,res,next)=>{
    let {error}= listingSchema.validate(req.body);
    if(error){
        let errMsg=error.details.map((el)=> el.message).join(",");
        throw new ExpressError(400,errMsg);
    }else{
        next();
    }
};


router
 .route("/")
 .get(wrapAsync(Controller.index))
 .post(validateListing,isLoggedIn,wrapAsync(Controller.createListing))
  .post(upload.single("listingImage"),(req,res)=>{
    res.send(req.file)
  });
 
// new form route
 router.get("/new" ,isLoggedIn,Controller.renderNewForm);


    //show route
router
 .route("/:id")
 .get(wrapAsync(Controller.showListing))
 .put( isLoggedIn,validateListing,wrapAsync(Controller.updateListing
))
.delete(isLoggedIn,wrapAsync(Controller.destroyListing)
);
 

//edit route
router.get("/:id/edit",isLoggedIn,wrapAsync(Controller.editListing
));

module.exports= router;


