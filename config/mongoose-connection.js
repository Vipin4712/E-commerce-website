const mongoose=require('mongoose');
const config =require('config');
const dbgr =require('debug')('mong:connect');


mongoose
.connect(`${config.get('MONGO_URL')}/scatch`)
.then(function(){
    // console.log('connected');
    dbgr('server connected');
})
.catch(function(err){
    // console.log(err);
    dbgr(err);
})

module.exports=mongoose.connection;