const emojis = ['🍎','🍌','🍓','🍇','🍉','🍍','🥝','🍒'];
let cards = [...emojis, ...emojis]; // duplicate for pairs
let flippedCards = [];
let matchedCount = 0;

function shuffle(array) {
  return array.sort(() => Math.random() - 0.5);
}

function createBoard() {
  const gameBoard = document.getElementById('gameBoard');
  gameBoard.innerHTML = '';
  matchedCount = 0;
  flippedCards = [];
  cards = shuffle(cards);
  cards.forEach((emoji, index) => {
    const card = document.createElement('div');
    card.classList.add('card');
    card.dataset.emoji = emoji;
    card.dataset.index = index;
    card.addEventListener('click', flipCard);
    gameBoard.appendChild(card);
  });
}

function flipCard(e) {
  const card = e.target;
  if (card.classList.contains('flipped') || flippedCards.length === 2) return;

  card.textContent = card.dataset.emoji;
  card.classList.add('flipped');
  flippedCards.push(card);

  if (flippedCards.length === 2) {
    setTimeout(checkMatch, 800);
  }
}

function checkMatch() {
  const [card1, card2] = flippedCards;
  if (card1.dataset.emoji === card2.dataset.emoji) {
    card1.classList.add('matched');
    card2.classList.add('matched');
    matchedCount++;
    if (matchedCount === emojis.length) {
      document.getElementById('status').textContent = '🎉 You Win!';
    }
  } else {
    card1.textContent = '';
    card2.textContent = '';
    card1.classList.remove('flipped');
    card2.classList.remove('flipped');
  }
  flippedCards = [];
}

function restartGame() {
  document.getElementById('status').textContent = '';
  createBoard();
}

createBoard();
