let currentIndex = 0;
let flashcards = [];

fetch('data/flashcards.json')
  .then(response => response.json())
  .then(data => {
    flashcards = data;
    renderCard();
  });

function renderCard() {
  const container = document.getElementById('flashcard-container');
  container.innerHTML = '';

  const cardData = flashcards[currentIndex];
  const card = document.createElement('div');
  card.className = 'flashcard';

  const front = document.createElement('div');
  front.className = 'front';
  front.innerHTML = `
    <div class="label">❓ Pergunta</div>
    <div class="content">${cardData.pergunta}</div>
  `;

  const back = document.createElement('div');
  back.className = 'back';
  back.innerHTML = `
    <div class="label">✅ Resposta</div>
    <div class="content">${cardData.resposta}</div>
  `;

  card.appendChild(front);
  card.appendChild(back);

  card.onclick = () => {
    card.classList.toggle('flipped');
  };

  container.appendChild(card);
}

document.getElementById('next').onclick = () => {
  currentIndex = (currentIndex + 1) % flashcards.length;
  renderCard();
};

document.getElementById('prev').onclick = () => {
  currentIndex = (currentIndex - 1 + flashcards.length) % flashcards.length;
  renderCard();
};