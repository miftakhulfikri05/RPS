let playerScore = 0;
let computerScore = 0;
let eduMode = false;

function play(playerChoice) {
    const choices = ["rock", "paper", "scissors"];
    const computerChoice = choices[Math.floor(Math.random() * choices.length)];

    document.getElementById("playerChoice").innerText =
        "Pilihan Kamu: " + convertChoice(playerChoice);

    document.getElementById("computerChoice").innerText =
        "Pilihan Komputer: " + convertChoice(computerChoice);

    let result = "";

    if (playerChoice === computerChoice) {
        result = "🤝 Seri!";
    } else if (
        (playerChoice === "rock" && computerChoice === "scissors") ||
        (playerChoice === "paper" && computerChoice === "rock") ||
        (playerChoice === "scissors" && computerChoice === "paper")
    ) {
        result = "🎉 Kamu Menang!";
        playerScore++;
    } else {
        result = "😢 Kamu Kalah!";
        computerScore++;
    }

    document.getElementById("resultText").innerText = result;
    document.getElementById("playerScore").innerText = playerScore;
    document.getElementById("computerScore").innerText = computerScore;

    // MODE EDUKATIF
    if (eduMode) {
        let explanation = "";

        if (playerChoice === computerChoice) {
            explanation = "Pilihan sama, maka hasilnya SERI.";
        } else if (playerChoice === "rock" && computerChoice === "scissors") {
            explanation = "Batu lebih kuat dari Gunting, kamu MENANG.";
        } else if (playerChoice === "paper" && computerChoice === "rock") {
            explanation = "Kertas membungkus Batu, kamu MENANG.";
        } else if (playerChoice === "scissors" && computerChoice === "paper") {
            explanation = "Gunting memotong Kertas, kamu MENANG.";
        } else {
            explanation = "Aturan permainan membuat kamu KALAH.";
        }

        document.getElementById("eduText").innerText = explanation;
    }
}

function resetScore() {
    playerScore = 0;
    computerScore = 0;

    document.getElementById("playerScore").innerText = 0;
    document.getElementById("computerScore").innerText = 0;
    document.getElementById("playerChoice").innerText = "";
    document.getElementById("computerChoice").innerText = "";
    document.getElementById("resultText").innerText = "Score di-reset!";
    document.getElementById("eduText").innerText = "Mulai ulang untuk belajar lagi.";
}

function toggleEduMode() {
    eduMode = !eduMode;

    document.querySelector(".edu").innerText =
        eduMode ? "🎓 Mode Edukatif: ON" : "🎓 Mode Edukatif: OFF";

    document.getElementById("eduBox").style.display =
        eduMode ? "block" : "none";
}

function convertChoice(choice) {
    if (choice === "rock") return "🪨 Batu";
    if (choice === "paper") return "📄 Kertas";
    if (choice === "scissors") return "✂️ Gunting";
}
