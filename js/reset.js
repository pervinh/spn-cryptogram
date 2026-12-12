const resetButton = document.getElementById("reset-button");
function resetGame(){
    document.querySelectorAll('.letter-input').forEach(input => {
    input.value = "";
    updateUserInput();
    });
}

resetButton.addEventListener("click", function() {
    resetGame();
});
