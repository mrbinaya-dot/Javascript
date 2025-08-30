
const game =["rock","paper","sissor"];
const computer=game[Math.floor(Math.random()*3)];
const player = game[1];
console.log("player picked "+ player);
console.log("Computer picked "+computer);
if(player === computer){
  console.log ("it is a draw");
}
else if(player==="rock"&& computer=== "sissor"){
  console.log("player win the match");
}

else if(player==="sissors"&& computer=== "paper"){
  console.log("player win the match");
}
else if(player==="paper"&& computer=== "rock"){
  console.log("player win the match");
}else{
   console.log("computer win the match");
}
