// List of possible words.
const words = [ "مدرسة", "ترابيزة", "كرسي", "برمجة", "حاسوب", "شاشة", "لوحة", "متصفح", "موقع"];
let selectedWord = "";
let guessedLetters = [];
let wrongGuesses = 0;
const maxWrong = 6; // Number of parts in a man's body.

// Order of appearance of body parts (CSS classes).
const bodyParts = ['head', 'body', 'arm-l', 'arm-r', 'leg-l', 'leg-r'];

function initGame() {
    selectedWord = words[Math.floor(Math.random() * words.length)];
    guessedLetters = [];
    wrongGuesses = 0;
    document.getElementById('attempts').innerText = maxWrong;
    document.getElementById('reset-btn').style.display = 'none';
    document.getElementById('win-img').style.display = 'none';
    document.getElementById('lose-img').style.display = 'none';

    // Resetting the gallows drawing.
    document.querySelectorAll('.body-part').forEach(part => part.classList.remove('show'));

    // Creating a keyboard.
    setupKeyboard();
    
    // Update Word Display.
    updateWordDisplay();
}

function setupKeyboard() {
    const keyboardDiv = document.getElementById('keyboard');
    keyboardDiv.innerHTML = ''; // Clear the current keyboard.
    const alphabet = "أابتثجحخدذرزسشصضطظعغفقكلمنهةوىي"; // Classical Arabic letters.
    alphabet.split('').forEach(letter => {
        const btn = document.createElement('button');
        btn.innerText = letter;
        btn.className = 'letter-btn';
        btn.onclick = () => handleGuess(letter, btn);
        keyboardDiv.appendChild(btn);
    });
}

function updateWordDisplay() {
    const display = selectedWord.split('').map(letter => (guessedLetters.includes(letter) ? letter : '_')).join(' ');
    document.getElementById('word-display').innerText = display;
}

function handleGuess(letter, buttonElement) {
    if (wrongGuesses >= maxWrong || guessedLetters.includes(letter)) return;

    buttonElement.disabled = true; // Disable button.
    guessedLetters.push(letter);

    if (selectedWord.includes(letter)) {
        updateWordDisplay();
    } else {
        wrongGuesses++;
        document.getElementById('attempts').innerText = maxWrong - wrongGuesses;
        drawHangmanPart();
    }

    checkGameStatus();
}

function drawHangmanPart() {
    // Show the next part of the body based on the number of inncorrect answer.
    if (wrongGuesses <= bodyParts.length) {
        const partClass = bodyParts[wrongGuesses - 1];
        document.querySelector(`.body-part.${partClass}`).classList.add('show');
    }
}

function checkGameStatus() {
  // Winning situation.
  if (!document.getElementById('word-display').innerText.includes('_')) {
      triggerFireworksVisual();
      
      //Show image of victory.
      document.getElementById('win-img').style.display = 'block';
      document.getElementById('lose-img').style.display = 'none';
      
      document.getElementById('word-display').innerHTML += "<br>🎉 جدع يلا جدع 🎉";
      document.getElementById('reset-btn').style.display = 'inline-block';
      disableAllButtons();
  } 
  //loss situation.
  else if (wrongGuesses === maxWrong) {
      // Show image of loss.
      document.getElementById('lose-img').style.display = 'block';
      document.getElementById('win-img').style.display = 'none';
      
      document.getElementById('word-display').innerHTML = `الكلمة كانت: ${selectedWord} <br> يخربيييييييييتك موتت الراجل`;
      document.getElementById('reset-btn').style.display = 'inline-block';
      disableAllButtons();
  }
}

function disableAllButtons() {
    document.querySelectorAll('.letter-btn').forEach(btn => btn.disabled = true);
}

// The effect of fireworks is very simplified.
function triggerFireworksVisual() {
    const container = document.getElementById('fireworks-container');
    const colors = ['red', 'blue', 'yellow', 'green', 'purple', 'orange'];
    for (let i = 0; i < 50; i++) {
        const particle = document.createElement('div');
        particle.className = 'firework-particle';
        particle.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        container.appendChild(particle);
        // Remove the part after the animation is finished.
        setTimeout(() => particle.remove(), 1000);
    }
}

// The game will start when the page loads.
initGame();