import  userModel from '../models/userModel.js'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import validator from 'validator'


const createtoken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '7d' })
}



const registerUser = async (req, res) => {
    try {
        const { name, email, password } = req.body

        if (!email || !validator.isEmail(email)) {
            return res.status(400).json({ success: false, message: 'Email not validated' })
        }
        if (!password || password.length < 8) {
            return res.status(400).json({ success: false, message: 'Please enter a strong password (min 8 chars)' })
        }

        const userExists = await userModel.findOne({ email })
        if (userExists) {
            return res.status(409).json({ success: false, message: 'User already exists' })
        }

        const hashedPassword = await bcrypt.hash(password, 10)
        const newUser = new userModel({ name, email, password: hashedPassword })
        const user = await newUser.save()
        const token = createtoken(user._id)
        return res.json({ success: true, token })
    } catch (error) {
        console.error(error)
        return res.status(500).json({ success: false, message: error.message || 'Server error' })
    }
}


const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body
        if (!email || !password) return res.status(400).json({ success: false, message: 'Missing credentials' })

        const user = await userModel.findOne({ email })
        if (!user) return res.status(404).json({ success: false, message: 'User does not exist' })

        const isMatch = await bcrypt.compare(password, user.password)
        if (isMatch) {
            const token = createtoken(user._id)
            return res.json({ success: true, token, message: 'Login successful' })
        }
        return res.status(401).json({ success: false, message: 'Incorrect password' })
    } catch (error) {
        console.error(error)
        return res.status(500).json({ success: false, message: 'An error occurred' })
    }
}


//admin login

const adminLogin = async (req, res) => {
    try {
        const { email, password } = req.body
        if (email === process.env.ADMIN_EMAIL && password === process.env.ADMIN_PASSWORD) {
            const token = jwt.sign({ role: 'admin', email }, process.env.JWT_SECRET, { expiresIn: '7d' })
            return res.json({ success: true, token })
        }
        return res.status(401).json({ success: false, message: 'Invalid credentials' })
    } catch (error) {
        console.error(error)
        return res.status(500).json({ success: false, message: 'Server error' })
    }
}

const getUsers = async (req, res) => {
    res.json({message: "Get all users"})
}

const getUserById = async (req, res)=>{
    try {
        
    } catch (error) {
         res.json({message: "Get all users by ID"})
    }
}

export{ getUsers, getUserById, registerUser, loginUser, adminLogin };
