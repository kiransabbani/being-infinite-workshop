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
    var curid=0;

function toggleUser(){
    if(curid==0){
        curid=1;
    }else{
        curid=0;
    }
    const userName=document.getElementById("user-name");
    userName.innerText=users[curid].name;
    const userImage=document.getElementById("user-image");
    userImage.src=users[curid].image;
    const userGender=document.getElementById("user-gender");
    userGender.innerText=users[curid].gender;
}
function randomUser(){
   fetch("/api/random-user")
   .then(function(res){
       if(!res.ok){
           throw new Error("Unable to fetch random user");
       }
       return res.json();
   })
   .then(function(data){
       const userGender=document.getElementById("user-gender");
       userGender.innerText=data.results[0].gender;
       const userName=document.getElementById("user-name");
       userName.innerText=data.results[0].name.first+" "+data.results[0].name.last;
       const userImage=document.getElementById("user-image");
       userImage.src=data.results[0].picture.large;
   })
   .catch(function(error){
       console.error("Failed to load random user:",error);
       document.getElementById("user-gender").innerText="Unable to load random user. Please try again.";
   });
}
function login(event) {
    event.preventDefault();
    let username = document.getElementById('username').value;
    let password = document.getElementById('password').value;
    if(username === 'admin' && password === 'password') {
        window.location.href='second.html';
    }else{
        alert('Invalid username or password');
    }
}