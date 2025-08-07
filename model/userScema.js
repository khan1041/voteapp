
import mongoose from "mongoose";
import jwt from "jsonwebtoken";
import dotenv from 'dotenv'
import bcrypt from 'bcrypt'
dotenv.config()

const userScema = new mongoose.Schema({

   name: {
        type: String,
        required: true
    },
    age: {
        type: Number,
        required: true
    },
    email: {
        type: String
    },
    mobile: {
        type: String
    },
    address: {
        type: String,
        required: true
    },
    aadharCardNumber: {
        type: Number,
        required: true,
        unqiue: true
    },
    password: {
        type: String,
        required: true
    },
    role:{
        type: String,
        enum:['voter','admin'],
        default: 'voter'
    },
    isVoted: {
        type: Boolean,
        default: false
    }
},{timestamps:true});



userScema.pre('save', async function(next){
    const person = this;

    // Hash the password only if it has been modified (or is new)
    if(!person.isModified('password')) return next();
    try{
        // hash password generation
        const salt = await bcrypt.genSalt(10);

        // hash password
        const hashedPassword = await bcrypt.hash(person.password, salt);
        
        // Override the plain password with the hashed one
        person.password = hashedPassword;
        next();
    }catch(err){
        return next(err);
    }
})

userScema.methods.generateToken=function(){

    try {
     return jwt.sign({
   
      userId:this._id.toString(),
      aadharCardNumber:this.aadharCardNumber,
      //isAdmin:this.isAdmin
      // nid:this.nid
     },    
   process.env. JWT_SECRECT_KEY,
   {
     expiresIn:"30d"
   } )
    } catch (error) {
     console.log(error)
    }
   
   }

export const User = mongoose.model('User',userScema);



