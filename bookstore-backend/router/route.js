const express=require('express');
const bookController=require('../controllers/bookController');
const userController=require('../controllers/userController');
const loginController=require('../controllers/loginController');
const router=express.Router();
router.post('/api/addBook',bookController.addBook);
router.post('/api/register',userController.registerUser);
router.post('/api/login',loginController.loginUser);
module.exports=router;