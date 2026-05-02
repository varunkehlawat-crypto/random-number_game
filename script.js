alert("guess the number between 1 and 5");

function getRandomInt(min, max) {
  min = Math.floor(min);
  max = Math.floor(max);
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

(getRandomInt(1, 5));
function getData() {
    if (input.value == getRandomInt(1, 5)){
        alert("you win");
    } else {
        alert("you lose");
    
    }
    setTimeout(() => {
    location.reload();
},1000);
}


