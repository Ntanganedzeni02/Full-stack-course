
// Generating random numbers for both dice

var randomNumber1 = Math.floor(Math.random() * 6) + 1; // Random number between 1 and 6
var randomNumber2 = Math.floor(Math.random() * 6) + 1; // Random number between 1 and 6


var randomDiceImage1 = "dice" + randomNumber1 + ".png"; // Constructing the image file name for player 1
var randomDiceImage2 = "dice" + randomNumber2 + ".png"; // Constructing the image file name for player 2

var randomImageSource1 = "images/" + randomDiceImage1; // Full path for player 1's dice image
var randomImageSource2 = "images/" + randomDiceImage2; // Full path for player 2's dice image

// Updating the image sources for both dice
document.querySelectorAll("img")[0].setAttribute("src", randomImageSource1);
document.querySelectorAll("img")[1].setAttribute("src", randomImageSource2);

// Determining the winner and updating the heading text accordingly
if (randomNumber1 > randomNumber2) {
  document.querySelector("h1").innerHTML = "🚩 Player 1 Wins!";
} else if (randomNumber2 > randomNumber1) {
  document.querySelector("h1").innerHTML = "Player 2 Wins! 🚩";
} else {
  document.querySelector("h1").innerHTML = "It's a Draw!";
}   
