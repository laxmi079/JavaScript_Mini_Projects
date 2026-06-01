const randomnumber = parseInt(Math.random() * 100 + 1);

const userInput = document.querySelector("#guessField");
const prevGuess = document.querySelector("#prevGuess");
const message = document.querySelector("#message");
const remaining = document.querySelector("#rem");
const sbmt = document.querySelector("#submit");

let guessesRemaining = 10;
let canuserguess = true;

function validguess(num) {
    if (num <= 0 || num > 100 || isNaN(num)) {
        alert("Enter a valid number");
        return false;
    }
    return true;
}

sbmt.addEventListener("click", () => {
    if (!canuserguess) return;

    const guess = parseInt(userInput.value);

    if (!validguess(guess)) return;

    prevGuess.textContent += guess + " ";

    guessesRemaining--;
    remaining.textContent = guessesRemaining;

    if (guess === randomnumber) {
        message.textContent = "🎉 Correct Guess!";
        canuserguess = false;
        return;
    }

    if (guessesRemaining === 0) {
        message.textContent = `Game Over! Number was ${randomnumber}`;
        canuserguess = false;
        return;
    }

    if (guess < randomnumber) {
        message.textContent = "Too Low!";
    } else {
        message.textContent = "Too High!";
    }

    userInput.value = "";
});