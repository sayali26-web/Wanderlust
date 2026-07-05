const mongoose = require("mongoose");
const initData = require("./data.js");
const Listing = require("../models/listing.js");
const MONGO_URL = "mongodb://127.0.0.1:27017/wanderlust";

main().then(() => {
    console.log("Connected to database");
}).catch((err) => {
    console.log(err);
});


//connect to database(3)
async function main() {
    await mongoose.connect(MONGO_URL);
} 

const initDB = async () => {
    await Listing.deleteMany({});
    initData.data = initData.data.map((obj) => ({...obj, owner:'6a401cbf17325ed7cf5ff7dc'}));
    await Listing.insertMany(initData.data);
    console.log("Database was initialized");
};

initDB();