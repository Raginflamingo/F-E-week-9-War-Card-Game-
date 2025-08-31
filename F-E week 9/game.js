const Deck = require("./deck");
const Player = require("./player");

class Game {
    constructor() {
        this.deck = new Deck();
        this.deck.shuffle();


        this.player1 = new Player("you");
        this.player2 = new Player("computer");

        // Deals cards to each player from the shuffled deck
        this.player1.hand = this.deck.deal(26);
        this.player2.hand = this.deck.deal(26);
    }

    playRound() {
        // plays the top card from each players deck
        const card1 = this.player1.hand.pop();
        const card2 = this.player2.hand.pop();

        
        console.log(`${this.player1.name} plays ${card1.toString()}`);
        console.log(`${this.player2.name} plays ${card2.toString()}`);

        // Define the order of card values for comparison
        const valueOrder = ['2', '3', '4', '5', '6', '7', '8', '9', '10', 'Jack', 'Queen', 'King', 'Ace'];
        const card1Value = valueOrder.indexOf(card1.value);
        const card2Value = valueOrder.indexOf(card2.value);

        // compares the cards to determine a winner
        if (card1Value > card2Value) {
            this.player1.score++;
            console.log(`${this.player1.name} wins the round!`);
        } else if (card1Value < card2Value) {
            this.player2.score++;
            console.log(`${this.player2.name} wins the round!`);
        } else {
            console.log("It's a tie!");
        }

        // Display the current scores of both players
        console.log(`Scores: ${this.player1.name}: ${this.player1.score}, ${this.player2.name}: ${this.player2.score}`);
    }

    playGame() {

        while (this.player1.hand.length > 0 && this.player2.hand.length > 0) {
            this.playRound();
        }
      
        this.declareWinner();
    }

    declareWinner() {
        // will determine the overall winner
        if (this.player1.score > this.player2.score) {
            console.log(`${this.player1.name} wins the game!`);
        } else if (this.player2.score > this.player1.score) {
            console.log(`${this.player2.name} wins the game!`);
        } else {
            console.log("The game is a tie!");
        }
    }
}

module.exports = Game;


const game = new Game();
game.playGame();