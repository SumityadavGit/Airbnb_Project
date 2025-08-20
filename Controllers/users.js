const User=require("../models/user");


module.exports.renderSignUp=(req, res) => {
    res.render("users/signup");
};


module.exports.signup=async(req,res)=>{
    let {username,email,password}= req.body;
     const newUser= new User({email,username,password});
     const registeredUser=await User.register(newUser,password);
     console.log(registeredUser);
     req.login(registeredUser,(err)=>{
        if(err){
            return next(err);
        }
     req.flash("succes", "User was registered");
      res.redirect("/listings");
    
     }
    )
};

module.exports.renderLoginForm=(req,res)=>{
res.render("users/login");
};


module.exports.login=(req, res) => {
        req.flash("success", "welcome back");
        let redirectUrl=res.locals.redirectUrl ||"/listings";
        res.redirect(redirectUrl);
       };

module.exports.logout=(req,res,next)=>{
    req.logout((err)=>{
        if(err){
        return next(err)
        }
        req.flash("success" ," you are logout ");
          res.redirect("/listings");
    })};

