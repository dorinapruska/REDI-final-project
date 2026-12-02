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
    renderCardList();

    // Check the array in the console
    console.log(deck);

    // Clear the input fields
    questionInput.value = "";
    answerInput.value = "";
}

// Display all cards in the question list
function renderCardList() {

    // Clear the existing list
    questionList.innerHTML = "";

    // Go through every card in the deck
    deck.forEach(function(item, index) {

        const li = document.createElement("li");

        const number = document.createElement("span");
        number.className = "num";
        number.textContent = index + 1;

        const content = document.createElement("div");

        const question = document.createElement("div");
        question.className = "q-text";
        question.textContent = item.question;

        const answer = document.createElement("div");
        answer.className = "a-text";
        answer.textContent = item.answer;

        content.appendChild(question);
        content.appendChild(answer);

        li.appendChild(number);
        li.appendChild(content);

        questionList.appendChild(li);
    });

    // Update the number of cards
    count.textContent = deck.length + " cards";
}

// Make the Add button work
addBtn.addEventListener("click", addCard);