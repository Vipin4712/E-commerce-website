const express=require('express');
const router=express.Router();
const {checkLogin}=require('../middlewares/isLoggedIn');
const productModel=require('../models/product-model');
const userModel=require('../models/user-model');

router.get('/',(req,res)=>{
    let error=req.flash('error');
    res.render('index',{error,loggedin:false});
})

router.get('/shop',checkLogin,async (req,res)=>{
    let success=req.flash('success');
    const products = await productModel.find();
    res.render('shop', { products ,success});
})

router.get('/cart',checkLogin,async (req,res)=>{
    const user=await userModel.findOne({email:req.user.email}).populate('cart');
    res.render('cart', {user});
})



router.get('/addtocart/:productid',checkLogin,async (req,res)=>{
    const user=await userModel.findOne({email:req.user.email});
    user.cart.push(req.params.productid);
    await user.save();
    req.flash('success',"added to cart");
    res.redirect('/shop');
})

module.exports=router