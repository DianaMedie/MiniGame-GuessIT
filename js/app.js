//Variabler
const numberBank = ["1", "9", "56", "34", "2", "7"];

let chosenNumber;




// DOM
const guessInput = document.getElementById("guessInput");
const guessButton = document.getElementById("guessButton");
const feedbackText = document.getElementById("feedbackText");

// Event Listener
 guessButton.addEventListener("click", () => {
  console.log(guessInput.value);
  //Jämför input med dator
   checkGuess(guessInput.value, chosenNumber);
});

 // Page Loads
selectNewNumber();


// Function
function selectNewNumber() {
 let randomNumber = Math.floor(Math.random() * numberBank.length);
 chosenNumber = numberBank[randomNumber];
 console.log(numberBank[numberBank]);
 console.log(chosenNumber);
}

function checkGuess(number1, number2) {
  if (number1 === number2) {
    feedbackText.innerText = "Hot!" + number1 + "Right Answer!";
  } else  {
    feedbackText.innerText = "Cold! Try again!";
  }
}
