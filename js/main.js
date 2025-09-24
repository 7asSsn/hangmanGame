//! Letters
const letters = "abcdefghijklmnopqrstuvwxyz";

//! get Array From Letters
let lettersArray = Array.from(letters);

//! select letters container
let lettersContainer = document.querySelector(".letters");

//! Generate Letters
lettersArray.forEach((letters) => {
  //! Create Span
  let span = document.createElement("span");

  //! Create Letter Text Node
  let theLetter = document.createTextNode(letters);

  //! Append The Letters To Span
  span.appendChild(theLetter);

  //! Add Class On Span
  span.className = "letter-box";

  //! Append Span To The Letters Container
  lettersContainer.appendChild(span);
});
//! Object of words + Categories
const words = {
  programming: [
    "php",
    "javascript",
    "go",
    "scala",
    "fortran",
    "r",
    "mysql",
    "python",
  ],
  movies: [
    "Prestige ",
    "Inception",
    "Parasite",
    "Interstellar",
    "Whiplash",
    "Memento",
    "Coco",
    "Up",
  ],
  people: [
    "Albert Einstein",
    "Hitchcock mohamed",
    "Alexander arnold",
    "Cleopatra VII",
    "Mahatma Ghandi",
  ],
  countries: ["Syria", "Palestine", "Yemen", "Egypt", "Bahrain", "Qatar"],
};

//! get Random Property
let allKeys = Object.keys(words);

//! Random Number Depend On Keys Length
let randomPropNumber = Math.floor(Math.random() * allKeys.length);

//! Category
let randomPropName = allKeys[randomPropNumber];

//! Category Words
let randomPropValue = words[randomPropName];

//! Random  Number Depend On words
//! let randomValueNumber = Math.floor(Math.random() * randomPropName.length);
let randomValueNumber = Math.floor(Math.random() * randomPropValue.length);

//! the Chosen Word
let randomNameValue = randomPropValue[randomValueNumber];

//!Set Category Info
document.querySelector(".game-info .category span").innerHTML = randomPropName;

//! Select Letters Guess Element
let lettersGuessContainer = document.querySelector(".letters-guess");

//! Convert Chosen Word To Array
let lettersAndSpace = Array.from(randomNameValue);

//! Create Spans Depend On Word
lettersAndSpace.forEach((letter) => {
  //! Create Empty Span
  let emptySpan = document.createElement("span");

  //! If Letter Is Space
  if (letter === " ") {
    //! Add Class To The Span
    emptySpan.className = "with-space";
  }
  //! Append Span To The Letters Guess Container
  lettersGuessContainer.appendChild(emptySpan);
});

//! Select Guess Span
let guessSpan = document.querySelectorAll(".letters-guess span");

//! Set Wrong Attempts
let wrongAttempts = 0;

// !select the Draw Element
let theDraw = document.querySelector(".hangman-draw");

//!Handle Clicking On Letter
document.addEventListener("click", (e) => {
  //! Set The Chose Status
  let theStatus = false;

    if (e.target.className === "letter-box") {
        e.target.classList.add("clicked");

        //! Get The Chosen Letter
        let theClickedLetter = e.target.innerHTML.toLowerCase();

        //! The Chosen Word
        let theChosenWord = Array.from(randomNameValue.toLowerCase());

        theChosenWord.forEach((wordLetter, indexWord) => {
            // !if The Clicked Letter Equal To One Of The Chosen Word Letter
            if (theClickedLetter === wordLetter) {
                // ! Set Status To Correct
                theStatus = true;

                //! loop On All Guess Span
                guessSpan.forEach((span, spanIndex) => {
                    if (indexWord === spanIndex) {
                        span.innerHTML = theClickedLetter;
                    }
                });
            }

            
        });
        // ~out Side the loop
        //! if letter is Wrong
        if (theStatus !== true) {
            // !Increase the Wrong Attempts
            wrongAttempts++;

            // !Add Class Wrong On the Draw Element
            theDraw.classList.add(`wrong-${wrongAttempts}`);
            // !Play Fail Sound
            document.getElementById("fail").play();
            if (wrongAttempts === 8) {
                endGame();
                lettersContainer.classList.add("finished");
            }

        } else {
            // !Play Success Sound
            document.getElementById("success").play();
        }
    }
    
});

//! End Game Function
function endGame() {
    // !Create Popup Div
    let div = document.createElement("div");
    // !Create Text
    let divText = document.createTextNode(
        `Game Over, The Word Is ${randomNameValue}`
    );
    // !Append Text To Div
    div.appendChild(divText);
    // !Add Class On Div
    div.className = "popup";
    // !Append To Body
    document.body.appendChild(div);
}
