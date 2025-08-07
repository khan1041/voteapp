

import { Candidate } from "../model/canddidateScema.js";
import { User } from "../model/userScema.js";
const checkAdminRole = async (userID) => {
   try{
        const user = await User.findById(userID);
        console.log(user.role)
        if(user.role === 'admin'){
            return true;
        }
   }catch(err){
        return false;
   }
}


 export const createCandidate=async(req, res) =>{
    try{
        if(!(await checkAdminRole(req.user._id)))
            return res.status(403).json({message: 'user does not have admin role'});

        const data = req.body // Assuming the request body contains the candidate data
         if(!data){
    return res.status(400).json({msg:"user not found"})
         }
       
        // Create a new User document using the Mongoose model
        const newCandidate = new Candidate(data);

        if(newCandidate.length>2){
            return res.status(200).json({msg:'only 2 andidate avilable'})
        }
        // Save the new user to the database
        const response = await newCandidate.save();
         if(response<2){
            return res.status(200).json({msg:'only 2 andidate avilable'})
        }
        console.log('data saved');
        res.status(200).json({response: response});
    }
    catch(err){
        console.log(err);
        res.status(500).json({error: 'Internal Server Error'});
    }}






//cancicate delete
export const candidateDelete=async(req,res)=>{

try {
    console.log(req.user._id)
        if(! await checkAdminRole(req.user._id))
            return res.status(403).json({message: 'user does not have admin role'});
        
        const candidateID = req.params.id; // Extract the id from the URL parameter

        const response = await Candidate.findByIdAndDelete(candidateID);

        if (!response) {
            return res.status(404).json({ error: 'Candidate not found' });
        }

        console.log('candidate deleted');
        res.status(200).json({msg:"candidate deleted"});
   
} catch (error) {
    console.log(error)
}

}


//voting start this part

export const votingProcess=async(req,res)=>{

try {
    const candidateID=req.params.id
    const userId=req.user._id

  const candidate = await Candidate.findById(candidateID);
        if(!candidate){
            return res.status(404).json({ message: 'Candidate not found' });
        }

        const user = await User.findById(userId);
        if(!user){
            return res.status(404).json({ message: 'user not found' });
        }
        if(user.role == 'admin'){
            return res.status(403).json({ message: 'admin is not allowed'});
        }
        if(user.isVoted){
            return res.status(400).json({ message: 'You have already voted' });
        }
        // Update the Candidate document to record the vote
        candidate.votes.push({user: userId})
        candidate.voteCount++;
        await candidate.save();
        // update the user document
        user.isVoted = true
        await user.save();
        return res.status(200).json({ message: 'Vote recorded successfully' });
} catch (error) {
    console.log(error)
}}


//allvote count

export const allvoeCount =async(req,res)=>{

   try{
        const candidate = await Candidate.find().sort({voteCount: 'desc'});

        // Map the candidates to only return their name and voteCount
        const voteRecord = candidate.map((data)=>{
            return {
                party: data.party,
                count: data.voteCount
            }
        });

        return res.status(200).json(voteRecord);
    }catch(err){
        console.log(err);
        res.status(500).json({error: 'Internal Server Error'});
    }}

