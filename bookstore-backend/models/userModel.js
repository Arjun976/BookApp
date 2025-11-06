const mongoose = require('mongoose')   // import mongoose

const userSchema = new mongoose.Schema({  // created schema
    username:{
        type: String,
        required: true
    },

    email:{
        type: String,
        required: true,
        unique: true
    },

    password:{
        type: String,
        required: true
    },

    profile:{
        type: String,
        required: false,
        default: ""
    },

    role:{
        type: String,
        required: false,
        default: 'BookStoreUser'
    }
})

module.exports = mongoose.model('Users', userSchema)