
const messages = [
  "Hello, world!",
  "Have a great day!",
  "Keep learning!",
  "You are awesome!",
  "Stay positive!",
  "Success is near!",
  "Believe in yourself!",
  "Never give up!",
  "Smile today!",
  "Make it happen!"
];

let button = document.getElementById('generateBtn');
let messageDiv = document.getElementById('message');

button.onclick = function() {
  let randomIndex = Math.floor(Math.random() * messages.length);
  messageDiv.textContent = messages[randomIndex];
};

