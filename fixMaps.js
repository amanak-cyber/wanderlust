require("dotenv").config();
const mongoose = require("mongoose");
const Listing = require("./models/listing.js");

async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/wanderlust");

  // sirf wo listings jinki location khali hai
  const listings = await Listing.find({ "geometry.coordinates.0": { $exists: false } });

  for (const listing of listings) {
    const place = encodeURIComponent(`${listing.location}, ${listing.country}`);
    const url = `https://api.mapbox.com/geocoding/v5/mapbox.places/${place}.json?limit=1&access_token=${process.env.MAP_TOKEN}`;
    const data = await (await fetch(url)).json();

    if (data.features?.length) {
      await Listing.updateOne({ _id: listing._id }, { geometry: data.features[0].geometry });
      console.log("Fixed:", listing.title);
    } else {
      console.log("Nahi mili:", listing.title, data.message || "");
    }
  }

  await mongoose.disconnect();
}

main().catch(async (err) => {
  console.log(err);
  await mongoose.disconnect();
});