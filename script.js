function playGame(playRound) {

let humanScore = 0
let computerScore = 0

playerSelection = ""

//confirm("Ready to start???")
btns = document.querySelectorAll("button")
    btns.forEach((btn) => {
        btn.addEventListener("click", () => {
            playRound(btn.id);
            checkRound();
        });
    });

function checkRound () {
    if (humanScore == 5 || computerScore == 5){
        if (humanScore > computerScore) {
            alert("Congrats!! You win!!!\n\nFinal Score: " + humanScore + " - " + computerScore);
        } else {
            alert("Awwwh...You lose!!\n\nFinal Score: " + humanScore + " - " + computerScore);
        }
    }
}
    
    function playRound(playerSelection) {

        function getComputerChoice() {
        let num = Math.floor(Math.random() * 100)
        if (num <=33) {
            return "rock";
        }
        else if (num <=67) {
            return "paper";
        }
        else if (num >=68) {
            return "scissors";
        }
        }
        let computerChoice = getComputerChoice()
        console.log(computerChoice)

        const content = document.querySelector(".content");
        const div = document.createElement("div");
        div.style.cssText = "box-sizing: border-box; font-size: 16px; white-space: pre; color: blue; border: 2px solid blue; width: 200px; padding: 12px; margin: 10px 0px; text-align: center;";
        content.appendChild(div);

        if (playerSelection === computerChoice) {
            div.textContent = "Computer said: " + computerChoice.charAt(0).toUpperCase() + computerChoice.slice(1) + "!\n\n" + "You tied!\n" + humanScore + " - " + computerScore;
            console.log(humanScore)
            console.log(computerScore)
        }

        else if (((playerSelection === "rock") && (computerChoice === "scissors")) || ((playerSelection === "scissors") && (computerChoice === "paper")) || ((playerSelection === "paper") && (computerChoice === "rock"))) {
            humanScore = ++humanScore
            div.textContent = "Computer said: " + computerChoice.charAt(0).toUpperCase() + computerChoice.slice(1) + "!\n\n" + "You win this round!\n" + humanScore + " - " + computerScore;
            console.log(humanScore)
            console.log(computerScore)
        }

        else if (((playerSelection === "rock") && (computerChoice === "paper")) || ((playerSelection === "scissors") && (computerChoice === "rock")) || ((playerSelection === "paper") && (computerChoice === "scissors"))) {
            computerScore = ++computerScore
            div.textContent = "Computer said: " + computerChoice.charAt(0).toUpperCase() + computerChoice.slice(1) + "!\n\n" + "You lose this round!\n" + humanScore + " - " + computerScore;
            console.log(humanScore)
            console.log(computerScore)
        }

    }

}

playGame()