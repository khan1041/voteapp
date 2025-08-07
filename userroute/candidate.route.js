
import express from 'express'
//import { register,login,userdata,getOtherUsers,logout} from '../controller/Usercontoler.js'
 import { createCandidate,votingProcess,candidateDelete,allvoeCount } from '../controller/candidate.controler.js'
 import { isAuthenticated } from '../middlewares/isAuthenticated.js'
const router=express.Router()
router.post('/post',isAuthenticated,createCandidate)
//router.post('/login',login)
router.post("/vote/:id",isAuthenticated,votingProcess)
router.delete("/delete/:id",isAuthenticated,candidateDelete)
router.get("/votecount",isAuthenticated,allvoeCount)
export default router