
import express from 'express'
import http from 'http'
import conectedDb from './db/dbconnection.js'
//import router from './userroute/userroute.js'
import router from './userroute/userroute.js'
import candidaterouter from './userroute/candidate.route.js'
const app=express()
const port=3000

app.use(express.json())
app.use("/app/auth",router)
app.use("/app/candidate",candidaterouter)

conectedDb().then(()=>{
  app.listen(port,()=>{
   console.log(`surver is running at port:${port}`)    
  })
})








