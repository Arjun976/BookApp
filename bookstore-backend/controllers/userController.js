const Users=require('../models/userModel')  // import user model



// controller to add new user

exports.registerUser = async (req, res) => {

    console.log("Register User API called");

    try {

        const { username, email, password } = req.body; // destructure the req body

        const existingUser = await Users.findOne({ email: email }); // check if user already exists



        if (existingUser) {

            return res.status(400).json({ message: "User already exists" });

        } else {

            const newUser = new Users({ username, email, password }); // create new user

            await newUser.save(); // save user to database

            res.status(201).json(newUser); // send response

        }

    } catch (error) {

        console.error("Error in registerUser:", error);

        res.status(500).json({ message: "Internal server error" });

    }

};
