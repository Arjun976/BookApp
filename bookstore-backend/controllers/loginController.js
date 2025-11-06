
exports.loginUser = async (req, res) =>{
    console.log("Inside Register User");
    console.log(req.body);

    const {email, password} = req.body

    try{
        const existingUser = await Users.findOne({email})

        // if user exists
        if(existingUser){
            if(existingUser.password == password){
                res.status(200).json({message: "Login Sucessfull", user: existingUser})
            }
            else{
                res.status(401).json({message: "Password Incorrect"})
            }
        }

        else{
            res.status(401).json({message: "User not found"})
        }
    }
    catch (err) {
        res.status(500).json({ message: "Login Error", error: err.message })
    }
}