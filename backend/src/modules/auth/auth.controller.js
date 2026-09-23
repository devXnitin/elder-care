import User from "../users/user.model.js"
const register = async (req, res) => {
    try {
        const { name, email, password, phone, role, profileImage } = req.body

        //   check 
        const extinguishUser = await User.findOne({ email })
        if (extinguishUser) {
            return res.status(400).json({ message: "User already exist with same email" })
        }
        //create user
        const user = await User.create({
            name,
            email,
            password,
            phone,
            role
        })

        res.status(201).json({
            message: "User registered successfully",
            data: {
                _id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
                phone: user.phone,
                createdAt: user.createdAt,
            },
        });

    } catch (error) {
        res.status(500).json({
            message: "registration failed",
            error: error.message
        })
    }
}

export default { register };
//default mean we can import with any name