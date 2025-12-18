const mongoose = require("mongoose");
const data = require("./data.js");
const Listing = require("../models/listing.js");
const mbxGeocoding = require("@mapbox/mapbox-sdk/services/geocoding");
require('dotenv').config({ path: '../.env' });
const mapToken = process.env.MAP_TOKEN;
const geocodingClient = mbxGeocoding({ accessToken: mapToken });

const MONGO_URL = "mongodb://127.0.0.1:27017/wanderlust";

main()
  .then(() => {
    console.log("connected to DB");
  })
  .catch((err) => {
    console.log(err);
  });

async function main() {
  await mongoose.connect(MONGO_URL);
}

const initDB = async () => {
  await Listing.deleteMany({});

  for (let listing of data.data) {
    try {
      let response = await geocodingClient
        .forwardGeocode({
          query: listing.location,
          limit: 1,
        })
        .send();

      listing.geometry = response.body.features[0].geometry;
      listing.owner = "663d3355816d0f7d4e1d6dc4"; // Ensure this is a valid User ObjectId from your DB
      
      const newListing = new Listing(listing);
      await newListing.save();
      console.log(`Saved: ${listing.title}`);
    } catch (err) {
      console.error(`Failed to process: ${listing.title}`, err);
    }
  }

  console.log("Data was initialized with geocoding.");
};

initDB().then(() => {
  mongoose.connection.close();
});