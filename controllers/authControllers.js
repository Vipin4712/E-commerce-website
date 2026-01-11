const userModel=require('../models/user-model');
const bcrypt=require('bcrypt');
const jwt=require('jsonwebtoken');
const {generateWebToken}=require('../utils/generateToken');

async function generateUser(req,res){
    try{
        const {fullname,email,password}=req.body;
        const user=await userModel.findOne({email:email});
        if(user){
            return res.status(401).send('this email already exists , please login');
        }
        bcrypt.genSalt(10,function (err,salt){
            bcrypt.hash(password,salt,async function (err,hash){
                if(err){
                    return res.send(err.message);
                }
                else{
                    const user= await userModel.create({
                    fullname:fullname,
                    email:email,
                    password:hash,
                    })

                    let token=generateWebToken(user);
                    res.cookie('token',token);
                    res.send('user created sucessfully');
                }
            });

        })

        
    }
    catch(err){
        res.send(err.message);
    }

}


async function loginUser(req,res){
    let {email,password}=req.body;
    let user =await userModel.findOne({email:email});
    if(!user) return res.send('email or password incorrect');
    bcrypt.compare(password,user.password,function(err,isMatch){
        if(isMatch){
            const token=generateWebToken(user);
            res.cookie('token',token);
            return res.redirect('/shop');
        }
        else{
            return res.send('email or password incorrect');
        }
    })
}

function logoutUser(req,res){
    res.redirect('/');
}

module.exports={generateUser,loginUser,logoutUser};