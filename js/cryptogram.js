const params = new URLSearchParams(window.location.search);
let puzzleNumber = Number(params.get("puzzle") || 1);

const puzzles = [
"T2YgY291cnNlIHRoZXJlJ3Mgbm90aGluZyBtb3JlIGRhbmdlcm91cyB0aGFuIHNvbWUgYS1ob2xlIHdobyB0aGlua3MgaGUncyBvbiBhIGhvbHkgbWlzc2lvbi4=",
"Q2FzdGllbCwgdGhlIHNlbGYtaGF0aW5nIGFuZ2VsIG9mIFRodXJzZGF5LiBZb3Uga25vdyB3aGF0IGV2ZXJ5IG90aGVyIHZlcnNpb24gb2YgeW91IGRpZCBhZnRlciAiZ3JpcHBpbmcgaGltIHRpZ2h0IGFuZCByYWlzaW5nIGhpbSBmcm9tIHBlcmRpdGlvbj8iIFRoZXkgZGlkIHdoYXQgdGhleSB3ZXJlIHRvbGQuIEJ1dCBub3QgeW91LiBOb3QgdGhlICJvbmUgb2ZmIHRoZSBsaW5lIHdpdGggYSBjcmFjayBpbiBoaXMgY2hhc3Npcy4i",
"WW91J3JlIHRoZSBmYW1vdXMgc3Bhbm5lciBpbiB0aGUgd29ya3MuIEhvbmVzdGx5LCBJIHRoaW5rIHlvdSBjYW1lIG9mZiB0aGUgbGluZSB3aXRoIGEgY3JhY2sgaW4geW91ciBjaGFzc2lzLiBZb3UgaGF2ZSBuZXZlciBkb25lIHdoYXQgeW91IHdlcmUgdG9sZC4gTm90IGNvbXBsZXRlbHku",
"SSBtZWFuLCB5b3UgZHJhcGVkIHlvdXJzZWxmIGluIHRoZSBmbGFnIG9mIGhlYXZlbiwgYnV0IHVsdGltYXRlbHksIGl0IHdhcyBhbGwgYWJvdXQgc2F2aW5nIG9uZSBodW1hbiwgcmlnaHQ/",
"V2hhdCBraW5kIG9mIGhvdXNlIGRvZXNuJ3QgaGF2ZSBzYWx0PyBMb3ctc29kaXVtIGZyZWFrcy4=",
"Tm8sIG9mIGNvdXJzZSBpdCdzIG5vdCBteSBpc3N1ZS4gWW91IGtub3cuLi4gSG93IGFib3V0IFNhc3RpZWwgPyBTYW1zdGllbCA/",
"Q2FzdGllbCwgdGhlIHNlbGYtaGF0aW5nIGFuZ2VsIG9mIFRodXJzZGF5LiBZb3Uga25vdyB3aGF0IGV2ZXJ5IG90aGVyIHZlcnNpb24gb2YgeW91IGRpZCBhZnRlciAiZ3JpcHBpbmcgaGltIHRpZ2h0IGFuZCByYWlzaW5nIGhpbSBmcm9tIHBlcmRpdGlvbj8iIFRoZXkgZGlkIHdoYXQgdGhleSB3ZXJlIHRvbGQuIEJ1dCBub3QgeW91LiBOb3QgdGhlICJvbmUgb2ZmIHRoZSBsaW5lIHdpdGggYSBjcmFjayBpbiBoaXMgY2hhc3Npcy4i",
"WW91J3JlIHRoZSBmYW1vdXMgc3Bhbm5lciBpbiB0aGUgd29ya3MuIEhvbmVzdGx5LCBJIHRoaW5rIHlvdSBjYW1lIG9mZiB0aGUgbGluZSB3aXRoIGEgY3JhY2sgaW4geW91ciBjaGFzc2lzLiBZb3UgaGF2ZSBuZXZlciBkb25lIHdoYXQgeW91IHdlcmUgdG9sZC4gTm90IGNvbXBsZXRlbHku",
"SSBtZWFuLCB5b3UgZHJhcGVkIHlvdXJzZWxmIGluIHRoZSBmbGFnIG9mIGhlYXZlbiwgYnV0IHVsdGltYXRlbHksIGl0IHdhcyBhbGwgYWJvdXQgc2F2aW5nIG9uZSBodW1hbiwgcmlnaHQ/",
"V2hhdCBraW5kIG9mIGhvdXNlIGRvZXNuJ3QgaGF2ZSBzYWx0PyBMb3ctc29kaXVtIGZyZWFrcy4="
];
let answer = atob(puzzles[puzzleNumber - 1]).toUpperCase();
let alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const cipher = {};
let guesses = {};
let encryptedAnswer = "";
let container = document.getElementById("encrypt-container");
let gt = [...answer]
        .filter(char => alphabet.includes(char))
        .join("");

function generateCipher() {
    let shuffled;
    do {
        shuffled = alphabet.split("");
        for (let i = shuffled.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
        }
    } while (
        shuffled.some((letter, i) => letter === alphabet[i])
    );

    for (let i = 0; i < alphabet.length; i++) {
        cipher[alphabet[i]] = shuffled[i];
    }
}
generateCipher();


function renderGame() {

    container.innerHTML = "";

    let words = answer.split(" ");

    for (let word of words) {

        const wordCell = document.createElement("div");
        wordCell.className = "word_cell";

        for (let letter of word) {

            // Display punctuation without an input box
            if (!alphabet.includes(letter)) {
                const punctuation = document.createElement("div");

                punctuation.className = "punctuation";
                punctuation.textContent = letter;

                wordCell.appendChild(punctuation);
                continue;
            }

            const letterCell = document.createElement("div");
            letterCell.className = "letter-cell";

            const input = document.createElement("input");

            input.className = "letter-input";
            input.type = "text";
            input.maxLength = 1;
            input.autocomplete = "off";

            const label = document.createElement("div");

            label.className = "symbol";
            label.textContent = cipher[letter];

            // Store the encrypted letter for future use
            input.dataset.symbol = cipher[letter];

            letterCell.appendChild(input);
            letterCell.appendChild(label);


            // Move to the next input after typing
            input.addEventListener("input", () => {

                input.value = input.value
                    .toUpperCase()
                    .replace(/[^A-Z]/g, "");

                const inputs = Array.from(
                    container.querySelectorAll("input")
                );

                const index = inputs.indexOf(input);

                if (input.value && index < inputs.length - 1) {
                    inputs[index + 1].focus();
                }
            });

            // Move between inputs using the keyboard
            input.addEventListener("keydown", (event) => {

                const inputs = Array.from(
                    container.querySelectorAll("input")
                );

                const index = inputs.indexOf(input);

                if (
                    event.key === "Backspace" &&
                    !input.value &&
                    index > 0
                ) {
                    event.preventDefault();
                    inputs[index - 1].focus();
                }

                if (event.key === "ArrowLeft" && index > 0) {
                    event.preventDefault();
                    inputs[index - 1].focus();
                }

                if (
                    event.key === "ArrowRight" &&
                    index < inputs.length - 1
                ) {
                    event.preventDefault();
                    inputs[index + 1].focus();
                }
            });

            wordCell.appendChild(letterCell);
        }

        container.appendChild(wordCell);
    }
}

renderGame();


