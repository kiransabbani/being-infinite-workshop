const express=require("express");
const app=express();
const port=process.env.PORT || 3000;
const users=[];
app.use(express.json());
app.get("/api/random-user",async function(req,res){
   try{
      const response=await fetch("https://randomuser.me/api/");
      if(!response.ok){
         console.error("Random user API returned status:",response.status);
         return res.status(502).json({error:"Unable to fetch random user"});
      }
      res.json(await response.json());
   }catch(error){
      console.error("Failed to fetch random user:",error);
      res.status(502).json({error:"Unable to fetch random user"});
   }
});
app.use(express.static("frontend"));
app.get("/api/users",function(req,res){
     res.status(200).json(users);
});

app.post("/api/users",function(req,res){
     const body=req.body;
     if(!body || typeof body.name!=="string" || !body.name.trim() ||
        typeof body.gender!=="string" || !body.gender.trim()){
        return res.status(400).json({error:"Name and gender are required"});
     }
     const user={
        id:users.reduce(function(maxId,current){ return Math.max(maxId,current.id); },0)+1,
        name:body.name.trim(),
        gender:body.gender.trim()
     };
     if(typeof body.image==="string" && body.image.trim()){
        user.image=body.image.trim();
     }
     users.push(user);
     res.status(201).json(user);
});
console.log("I am in server.js file");
app.listen(port,function(){
   console.log("Server is running on port: http://localhost:"+port);
});