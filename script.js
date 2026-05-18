let ID = "EXM-82930";

let userName = prompt("Enter Your Full Name");

alert("Dear " + userName + " Your ID is " + ID);

let user = document.getElementById("name");

user.innerText = "Dear " + userName;

function start(){
    let ID = "EXM-82930";

    let userName = prompt("Enter Your Full Name");

    alert("Dear " + userName + " Your ID is " + ID);

    let user = document.getElementById("name");
    let users = document.getElementById("names");

    user.innerText = "Dear " + userName;
    users.innerText = userName;

    let input = document.getElementById("input").value;
    let result = document.getElementById("result");
    
    let start = document.getElementById("start");
    
    if(input == ID){
        result.innerText = "Authentication Successful! Proceed to start Examination";
        result.style.color = "green";
        start.hidden = false;
    }
    
    else if(input === ""){
        result.innerText = "Enter Your Exam ID!";
        result.style.color = "red";
        start.hidden = true;
    }
    
    else{
        result.innerText = "Authentication Failed!";
        result.style.color = "red";
        start.hidden = true;
    }
}



function checkId(){
    let input = document.getElementById("input").value;
    let result = document.getElementById("result");
    
    let start = document.getElementById("startExam");
    
    if(input == ID){
        result.innerText = "Authentication Successful! Proceed to start Examination";
        result.style.color = "green";
        start.hidden = false;
    }
    
    else if(input === ""){
        result.innerText = "Enter Your Exam ID!";
        result.style.color = "red";
        start.hidden = true;
    }
    
    else{
        result.innerText = "Authentication Failed!";
        result.style.color = "red";
        start.hidden = true;
    }
}