let player = 0;
let computer = 0;
let tie = 0;


function StartGame(button) {
    // Random choice
    let choices = ["rock", "paper", "scissors"];
    let start = Math.floor(Math.random() * 3);
    // console.log(start);
    let randomChoice = choices[start];
    console.log(randomChoice);

    // Player choice selected
    let userChoice = button.getAttribute("value");


    // Scoreboard Display
    let playerScore = document.getElementById("playerScore");
    let computerScore = document.getElementById("computerScore");
    let tieScore = document.getElementById("tieScore");
    let result = document.getElementById("result");
    let compChoice = document.querySelector("#comp-choice");

    // Game Logic
    if (userChoice === randomChoice) {
        tie++;
        tieScore.innerHTML = tie;
        result.innerHTML = "Match Tie🤝";
        compChoice.innerHTML = `Computer chooses - '${randomChoice}'`
    }
    else if (userChoice === "rock" && randomChoice === "scissors" || userChoice === "paper" && randomChoice === "rock" || userChoice === "scissors" && randomChoice === "paper") {
        player++;
        playerScore.innerHTML = player;
        result.innerHTML = "Bingo, You Win🏆";
        compChoice.innerHTML = `Computer chooses - '${randomChoice}'`
        // console.log(player);
    }
    else {
        computer++;
        computerScore.innerHTML = computer;
        result.innerHTML = "Oops, Computer Wins👎";
        compChoice.innerHTML = `Computer chooses - '${randomChoice}'`
        // console.log(computer);
    }
    console.log(`Player: ${userChoice}, Computer: ${randomChoice}`);
}