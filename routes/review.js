const express= require("express");
const router = express.Router({ mergeParams: true });

const wrapAsync= require("../utils/wrapAsync.js");
const ExpressError = require("../utils/ExpressError.js");
const {reviewSchema} =require("../schema.js");
const Review= require("../models/review.js");
const Listing= require("../models/listing.js");
const reviewController= require("../Controllers/reviews.js");

// const validateReview = (req, res, next) => {
//   let { error } = reviewSchema.validate(req.body);
//   if (error) {
//     let errMsg = error.details.map((el) => el.message).join(",");
//     throw new ExpressError(400, errMsg); // This will be caught by error.ejs
//   } else {
//     next();
//   }
// };

// Reviews post route
router.post("/" , wrapAsync (reviewController.createreview

));


//delete route review
router.delete("/:reviewId", wrapAsync(reviewController.deleteReview
));
module.exports=router;
