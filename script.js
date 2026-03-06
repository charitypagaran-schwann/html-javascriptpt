/*
# WHAT THIS SCRIPT DOES
This JavaScript file controls the fortune teller logic.
It randomly selects a fortune message from a list.

# HOW IT WORKS
1. A list of fortunes is stored in an array.
2. When the user clicks the button, JavaScript picks a random fortune.
3. The fortune is displayed on the webpage.
*/

// List of possible fortune messages
const fortunes = [
"You will have a great day!",
"A pleasant surprise is waiting for you.",
"Your hard work will soon pay off.",
"Good news will come your way.",
"You will meet someone who inspires you.",
"A new opportunity will appear soon.",
"Success is closer than you think.",
"Happiness will find you today."
];

// Get the button and fortune text from the HTML
const button = document.getElementById("fortuneBtn");
const fortuneText = document.getElementById("fortune");

// Run this function when the button is clicked
button.addEventListener("click", function() {

    // Generate a random number based on the number of fortunes
    const randomIndex = Math.floor(Math.random() * fortunes.length);

    // Display the selected fortune on the page
    fortuneText.textContent = fortunes[randomIndex];
});