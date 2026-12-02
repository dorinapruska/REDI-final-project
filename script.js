console.log("Flashcard app loaded");

// Array that stores all flashcards
let deck = [];

// Get HTML elements
const questionInput = document.getElementById("questionInput");
const answerInput = document.getElementById("answerInput");
const addBtn = document.getElementById("addBtn");
const questionList = document.getElementById("questionList");
const count = document.getElementById("count");

// Add a new card to the deck
function addCard() {

    const question = questionInput.value.trim();
    const answer = answerInput.value.trim();

    // Check that both inputs are filled in
    if (question === "" || answer === "") {
        alert("Please enter a question and an answer.");
        return;
    }

    // Create a card object
    const newCard = {
        id: Date.now(),
        question: question,
        answer: answer
    };

    // Add the card to the array
    deck.push(newCard);

    // Check the array in the console
    console.log(deck);

    // Clear the input fields
    questionInput.value = "";
    answerInput.value = "";
}

// Make the Add button work
addBtn.addEventListener("click", addCard);