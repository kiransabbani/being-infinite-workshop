const users=[
    {
        "name":"John",
        "image":"john.png",
        "gender":"male",

    },
    {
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
    function randomUser() {
    fetch("https://randomuser.me/api/")
        .then(function(res) {
            return res.json();
        })
        .then(function(data) {

            const user = data.results[0];

            document.getElementById("user-name").innerText =
                user.name.first + " " + user.name.last;

            document.getElementById("user-gender").innerText =
                user.gender;

            document.getElementById("user-image").src =
                user.picture.large;

        })
        .catch(function(error) {
            console.log(error);
            alert("Unable to load random user!");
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