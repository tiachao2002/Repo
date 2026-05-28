const flashcards = [
  { word: 'apple', meaning: '蘋果' },
  { word: 'library', meaning: '圖書館' },
  { word: 'beautiful', meaning: '美麗的' },
  { word: 'friend', meaning: '朋友' },
  { word: 'school', meaning: '學校' },
  { word: 'weather', meaning: '天氣' },
  { word: 'mountain', meaning: '山' },
  { word: 'holiday', meaning: '假日' }
];

const flashcard = document.getElementById('flashcard');
const wordText = document.getElementById('wordText');
const meaningText = document.getElementById('meaningText');
const progressText = document.getElementById('progressText');
const hintText = document.getElementById('hintText');
const wordList = document.getElementById('wordList');

let currentIndex = 0;

function renderCard(index) {
  const card = flashcards[index];
  wordText.textContent = card.word;
  meaningText.textContent = card.meaning;
  progressText.textContent = `${index + 1} / ${flashcards.length}`;
  hintText.textContent = '點擊或按翻面來看中文意思';
  flashcard.classList.remove('is-flipped');
}

function renderWordList() {
  wordList.innerHTML = flashcards
    .map((card, index) => `
      <div class="word-item">
        <strong>${index + 1}. ${card.word}</strong>
        <span>${card.meaning}</span>
      </div>
    `)
    .join('');
}

function flipCard() {
  flashcard.classList.toggle('is-flipped');
  if (flashcard.classList.contains('is-flipped')) {
    hintText.textContent = '想要再看英文，按一次翻面';
  } else {
    hintText.textContent = '點擊或按翻面來看中文意思';
  }
}

function showNext() {
  currentIndex = (currentIndex + 1) % flashcards.length;
  renderCard(currentIndex);
}

function showPrevious() {
  currentIndex = (currentIndex - 1 + flashcards.length) % flashcards.length;
  renderCard(currentIndex);
}

flashcard.addEventListener('click', flipCard);
flashcard.addEventListener('keydown', (event) => {
  if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault();
    flipCard();
  }
});

document.getElementById('flipBtn').addEventListener('click', flipCard);
document.getElementById('nextBtn').addEventListener('click', showNext);
document.getElementById('prevBtn').addEventListener('click', showPrevious);

renderCard(currentIndex);
renderWordList();
