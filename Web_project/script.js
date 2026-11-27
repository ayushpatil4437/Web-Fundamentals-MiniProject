const symbols = ["🍎", "🍌", "🍇", "🍒", "🍉", "🍍", "🍓", "🥭"];

const gameBoard = document.getElementById("game-board");
const movesDisplay = document.getElementById("moves");
const message = document.getElementById("message");
const restartButton = document.getElementById("restart-button");

let firstCard = null;
let secondCard = null;
let moves = 0;
let matchedPairs = 0;
let lockBoard = false;

function shuffleCards(cards) {
    for (let i = cards.length - 1; i > 0; i--) {
        const randomIndex = Math.floor(Math.random() * (i + 1));

        let temp = cards[i];
        cards[i] = cards[randomIndex];
        cards[randomIndex] = temp;
    }

    return cards;
}

function createBoard() {
    gameBoard.innerHTML = "";

    let cards = [...symbols, ...symbols];
    shuffleCards(cards);

    cards.forEach(function(symbol) {
        const card = document.createElement("button");
        card.classList.add("card");
        card.textContent = "?";
        card.dataset.symbol = symbol;
        card.addEventListener("click", function() {
            flipCard(card);
        });

        gameBoard.appendChild(card);
    });
}

function flipCard(card) {
    if (lockBoard || card.classList.contains("matched") || card === firstCard) {
        return;
    }

    card.textContent = card.dataset.symbol;

    if (firstCard === null) {
        firstCard = card;
        return;
    }

    secondCard = card;
    moves++;
    movesDisplay.textContent = moves;

    checkMatch();
}

function checkMatch() {
    if (firstCard.dataset.symbol === secondCard.dataset.symbol) {
        firstCard.classList.add("matched");
        secondCard.classList.add("matched");

        firstCard.disabled = true;
        secondCard.disabled = true;

        matchedPairs++;
        resetTurn();

        if (matchedPairs === 8) {
            message.textContent = "Congratulations! You won the game!";
        }
    } else {
        lockBoard = true;

        setTimeout(function() {
            firstCard.textContent = "?";
            secondCard.textContent = "?";
            resetTurn();
        }, 800);
    }
}

function resetTurn() {
    firstCard = null;
    secondCard = null;
    lockBoard = false;
}

function restartGame() {
    firstCard = null;
    secondCard = null;
    moves = 0;
    matchedPairs = 0;
    lockBoard = false;

    movesDisplay.textContent = "0";
    message.textContent = "";

    createBoard();
}

restartButton.addEventListener("click", restartGame);

createBoard();
