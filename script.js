// ========================
// NAVIGATION
// ========================
const TOTAL_STEPS = 13;
let currentStep = 0;

const stepNames = [
  'Титульная страница',
  'Сведения об авторе',
  'Оглавление',
  'Введение',
  '«Система Бисмарка»',
  'Социальные институты',
  '«Культуркампф»',
  'Образы врага (Reichsfeinde)',
  'Роль прессы',
  'Внешняя политика',
  'Заключение',
  'Задания для проверки',
  'Источники и литература'
];

function goToStep(stepIndex) {
  if (stepIndex < 0 || stepIndex >= TOTAL_STEPS) return;
  const current = document.getElementById('step-' + currentStep);
  if (current) current.classList.remove('active');
  currentStep = stepIndex;
  const next = document.getElementById('step-' + currentStep);
  if (next) {
    next.classList.add('active');
    next.style.animation = 'none';
    next.offsetHeight;
    next.style.animation = '';
  }
  window.scrollTo({ top: 0, behavior: 'smooth' });
  updateProgress();
  updateStepIndicator();
  closeDropdown();
  localStorage.setItem('bismarck_currentStep', currentStep);
}

function updateProgress() {
  const progress = (currentStep / (TOTAL_STEPS - 1)) * 100;
  const bar = document.getElementById('progressBar');
  if (bar) bar.style.width = progress + '%';
}

function updateStepIndicator() {
  const label = document.getElementById('stepLabel');
  if (label) label.textContent = 'Шаг ' + (currentStep + 1) + ' / ' + TOTAL_STEPS;
}

// ========================
// DROPDOWN NAVIGATION
// ========================
function toggleDropdown() {
  const dropdown = document.getElementById('stepDropdown');
  if (dropdown) {
    dropdown.classList.toggle('show');
    // Update active item
    const items = dropdown.querySelectorAll('.dropdown-item');
    items.forEach((item, i) => {
      item.classList.toggle('active', i === currentStep);
    });
  }
}

function closeDropdown() {
  const dropdown = document.getElementById('stepDropdown');
  if (dropdown) dropdown.classList.remove('show');
}

document.addEventListener('click', function (e) {
  const indicator = document.getElementById('stepIndicator');
  if (indicator && !indicator.contains(e.target)) {
    closeDropdown();
  }
});

// ========================
// QUIZ FUNCTIONALITY
// ========================
const correctAnswers = { q1: 'b', q2: 'b', q3: 'b', q4: 'c', q5: 'c' };
const explanations = {
  q1: 'Бисмарк придерживался принципа баланса сил (европейского равновесия) — Системы союзов Бисмарка.',
  q2: '«Культуркампф» — это борьба Бисмарка против влияния католической церкви в политической жизни Германской империи (1871–1878).',
  q3: '«Фонд рептилий» — секретный фонд, созданный из конфискованных средств ганноверского короля, для финансирования лояльной прессы.',
  q4: '«Двойственный союз» между Германией и Австро-Венгрией был заключён 7 октября 1879 года.',
  q5: 'Sozialistengesetz (Закон против общественно опасных устремлений социал-демократии) был принят 21 октября 1878 года.'
};

function checkQuiz() {
  let score = 0;
  const total = Object.keys(correctAnswers).length;
  for (const [qName, correctVal] of Object.entries(correctAnswers)) {
    const selected = document.querySelector(`input[name="${qName}"]:checked`);
    const resultDiv = document.getElementById(qName + '-result');
    const questionDiv = document.getElementById(qName);
    questionDiv.classList.remove('correct', 'incorrect');
    resultDiv.classList.remove('show', 'correct-msg', 'incorrect-msg');
    if (selected && selected.value === correctVal) {
      score++;
      questionDiv.classList.add('correct');
      resultDiv.className = 'quiz-result show correct-msg';
      resultDiv.textContent = '✓ Верно! ' + explanations[qName];
    } else {
      questionDiv.classList.add('incorrect');
      resultDiv.className = 'quiz-result show incorrect-msg';
      resultDiv.textContent = selected ? '✗ Неверно. ' + explanations[qName] : '⚠ Не выбран ответ. ' + explanations[qName];
    }
  }
  const scoreDisplay = document.getElementById('scoreDisplay');
  const scoreNumber = document.getElementById('scoreNumber');
  const scoreText = document.getElementById('scoreText');
  scoreDisplay.classList.add('show');
  scoreNumber.textContent = score + ' / ' + total;
  if (score === total) scoreText.textContent = 'Отлично! Вы ответили на все вопросы правильно!';
  else if (score >= total * 0.6) scoreText.textContent = 'Хороший результат! Рекомендуем повторить материал по неверным ответам.';
  else scoreText.textContent = 'Рекомендуем внимательнее изучить материал и попробовать снова.';
}

// ========================
// SCROLL TO TOP
// ========================
window.addEventListener('scroll', function () {
  const btn = document.getElementById('scrollTopBtn');
  if (btn) btn.style.display = window.scrollY > 400 ? 'flex' : 'none';
});

// ========================
// KEYBOARD NAVIGATION
// ========================
document.addEventListener('keydown', function (e) {
  if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { e.preventDefault(); goToStep(currentStep + 1); }
  else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { e.preventDefault(); goToStep(currentStep - 1); }
  else if (e.key === 'Escape') closeDropdown();
});

// ========================
// INIT
// ========================
document.addEventListener('DOMContentLoaded', function () {
  // Build dropdown
  const dropdown = document.getElementById('stepDropdown');
  if (dropdown) {
    stepNames.forEach((name, i) => {
      const item = document.createElement('div');
      item.className = 'dropdown-item' + (i === 0 ? ' active' : '');
      item.innerHTML = '<span class="dropdown-num">' + String(i + 1).padStart(2, '0') + '</span>' + name;
      item.onclick = function (e) { e.stopPropagation(); goToStep(i); };
      dropdown.appendChild(item);
    });
  }
  // Restore saved step
  const saved = localStorage.getItem('bismarck_currentStep');
  if (saved !== null) {
    const idx = parseInt(saved, 10);
    if (idx >= 0 && idx < TOTAL_STEPS) {
      goToStep(idx);
    }
  }
  updateProgress();
  updateStepIndicator();
});
