class HomeController{
 Home(req,res){
    res.render("index",{
        title:"this is title page"
    })
 }
}

module.exports=new HomeController()