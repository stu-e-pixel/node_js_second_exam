const User = require("../../model/user");
const jwt = require("jsonwebtoken");
const bcryptjs = require("bcryptjs");

class AuthejsController {

  async CheckAuth(req,res,next){
    try {
      if(req.user){
        next()
      }else{
        res.redirect("/login")
      }
      
    } catch (error) {
      console.log(error);
      
    }
  }

  async register(req, res) {
    try {
      return res.render("register", {
        title: "this is register page",
      });
    } catch (error) {
      console.log(error);
    }
  }

  async createregister(req, res) {
    try {
      const user = new User({
        name: req.body.name,
        email: req.body.email,
        phone: req.body.phone,
        password: bcryptjs.hashSync(
          req.body.password,
          bcryptjs.genSaltSync(10),
        ),
      });

      const result = await user.save();
      if (result) {
        console.log("register succesfully");
        res.redirect("/login");
      } else {
        console.log("register feild");
        res.redirect("/register");
      }
    } catch (error) {
      console.log(error);
    }
  }

  async login(req, res) {
    try {
      return res.render("login", {
        title: "this is title page",
      });
    } catch (error) {
      console.log(error);
    }
  }

  async createlogin(req, res) {
    try {
      const { email, password } = req.body;

      if (!(email && password)) {
        console.log("place provide email and password");
        res.redirect("/login");
      }
      const user = await User.findOne({ email });

      if (user && (await bcryptjs.compare(password, user.password))) {
        const token = await jwt.sign(
          {
            _id: user.id,
            name: user.name,
            email: user.email,
            role: user.role,
          },
          process.env.JWT_SECRET_KEY,
          {
            expiresIn: "2d",
          },
        );

        // if (token) {
        //   res.cookie("token", token);
        //   console.log("Redirecting to dashboard...");
        //   return res.redirect("/");
        // } else {
        //   console.log("login failed");
        // }

        res.cookie("token",token,{
          httpOnly:true
        })

        if(user.role==="admin"){
          return res.redirect("/admin/dashboard")
        }
        return res.redirect("/")
      }
    } catch (error) {
      console.log(error);
    }
  }

  async dashboard(req, res) {
    try {
      return res.render("dashboard", {
        title: "this is dashboard page",
        user:req.user
      });
    } catch (error) {
      console.log(error);
    }
  }

  async logout(req,res){
    try {
      res.clearCookie('token');
      return res.redirect("/login")
      
    } catch (error) {
      console.log(error);
      
    }
  }
}

module.exports = new AuthejsController();
