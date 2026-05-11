import User from "../models/user.model.js";
import bcrypt from 'bcryptjs'



export const signup = async (req, res) => {

    const { username, email, password } = req.body

    try {
        if (!username || !email || !password) {
            return res.status(301).json({ message: "all feilds are required" })
        }

        const user = await User.findOne({ email })

        if (user) {
            return res.status(400).json({
                message: "Email Already exist"
            })
        }
        const hashPassword = await bcrypt.hash(password, 10)

        const newUser = await new User({
            username,
            email,
            password: hashPassword,
        })

        newUser.save()
        return res.status(201).json({
            message: "user Created Succesfull", newUser
        })

    } catch (error) {
        console.log(error + "message");
        return res.status(500).json({
            message: "internal server error"
        })
    }
}

export const login = async (req, res) => {

    try {

        const { email, password } = req.body
        console.log(email, password, "this is from frontend");

        const user = await User.findOne({ email })

        if (!user) {
            return res.status(404).json({ message: "email or password is incorect" })
        }
        const compare = await bcrypt.compare(password, user.password)
        if (!compare) {
            return res.status(404).json({ message: "email or password i s incorect" })
        }


        return res.status(200).json({
            message: "user login succesfull", user: {
                _id: user._id,
                email: user.email,
                password: user.password
            }
        })

    } catch (error) {
        console.log(error, +"message");
        res.status(500).json({
            message: "internal server error"
        })
    }
}