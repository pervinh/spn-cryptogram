console.log("Hint.js is working");
function revealRandomLetter(){
    let randomLetter;
    do{
    randomLetter = gt[Math.floor(Math.random() * (gt.length))];
    console.log(randomLetter);
    } while (userAnswer.includes(randomLetter))
    updateUserInput();
    const revealedSymbol = cipher[randomLetter];
    const matchingInputs = document.querySelectorAll(
        `.letter-input[data-symbol="${CSS.escape(revealedSymbol)}"]`
    );
    matchingInputs.forEach(el => {
        el.value = randomLetter;
    })
    updateUserInput();
}

const hintButton = document.getElementById("hint-button");
hintButton.addEventListener("click", function() {
    revealRandomLetter();
});
