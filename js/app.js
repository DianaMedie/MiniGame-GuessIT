//Variabler
const numberBank = ["1", "9", "56", "34", "2", "7"];





// DOM
const guessInput = document.getElementById("guessInput");
const guessButton = document.getElementById("guessButton");
const feedbackText = document.getElementById("feedbackText");

// Event Listener
 guessButton.addEventListener("click", () => {
  console.log(guessInput.value);
});




// Function
function selectNewNumber() {
 let randomNumber = Math.floor(Math.random() * numberBank.length);
 numberBank[randomNumber] += 1;

}
