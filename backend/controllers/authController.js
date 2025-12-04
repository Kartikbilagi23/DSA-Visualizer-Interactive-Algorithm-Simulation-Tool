import User from '../models/User.js'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'

export const register = async(req,res) => {
    try {
        const {name,email,password}=req.body;
        const existing=await User.findOne({email});
        if(existing) return res.status(400).json({msg:"Email already exist"})

        const hashed=await bcrypt.hash(password,10);

        const user=await User.create({
            name,
            email,
            password:hashed
        })
        return res.json({msg:"User registered",user})
    } catch (error) {
        return res.status(500).json({error:error.message})
    }
}
export const login=async(req,res)=>{
    try {
        const {email,password}=req.body;

        const user=await User.findOne({email});
        if(!user) return res.status(400).json({msg:"Invalid Credentials"})

        const valid=await bcrypt.compare(password,user.password)
        if(!valid){
            return res.status(400).json({msg:"Invalid Credentials"})
        }
        const token=jwt.sign(
            {id:user._id},
            process.env.JWT_SECRET,
            {expiresIn:"7d"}
        )
        return res.json({
            msg:"Logged in",
            token,
            user:{id:user._id,name:user.name,email:user.email}
        })
    } catch (err) {
        return res.status(500).json({error:err.message})
    }
}
