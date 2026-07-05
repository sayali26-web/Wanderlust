const Listing = require("../models/listing");

module.exports.index = async (req, res) => {

    let search = req.query.search;

    let allListings;

    if (search) {
        allListings = await Listing.find({
            $or: [
                { title: { $regex: search, $options: "i" } },
                { location: { $regex: search, $options: "i" } },
                { country: { $regex: search, $options: "i" } }
            ]
        });
    } else {
        allListings = await Listing.find({});
    }

    res.render("listings/index.ejs", { allListings });
};

module.exports.renderNewForm = async (req, res) => {
    res.render("listings/new.ejs");
};

module.exports.showListing = async (req, res) => {
    let listing = await Listing.findById(req.params.id).populate({"path": "reviews", "populate": {"path": "author"}}).populate("owner");
    console.log("Listing is: ", listing);
    res.render("listings/show.ejs", { listing });
};

module.exports.createListing = async (req, res) => {

    console.log("Request received");

    let url = req.file.path;
    let filename = req.file.filename;

    console.log("Image uploaded to Cloudinary");

    const location = `${req.body.listing.location}, ${req.body.listing.country}`;

    let coordinates = null;

    try {
        console.log("Starting geocoding...");

        const response = await fetch(
            `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(location)}&format=json&limit=1`,
            {
                headers: {
                    "User-Agent": "wanderlust-app"
                }
            }
        );

        const data = await response.json();

        console.log("Geocoding completed");

        if (data && data.length > 0) {
            coordinates = [
                parseFloat(data[0].lon),
                parseFloat(data[0].lat)
            ];
        }
    } catch (err) {
        console.log("Geocoding error:", err);
    }

    const newListing = new Listing(req.body.listing);

    if (coordinates) {
        newListing.geometry = {
            type: "Point",
            coordinates: coordinates
        };
    }

    newListing.owner = req.user._id;
    newListing.image = { url, filename };

    await newListing.save();

console.log("Listing saved successfully");

// Temporarily remove these two lines
// req.flash("success", "New Listing Created!");
// res.redirect("/listings");

res.send("Listing created successfully");
};
module.exports.renderEditForm = async (req, res) => {
    let { id } = req.params;
    const listing = await Listing.findById(id);
     if (!listing) {
        req.flash("error", "Cannot find that listing!");
        return res.redirect("/listings");
    }

    let originalImageUrl= listing.image.url;
    originalImageUrl = originalImageUrl.replace("/upload", "/upload/w_250");
    res.render("listings/edit.ejs", { listing, originalImageUrl });
};

module.exports.updateListing = async (req, res) => {
    let { id } = req.params;
    let listing = await Listing.findByIdAndUpdate(id, req.body.listing);
    
    if (typeof req.file !== "undefined") {
    let url = req.file.path;
    let filename = req.file.filename;
    listing.image = {url, filename};
    await listing.save();
    }
    req.flash("success", "Listing Updated!");
    res.redirect(`/listings/${id}`);
};

module.exports.destroyListing = async (req, res) => {
    let { id } = req.params;
    let deletedListing = await Listing.findByIdAndDelete(id);
    console.log("Deleted listing is: ", deletedListing);
    req.flash("success", "Listing Deleted!");
    res.redirect("/listings");
};





