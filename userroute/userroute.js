

import express from 'express'
//import { register,login,userdata,getOtherUsers,logout} from '../controller/Usercontoler.js'
import { register,login,profile,adminlist,allVoter} from '../controller/user.controler.js'
import { isAuthenticated } from '../middlewares/isAuthenticated.js'
const router=express.Router()
router.post('/register',register)
router.post('/login',login)
router.get('/profile',isAuthenticated,profile)
router.get('/admins',isAuthenticated,adminlist)
router.get('/voters',isAuthenticated,allVoter)

export default router
