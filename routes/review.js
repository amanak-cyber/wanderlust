const express = require("express");
const router = express.Router({ mergeParams: true });   //  mergeParams
const wrapAsync = require("../utils/wrapAsync");
const ExpressError = require("../utils/ExpressError.js");  
const Review = require("../models/review.js");    
const Listing = require("../models/listing");          //  Review model
const {validateReview, isLoggedIn, isReviewAuthor} = require("../middleware.js");
const reviewController = require("../controllers/reviews.js");

// POST REVIEW ROUTE
router.post("/", 
    isLoggedIn,
    validateReview, wrapAsync(reviewController.createReview));

// DELETE REVIEW ROUTE
router.delete("/:reviewId", 
    isLoggedIn,
    isReviewAuthor,
    wrapAsync(reviewController.destroyReview));

module.exports = router;