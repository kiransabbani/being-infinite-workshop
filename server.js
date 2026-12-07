const express=require("express");
const app=express();
const port=process.env.PORT || 3000;
app.use(express.json());
app.use(express.static("frontend"));

const users=[
    {
        "id":1,
        "name":"John",
        "image":"john.png",
        "gender":"male",

    },
    {
        "id":2,
        "name":"Jane",
        "image":"jane.png",
        "gender":"female",
    }]

app.get("/api/users",function(req,res){
   if(users.length===0){
      res.status(200).json({
         message:"0 users found"
      })
   }
     res.status(200).json(users);
});
app.get("/api/users/:id",function(req,res){
   var id=Number(req.params.id);
   var index=findIndex(id);
   if(index===-1){
      res.status(400).json({
         "message":"User not found"
      });
   }
    return res.status(200).json(users[index]);
});
function findIndex(id){
  for(var i=0;i<users.length;i++){
     if(users[i].id===id){
        return i;
     }
}
      return -1;
}
var newId=3;
app.post("/api/users",function(req,res){

   if(!req.body.name){
      res.status(400).json({
         message:"Name is required"
      });
   }
   const newUser={
     "id":newId++,
       "name":req.body.name,
         "image":req.body.image,
         "gender":req.body.gender,
   }
   users.push(newUser);
   res.status(201).json({
      message:"User added successfully",
      user:newUser
   });
});


console.log("I am in server.js file");
app.listen(port,function(){
   console.log("Server is running on port: http://localhost:"+port);
});