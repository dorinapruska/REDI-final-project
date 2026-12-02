console.log("Flashcard app loaded");

// Array that stores all flashcards
let deck = [];

// Study session variables
let studyDeck = [];
let currentIndex = 0;
let known = 0;
let notKnown = 0;

// Get HTML elements
const questionInput = document.getElementById("questionInput");
const answerInput = document.getElementById("answerInput");
const addBtn = document.getElementById("addBtn");
const questionList = document.getElementById("questionList");
const count = document.getElementById("count");
const progress = document.getElementById("progress");

// Study session HTML elements
const card = document.getElementById("card");
const cardFront = document.getElementById("cardFront");
const cardBack = document.getElementById("cardBack");
const answerButtons = document.getElementById("answerButtons");
const knowBtn = document.getElementById("knowBtn");
const noIdeaBtn = document.getElementById("noIdeaBtn");
const score = document.getElementById("score");

// End screen HTML elements
const manageView = document.getElementById("manageView");
const studyView = document.getElementById("studyView");
const endView = document.getElementById("endView");

const finalPercentage = document.getElementById("finalPercentage");
const finalScore = document.getElementById("finalScore");
const finalKnown = document.getElementById("finalKnown");
const finalNotKnown = document.getElementById("finalNotKnown");
const resultFill = document.getElementById("resultFill");

const restartBtn = document.getElementById("restartBtn");
const endBackBtn = document.getElementById("endBackBtn");

// NEW: save the deck in the browser so it stays after closing the page
function saveDeck() {
    localStorage.setItem("deck", JSON.stringify(deck));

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

    // Save the updated deck
    saveDeck();

    // Display the updated deck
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


// Save flashcards in the browser
function saveDeck() {
    sessionStorage.setItem("recallDeck", JSON.stringify(deck));
}

// Load saved flashcards
function loadDeck() {
    const savedDeck = sessionStorage.getItem("recallDeck");

    if (savedDeck !== null) {
        deck = JSON.parse(savedDeck);
    }
}

// Start a new study session
function startStudy() {

    if (deck.length === 0) {
        alert("Add some flashcards first!");
        return;
    }

    // Create a copy of the original deck
    studyDeck = [...deck];

    // Shuffle the flashcards
    for (let i = studyDeck.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));

        const temp = studyDeck[i];
        studyDeck[i] = studyDeck[j];
        studyDeck[j] = temp;
    }

    // Reset the study session
    currentIndex = 0;
    known = 0;
    notKnown = 0;

    score.textContent = "Known: 0 | Not known: 0";

    showCard();
    
}



// Display the current flashcard
function showCard() {

    const currentCard = studyDeck[currentIndex];

    // Reset the card to the question side
    card.classList.remove("flipped");

    // Display the question and answer
    cardFront.textContent = currentCard.question;
    cardBack.textContent = currentCard.answer;

    // Hide the answer buttons
    answerButtons.classList.add("hidden");

    // Update the progress counter
    progress.textContent = "Card " + (currentIndex + 1) + " of " + studyDeck.length;
}

// Flip the flashcard
function flipCard() {

    if (studyDeck.length === 0) {
        return;
    }

    card.classList.toggle("flipped");

    if (card.classList.contains("flipped")) {
        answerButtons.classList.remove("hidden");
    } else {
        answerButtons.classList.add("hidden");
    }
}

// Move to the next flashcard
function nextCard(isKnown) {

    if (currentIndex >= studyDeck.length) {
        return;
    }

    if (isKnown === true) {
        known++;
    } else {
        notKnown++;
    }

    // Update the score
    score.textContent =
        "Known: " + known + " | Not known: " + notKnown;

    // Move to the next card
    currentIndex++;

    if (currentIndex >= studyDeck.length) {
        showEndScreen();
    } else {
        showCard();
    }
}

// Finish the study session
function showEndScreen() {

    // Calculate the total number of cards
    const total = studyDeck.length;

    // Calculate the percentage
    const percentage = Math.round((known / total) * 100);

    // Display the final results
    finalPercentage.textContent = percentage + "%";

    finalScore.textContent =
        "You remembered " + known + " out of " + total + " cards.";

    finalKnown.textContent = known;
    finalNotKnown.textContent = notKnown;

    // Update the results bar
    resultFill.style.width = percentage + "%";

    // Reset the flashcard
    card.classList.remove("flipped");

    cardFront.textContent = "Study session complete!";
    cardBack.textContent = "";

    answerButtons.classList.add("hidden");

    progress.textContent = "Session complete!";

    // Open the popup dialog
    endView.showModal();

    // Clear the completed study session
    studyDeck = [];
}


// Export the flashcards as a JSON file
function exportDeck() {

    const json = JSON.stringify(deck, null, 2);

    const blob = new Blob([json], {
        type: "application/json"
    });

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;
    link.download = "recall-deck.json";

    document.body.appendChild(link);
    link.click();
    link.remove();

    URL.revokeObjectURL(url);
}

    // Make the Add button work
    addBtn.addEventListener("click", addCard);

    // Flip the flashcard
    card.addEventListener("click", flipCard);

    // Know it button
    knowBtn.addEventListener("click", function() {
        nextCard(true);
    });

    // No idea button
    noIdeaBtn.addEventListener("click", function() {
        nextCard(false);
    });

    // Start Studying button
    document.getElementById("startBtn")
        .addEventListener("click", startStudy);

    // Export Deck button
    document.getElementById("exportBtn")
        .addEventListener("click", exportDeck);

    // Study Again button
    restartBtn.addEventListener("click", function() {
        endView.close();
        startStudy();
    });

    // Back to Deck button
    endBackBtn.addEventListener("click", function() {
        endView.close();
    });

    // Load saved flashcards when the page opens
    loadDeck();
    renderCardList();