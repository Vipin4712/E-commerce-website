const express=require('express');
const router=express.Router();
const ownerModel=require('../models/owner-model');

if(process.env.NODE_ENV==='development'){
    router.post('/create',async function(req,res){
        const owners=await ownerModel.find();
        if(owners.length>0){
            return res.status(500).send('you dont have permission to create the owner');
        }
        const {fullname,email,password}=req.body;
        const createdOwner=await ownerModel.create({
            fullname:fullname,
            email:email,
            password:password,
        });
        return res.status(201).send(createdOwner);
    })
}



router.get('/',(req,res)=>{
    res.send('hey man');
}) 



router.get('/admin',(req,res)=>{
    let success = req.flash('success');
    res.render('createproducts.ejs',{success});
})


module.exports=router;
// this is used to get access to dotenv library 

