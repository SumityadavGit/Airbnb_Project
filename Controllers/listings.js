const Listing = require("../models/listing");


 module.exports.index=async(req,res)=>{
    const allListings=await Listing.find({});
    res.render("listings/index.ejs", {allListings});
    };


 module.exports.renderNewForm= (req,res)=>{
    res.render("listings/new.ejs");
 };


module.exports.showListing=async(req,res)=>{
        let {id}=req.params;
     const listing =await Listing.findById(id)
     .populate("reviews")
     .populate("owner");
     if(!listing){
        req.flash("error", "listing does not exist!");
       return res.redirect("/listings");
     }
     console.log( "owner objectId", listing.owner);
     res.render("listings/show.ejs", {listing});
    };


   module.exports.createListing=async(req,res)=>{
       const  newListing=new Listing(req.body.listing);
       newListing.owner=req.user_id;
       await newListing.save();
       req.flash("success", " new Listing Created!");
        res.redirect("/listings");
    };


    module.exports.editListing=async(req,res)=>{
      let {id}=req.params;
     const listing =await Listing.findById(id);
res.render("listings/edit.ejs",{listing});
};


module.exports.updateListing=async(req,res)=>{
     let {id}=req.params;
     await Listing.findByIdAndUpdate(id,{...req.body.listing});
     res.redirect(`/listings/${id}`);
};


module.exports.destroyListing=async(req,res)=>{
   let {id}=req.params;
   let deletedListing =await Listing.findByIdAndDelete(id);
   console.log(deletedListing);
   req.flash("success", "  Listing Deleted!");
   res.redirect("/listings");
};