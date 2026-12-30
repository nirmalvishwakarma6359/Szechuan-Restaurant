const express = require("express");
const router = express.Router();
const User_Data = require("../Model/Authentication")
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

// /SignUp POST API
router.post("/signup", async (req, res) => {
    try {
        const { name, email, number, password } = req.body;

        //sign up validation
        if (!name?.trim() || !email?.trim() || !number?.trim() || !password?.trim()) {
            return res.status(400).json({
                message: "All fields are required!",
            })
        }

        //existingUser
        const existingUser = await User_Data.findOne({ $or: [{ email }, { number }] });

        if (existingUser) {
            return res.status(409).json({
                message: "Email/Number Already Exist!",
            })
        }

        //password to hashedPassword
        const hashedPassword = await bcrypt.hash(password, 8);

        //creating user
        const user = await User_Data.create({
            name,
            email,
            number,
            password: hashedPassword
        })

        //Created Account
        res.status(201).json({
            message: "SignUp Succesfully!",
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                number: user.number
            }
        });


    } catch (error) {
        res.status(500).json({
            message: "Server Error"
        })

        console.log(error)
    }
})


// Login POST API
router.post("/login", async (req, res) => {
    try {
        const { email, password } = req.body;

        //validation
        if (!email?.trim() || !password) {
            return res.status(400).json({ message: "All fields are required!" });
        }


        //comparing passsword
        const user = await User_Data.findOne({ email });
        const isMatch = user && await bcrypt.compare(password, user.password);

        //No account found and wrong password
        if (!user) {
            return res.status(404).json({ message: "No Account Found!" });
        }
        if (!isMatch) {
            return res.status(401).json({ message: "Invalid email/password!" });
        }

        //creating jwt token
        const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, {
            expiresIn: "1h",
        });

        res.status(200).json({
            message: "Login Successful!",
            token,
            user: { id: user._id, name: user.name, email: user.email }
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Server Error" });
    }
});

// Delete Account
router.delete("/:id", authenticateToken, async (req, res) => {
    try {
        const { id } = req.params;

        // check permission first
        if (req.user.userId !== id) {
            return res.status(403).json({ message: "Not allowed" });
        }

        // then delete
        const user = await User_Data.findByIdAndDelete(id);

        if (!user) {
            return res.status(404).json({ message: "Account Not Found!" });
        }

        res.json({ message: "Account Deleted Successfully!" });
    } catch (error) {
        console.log(error.message);
        res.status(500).json({ message: "Server Error!" });
    }
});

// Middleware to verify JWT
function authenticateToken(req, res, next) {
    const token = req.headers.authorization?.split(" ")[1];
    if (!token) return res.status(401).json({ message: "Please login first!" });

    jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
        if (err) return res.status(403).json({ message: "Please login again" });
        req.user = decoded;
        next();
    });
}


// Profile Protection
router.get("/profile", authenticateToken, async (req, res) => {
    try {
        const user = await User_Data.findById(req.user.userId).select("-password");

        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        res.json({ user });
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Server Error" });
    }
});

router.authenticateToken = authenticateToken;
module.exports = router;