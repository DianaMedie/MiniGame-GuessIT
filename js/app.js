//Variabler
const numberBank = ["1","2","3","4","5","6","7","8","9","10","11","12","13","14","15","16","17"
  ,"18","19","20","21","22","23","24","25","26","27","28","29","30","31","32","33","34","35"];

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
 console.log(chosenNumber);
}


function checkGuess(number1, number2) {
  if (number1 === number2) {
    feedbackText.innerText = "Rätt svar!";
  } else if (number1 >= number2 - 5 && number1 <= number2 + 5) {
    feedbackText.innerText = "Varmt!";
  } else
    feedbackText.innerText = "Kallt!"
}


