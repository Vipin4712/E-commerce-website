const express=require('express');
const path=require('path');
const cookieParser=require('cookie-parser');
const connection=require('./config/mongoose-connection');
const ownersRouter=require('./routes/ownersRouter');
const usersRouter=require('./routes/usersRouter');
const productsRouter=require('./routes/productsRouter');

const app=express();

app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(cookieParser());
app.set('view engine','ejs');
app.use(express.static(path.join(__dirname,'public')));

app.use('/owners',ownersRouter);
app.use('/products',productsRouter);
app.use('/users',usersRouter);
app.listen(3000);