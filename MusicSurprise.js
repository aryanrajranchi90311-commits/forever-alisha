function showCompliment(){

const compliments = [

"Your smile is dangerous 😍",
"You make ordinary days special ❤️",
"You're prettier than you realize ✨",
"You have the kindest heart 🌸",
"You're someone's favourite person 💖"

];

document.getElementById("compliment").innerHTML =
compliments[Math.floor(Math.random()*compliments.length)];

}