const cards = [
    { name: "Superman", strength: 95, speed: 90, intelligence: 85 },
    { name: "Batman", strength: 80, speed: 75, intelligence: 95 },
    { name: "Flash", strength: 70, speed: 100, intelligence: 80 },
    { name: "Wonder Woman", strength: 90, speed: 85, intelligence: 85 },
    { name: "Cyborg", strength: 85, speed: 70, intelligence: 90 }
];

const playerName = document.getElementById("player-name");
const playerStrength = document.getElementById("player-strength");
const playerSpeed = document.getElementById("player-speed");
const playerIntelligence = document.getElementById("player-intelligence");

const computerName = document.getElementById("computer-name");
const computerStrength = document.getElementById("computer-strength");
const computerSpeed = document.getElementById("computer-speed");
const computerIntelligence = document.getElementById("computer-intelligence");

const attributeSelect = document.getElementById("attribute-select");
const result = document.getElementById("result");
const playBtn = document.getElementById("play-btn");

function getRandomCard() {
    return cards[Math.floor(Math.random() * cards.length)];
}

function playGame() {
    const playerCard = getRandomCard();
    const computerCard = getRandomCard();

    // Preencher cards
    playerName.textContent = playerCard.name;
    playerStrength.textContent = playerCard.strength;
    playerSpeed.textContent = playerCard.speed;
    playerIntelligence.textContent = playerCard.intelligence;

    computerName.textContent = computerCard.name;
    computerStrength.textContent = computerCard.strength;
    computerSpeed.textContent = computerCard.speed;
    computerIntelligence.textContent = computerCard.intelligence;

    const selectedAttribute = attributeSelect.value;

    if (playerCard[selectedAttribute] > computerCard[selectedAttribute]) {
        result.textContent = "🎉 Você venceu!";
    } else if (playerCard[selectedAttribute] < computerCard[selectedAttribute]) {
        result.textContent = "💻 Computador venceu!";
    } else {
        result.textContent = "🤝 Empate!";
    }
}

playBtn.addEventListener("click", playGame);