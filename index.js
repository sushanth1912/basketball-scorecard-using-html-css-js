// --- Part 1: Setup ---

// We create variables to store the actual score.
// These will "live" in our JS file and remember the count.
let homeScore = 0;
let guestScore = 0;

// We find the HTML elements we want to change *once* and store them.
// This is just like your calculator example.
let homeScoreEl = document.getElementById("home-score");
let guestScoreEl = document.getElementById("guest-score");


// --- Part 2: Functions ---

// This function runs when a "HOME" button is clicked.
// The "points" variable will be 1, 2, or 3,
// based on what we put in the onclick in the HTML.
function addHome(points) {
    // 1. Add points to the score variable
    homeScore = homeScore + points;
    
    // 2. Update the HTML text with the new score
    homeScoreEl.textContent = homeScore;
}


// This function runs when a "GUEST" button is clicked.
function addGuest(points) {
    // 1. Add points to the score variable
    guestScore = guestScore + points;
    
    // 2. Update the HTML text with the new score
    guestScoreEl.textContent = guestScore;
}