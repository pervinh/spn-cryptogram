function checkAnswer(){
    if(userAnswer == gt){
        alert("Congratulations :)");
    }
    else{
        alert("Some letters are wrong :(");
    }
}

console.log("Check.js is working");
const button = document.getElementById("check-button");
button.addEventListener("click", function() {
    checkAnswer();
});