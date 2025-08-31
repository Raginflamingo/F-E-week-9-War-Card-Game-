const Card = require('./card');

class Player {
    constructor(name) {
        this.name = name;
        this.hand = [];   
        this.score = 0;
    }

    addCard(card) {
        this.hand.push(card);
    }
    showHand() {
        return this.hand.map(card => card.toString()).join(', ');
    }
    calculateScore() {
        return this.hand.length;
    }
}

module.exports = Player;

