let name = prompt("Confirm your full name to Start!");

alert("Name Confirmation Successful! Click OK to start Exam");

let names = document.getElementById("names");

names.innerText = name;


let count = 1;
let hide = document.getElementById("hide");
let score = document.getElementById("score");
let cert = document.getElementById("cert");

function option(button){
    score.innerText= count++ * 3000/30 + "  out of 3000";

    // count++;

    // button.disabled=true;
}



function showScore(){
    let mark = document.getElementById("score").innerText;
    alert("Dear " + name + ", You have just completed your HTML Quiz, Your Score is:  " + mark);
    alert("You're being redirected");
}
// function showScore(){
//     hide.hidden = false;
//     score.hidden=false;
    
// }

/*function option(){
    score.innerText = count++ * 2 + "/60";
} */
