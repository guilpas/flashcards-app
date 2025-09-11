let flashcards = [];
let currentIndex = 0;

fetch('data/flashcards.json')
  .then(res => res.json())
  .then(data => {
    flashcards = shuffleArray(data); // embaralha a cada reload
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
  <div class="hint-area">
    <button class="hint-toggle">💡</button>
    <div class="hint">Dica:${cardData.hint}</div>
  </div>
  <div class="content">${cardData.pergunta}</div>
  <div class="tags">
    ${cardData.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
  </div>
`;

const back = document.createElement('div');
back.className = 'back';
back.innerHTML = `
  <div class="label">✅ Resposta</div>
  <div class="content">${cardData.resposta}</div>
`;

  card.appendChild(front);
  card.appendChild(back);
  container.appendChild(card);

  // rotação do card
  card.addEventListener('click', () => {
    card.classList.toggle('flipped');
  });

  // botão de dica
  const hintBtn = front.querySelector('.hint-toggle');
  const hintText = front.querySelector('.hint');
  hintText.classList.remove('visible'); // garante que começa escondido

  hintBtn.addEventListener('click', (e) => {
    e.stopPropagation(); // evita girar o card
    hintText.classList.toggle('visible');
    hintBtn.textContent = hintText.classList.contains('visible')
      ? '🙈'
      : '💡';
  });
}

document.getElementById('next').onclick = () => {
  currentIndex = (currentIndex + 1) % flashcards.length;
  renderCard();
};

document.getElementById('prev').onclick = () => {
  currentIndex = (currentIndex - 1 + flashcards.length) % flashcards.length;
  renderCard();
};

function shuffleArray(array) {
  const copy = [...array];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}