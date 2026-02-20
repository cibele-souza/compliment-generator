// Array of 100 modern, encouraging compliments
const compliments = [
   "Your perspective is a breath of fresh air.",
   "You have the best laugh.",
   "The way you handle challenges is truly inspiring.",
   "You are more helpful than you realize.",
   "Your creative energy is contagious.",
   "You’re a great listener.",
   "The world is better with you in it.",
   "You have a natural ability to make people feel seen.",
   "Your hard work is going to pay off in big ways.",
   "You possess a unique and powerful spark.",
   "Being around you makes everything a little brighter.",
   "You are capable of more than you think.",
   "Your kindness is a gift to everyone you meet.",
   "You have an impeccable sense of style.",
   "You're a candle in the darkness.",
   "You're a great example to others.",
   "Being around you is like a happy little vacation.",
   "You always know exactly what to say.",
   "You’re always learning new things and trying to better yourself, which is awesome.",
   "If someone based an Internet meme on you, it would have nothing but good stuff in it.",
   "You’re more fun than a ball pit filled with candy.",
   "That color looks perfect on you.",
   "You're even more beautiful on the inside than you are on the outside.",
   "You're like a breath of fresh air.",
   "You’re so thoughtful.",
   "Your vision for the future is incredible.",
   "You're a great problem solver.",
   "You have a gift for making people feel comfortable.",
   "You’re more helpful than you realize.",
   "You’re a smart cookie.",
   "Your soul is gorgeous.",
   "You have a great sense of humor.",
   "You're an awesome friend.",
   "You’re a constant learner.",
   "You're a total trendsetter.",
   "You're a gift to those around you.",
   "You’re a warrior.",
   "You’re an incredible human.",
   "You’re a ray of sunshine on a cloudy day.",
   "You’re so reliable.",
   "You have a way of finding the silver lining.",
   "You’re a light in the lives of many.",
   "You're irreplaceable.",
   "You're a true professional.",
   "You bring out the best in everyone.",
   "You have a heart of gold.",
   "Your intuition is spot on.",
   "You make the small things feel special.",
   "You’re a force to be reckoned with.",
   "You're a masterpiece.",
   "Your potential is limitless.",
   "You're an innovator.",
   "You have a beautiful way with words.",
   "You're a great teammate.",
   "You're making a difference.",
   "You have an amazing work ethic.",
   "You’re a visionary.",
   "You have a wonderful spirit.",
   "You’re an amazing listener.",
   "You’re so easy to talk to.",
   "You have a calming presence.",
   "You’re a natural leader.",
   "You're a breath of fresh air.",
   "You’re more capable than you know.",
   "You're a dream to work with.",
   "You’re a real go-getter.",
   "You have an eye for detail.",
   "You’re a wonderful storyteller.",
   "You’re a beacon of hope.",
   "You’re a master of your craft.",
   "You’re an inspiration to many.",
   "You have a fantastic imagination.",
   "You’re a joy to be around.",
   "You’re a total rockstar.",
   "You’re a true original.",
   "You’re a positive influence.",
   "You’re a great communicator.",
   "You’re a real asset to any team.",
   "You’re a fountain of knowledge.",
   "You’re a great supporter.",
   "You’re a true trailblazer.",
   "You’re a wonderful mentor.",
   "You’re a class act.",
   "You’re a real problem solver.",
   "You’re a great decision-maker.",
   "You’re a breath of fresh air.",
   "You’re a true professional.",
   "You’re a real people person.",
   "You’re a wonderful human being.",
   "You’re a true friend.",
   "You’re a great listener.",
   "You’re a real sweetheart.",
   "You’re a total natural.",
   "You’re a real inspiration.",
   "You’re a total game changer.",
   "You’re a real diamond in the rough.",
   "You’re a total gem.",
   "You’re a real star.",
   "You’re a total knockout.",
   "You’re a real treasure.",
];

// Selecting DOM elements
const textDisplay = document.getElementById("compliment-text");
const btn = document.getElementById("generate-btn");

let lastIndex = -1;

/**
 * Generates a random index that isn't the same as the last one
 * to ensure variety on every click.
 */
function getRandomIndex() {
   let newIndex;
   do {
      newIndex = Math.floor(Math.random() * compliments.length);
   } while (newIndex === lastIndex);

   lastIndex = newIndex;
   return newIndex;
}

/**
 * Updates the UI with a new compliment and triggers a fade animation
 */
function updateCompliment() {
   // Remove animation class to reset it
   textDisplay.classList.remove("fade-in");

   // Trigger reflow to restart CSS animation
   void textDisplay.offsetWidth;

   // Select new compliment
   const index = getRandomIndex();
   textDisplay.textContent = compliments[index];

   // Re-add animation class
   textDisplay.classList.add("fade-in");
}

// Event Listener for the button
btn.addEventListener("click", updateCompliment);
