const express=require('express');
const path=require('path');
const mongoose=require('mongoose');
const cookieParser=require("cookie-parser");

const Blog=require("./models/blogs");

const userRoute=require("./routes/user");
const blogRoute=require("./routes/blog");

const { checkForAuthenticationCookie } = require('./middlewares/authentication');

const app=express();
const port=8000;

mongoose.connect("mongodb://localhost:27017/blogify").then(e=>console.log("MongoDB connected"));

app.set("view engine","ejs");
app.set("views",path.resolve("./views"));

app.use(express.urlencoded({ extended:false}))
app.use(cookieParser());
app.use(checkForAuthenticationCookie("token"));
app.use(express.static(path.resolve("./public")));
app.get("/",async (req,res)=>{
    const allBlogs=await Blog.find({});
    res.render("home",{
        blogs:allBlogs,
    });
});

app.use("/user",userRoute);
app.use("/blog",blogRoute);


app.listen(port,()=>console.log(`Server is running on port ${port}`));