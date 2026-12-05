const express=require("express");
const app=express();
const port=process.env.PORT || 3000;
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
console.log("I am in server.js file");
app.listen(port,function(){
   console.log("Server is running on port: http://localhost:"+port);
});