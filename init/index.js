const mongoose = require("mongoose");
const initData = require("./data.js");
const Listing = require("../models/listing.js");

const MONGO_URL =
  "mongodb+srv://aman965452_db_user:x6njFeZuo1dj8Drk@cluster0.46gml6r.mongodb.net/";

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
  initData.data = initData.data.map((obj) => ({
    ...obj,
    owner: "6b0d998f617d0d7d03728fd8",
  }));
  await Listing.insertMany(initData.data);
  console.log("data was initialized");
};

initDB();
