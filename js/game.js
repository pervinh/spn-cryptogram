console.log("game.js is working")
let userAnswer = "";
function updateUserInput(){
    let inputLetters = document.querySelectorAll(".letter-input");
    userAnswer = Array.from(inputLetters)
    .map(input => input.value)
    .join("");
    //console.log(userAnswer);
}

function highlightSelectedCells(userSymbol){
    document.querySelectorAll('.letter-input').forEach(input => {
        input.classList.toggle('highlighted',
            input.dataset.symbol === userSymbol);  
    });
}


function checkDuplicateLetter(latestInput){
    if (userAnswer.includes(latestInput)){
        console.log("duplicate detected " + latestInput);
        document.querySelectorAll('.letter-input').forEach(input => {
            if (input.value === latestInput) {
                input.value = "";
            }
        })
    }
}

function gameEngine(userInput,userSymbol){
    document.querySelectorAll('.letter-input').forEach(input => {
        updateUserInput();
        const matchingSymbols = document.querySelectorAll(
        `.letter-input[data-symbol="${CSS.escape(userSymbol)}"]`
        );
        matchingSymbols.forEach(el => {
        el.value = userInput;
        })
    })
}

document.addEventListener("focusin", function(event){
    if(event.target.matches('.letter-input')){
        let highlightedSymbol = event.target.dataset.symbol;
        highlightSelectedCells(highlightedSymbol);
    }
});

document.addEventListener('input', function(event){
    if(event.target.matches('.letter-input')){
        let userInput = event.target.value;    
        let userSymbol = event.target.dataset.symbol;
        
        //console.log(userInput, userSymbol);
        checkDuplicateLetter(userInput);
        event.target.value = userInput;
        gameEngine(userInput,userSymbol);
    }

})
/*
document.querySelectorAll('.letter-input').forEach(input => {
    input.addEventListener('input', function() {
        let userInput = input.value;
        checkDuplicateLetter(userInput);
        //input.value = userInput;
        gameEngine();
    });
});*/