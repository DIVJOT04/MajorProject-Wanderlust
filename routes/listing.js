const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync.js");
const Listing = require("../models/listing.js");
const { isLoggedIn, isOwner, validateListing } = require("../middleware.js");
const listingController = require("../controllers/listings.js");
const multer = require("multer");
const { storage } = require("../cloudConfig.js");
const upload = multer({ storage });

router.route("/").get(wrapAsync(listingController.index)).post(
  isLoggedIn,

  upload.single("listing[image][url]"),
  validateListing,
  wrapAsync(listingController.createLisitng)
);

//NEW ROUTE
router.get("/new", isLoggedIn, listingController.renderNewForm);

router
  .route("/:id")
  .get(wrapAsync(listingController.showListing))
  .put(
    isLoggedIn,
    isOwner,
    upload.single("listing[image][url]"),
    validateListing,
    wrapAsync(listingController.updateListing)
  )
  .delete(isLoggedIn, isOwner, wrapAsync(listingController.destroyListing));

//wherever we do changes in the database, we will use async and await because it takes time to load data in the database.

//CREATE ROUTE
//we made object in new.ejs and then we access the object key value pair rather than many different properties, which will be lengthier to write
//creating a new listing and saving it in the database with newListing.save()

// EDIT ROUTE
router.get(
  "/:id/edit",
  isLoggedIn,
  isOwner,
  wrapAsync(listingController.renderEditForm)
);

//UPDATE ROUTE
//by (...req.body.listing we deconstruct the entire body of our listings)

//DELETE ROUTE

module.exports = router;
