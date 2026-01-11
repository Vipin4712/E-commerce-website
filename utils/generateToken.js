const jwt=require('jsonwebtoken');

function generateWebToken(user){
    const token=jwt.sign({email:user.email,id:user._id},process.env.JWT_KEY);
    return token;
}

module.exports={generateWebToken};