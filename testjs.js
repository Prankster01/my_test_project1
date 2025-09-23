/*
function getHumanChoice(){

    let answer = prompt("Please enter rock, paper, or scissor");

    return answer;

}



function getComputerChoice(){

    const r1 = Math.floor(Math.random() * 3)+1; 

    

    if(r1 == 1){

        return "rock";

    }

    else if(r1 == 2){

        return "paper";

    }

    else{

        return "scissor";

    }



}



function playRound(human, computer) {

    let result = " Error";

    

    if(human == computer){

        result = " It's a DRAW"; 

    }

    else if(human == "scissor" && computer == "paper" || human == "paper" && computer == "rock" || human == "rock" && computer == "scissor"){

        result = " You WIN";

    }

    else{

        result = " You LOST";

    }

    

    let finalResult = "You played "+human+" and the Computer played "+computer+result;

    return (finalResult);

}



const human= getHumanChoice();
const computer= getComputerChoice();

console.log(playRound(human, computer));
*/

const val = document.querySelector('#container');
const display = val.firstElementChild;

console.log(display);

const content = document.createElement("div");

const controls = document.querySelector(".two");

const display2 = controls.previousElementSibling;
console.log(display2);

content.classList.add("content");
content.textContent = "This is the glorious text-content!";

container.appendChild(content);


const div = document.createElement("div");

div.style.color = "blue";
div.style.cssText = "color:blue; background:white;";
div.setAttribute("style","color:blue; background:white;");

div.style.background-"blue";
div.style.backgroundColor;
div.style["background-color"];
div.style["backgroundColor"];

div.setAttribute("id", "theDiv");
div.getAttribute("id");
div.getAttribute("id");

div.textContent = "Hello World!";




function trying(){
    
}

const greet = (someone) => {console.log('Hello ',someone);

}
const bro = "bro";
const man = "man";
greet(bro);
greet(man);