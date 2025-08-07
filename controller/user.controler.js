
import { User } from "../model/userScema.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";


 export const register=async(req,res)=>{

    try {
     try{
        const data = req.body // Assuming the request body contains the User data

        // Check if there is already an admin user
        const adminUser = await User.findOne({ role: 'admin' });
        if (data.role === 'admin' && adminUser) {
            return res.status(400).json({ error: 'Admin user already exists' });
        }

        if(data.age<18){
     return res.status(400).json({msg:"you are not valid preson"})
        }
        // Validate Aadhar Card Number must have exactly 12 digit
        if (!/^\d{8}$/.test(data.aadharCardNumber)) {
            return res.status(400).json({ error: 'Aadhar Card Number must be exactly 8 digits' });
        }

        // Check if a user with the same Aadhar Card Number already exists
        const existingUser = await User.findOne({ aadharCardNumber: data.aadharCardNumber });
        if (existingUser) {
            return res.status(400).json({ error: 'User with the same Aadhar Card Number already exists' });
        }

        // Create a new User document using the Mongoose model
        const newUser = new User(data);

        // Save the new user to the database
        const response = await newUser.save();
        console.log('data saved',response);

      //  console.log(JSON.stringify(payload));

        res.status(200).json(response);
    }
    catch(err){
        console.log(err);
        res.status(500).json({error: 'Internal Server Error'});
    }
    } catch (error) {
        console.log(error)
    }

}

//LOGIN
export const login=async(req,res)=>{

  try {
        const { aadharCardNumber, password } = req.body;
        if (!aadharCardNumber || !password) {
            return res.status(400).json({ message: "All fields are required" });
        };
        const user = await User.findOne({ aadharCardNumber })
        if (!user) {
            return res.status(400).json({
                message: "Incorrect username or password",
                success: false
            })
        };
        const isPasswordMatch = await bcrypt.compare(password, user.password);
        if (!isPasswordMatch) {
            return res.status(400).json({
                message: "Incorrect aadharCardNumber or password",
                success: false
            })
          }
        return res.status(200).json({msg:"login done",token:user.generateToken(),userId:user})
    
  } catch (error) {
    console.log("error",error)   
  }}


//profile

export const profile=async(req,res)=>{

  try {
    const user=req.user
     console.log(user)
    
    return res.status(200).json({msg:"profile",user})
  } catch (error) {
    console.log(error)
  }}



export const allVoter=async(req,res)=>{

try {
  const normalUser=await User.find({ role: "voter" })
if(!normalUser){
  return res.status(200).json({msg:"user not found"})
}
return res.status(200).json({msg:"data",normalUser})

} catch (error) {
  console.log(error)
}
}


export const adminlist=async(req,res)=>{
    try {
      const admins = await User.find({ role: "admin" });
  res.status(200).json({ admins });
    } catch(error) {
        console.log(error)
    }
}







