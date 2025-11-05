const express=require('express');
const db=require('./config/db');
const cors=require('cors');
const router=require('./router/route');


const bookstoreServer=express();
bookstoreServer.use(cors());
bookstoreServer.use(express.json());
bookstoreServer.use(router);

const PORT=process.env.PORT || 3000;
bookstoreServer.listen(PORT,()=>{
    console.log(`Bookstore server is running on port ${PORT}`);
});