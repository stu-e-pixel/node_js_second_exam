const Authadmin = (req,res,next)=>{
try {
    if(!req.user){
        return res.redirect("/login")
    }
    if(req.user.role !=="admin"){
        return res.redirect("/")
    }

    next()
    
} catch (error) {
    console.log(error);
    return res.redirect("/")
    
}


}

module.exports=Authadmin