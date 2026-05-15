// Массив с вопросами теста
const questions = [
  {
    question: "Вопрос 1: Что ты сделаешь, если увидишь в интернете ссылку: «ЗАБЕРИ ПРИЗ ПЕРЕДЫ! СРОЧНО! ПЕРЕЙДИ ПО ССЫЛКЕ»?",
    answers: [
      "Немедленно перейду! Обожаю призы.",
      "Посмотрю, но ничего вводить не буду.",
      "Проигнорирую. Это наверняка мошенники, пытающиеся украсть мои данные."
    ],
    correct: 2
  },
  {
    question: "Вопрос 2: Зачем нужен менеджер паролей?",
    answers: [
      "Чтобы шпионить за паролями друзей.",
      "Чтобы хранить свои пароли в одном надёжном месте и генерировать новые, сложные.",
      "Чтобы автоматически рассылать пароли всем контактам."
    ],
    correct: 1
  },
  {
    question: "Вопрос 3: Какой пароль самый надёжный?",
    answers: [
      "qwerty123",
      "КётМышка",
      "T7!rE#4fG$1qLpA"
    ],
    correct: 2
  },
  {
    question: "Вопрос 4: Твой друг в Telegram прислал файл «Прикол дня.exe». Что ты сделаешь?",
    answers: [
      "Скачаю и открою. Друг же!",
      "Спрошу у него по телефону, что это.",
      "Отправлю файл в 10 других чатов."
    ],
    correct: 1
  },
  {
    question: "Вопрос 5: Какой пароль самый надёжный?",
    answers: [
      "123456789",
      "Кёт (имя моего кота)",
      "Yf[R=Ghj?3Dfplz"
    ],
    correct: 2
  },
  {
    question: "Вопрос 6: Что такое двухфакторная аутентификация?",
    answers: [
      "Вход по отпечатку пальца.",
      "Дополнительный код (SMS/из приложения) после пароля.",
      "Смена пароля раз в две недели."
    ],
    correct: 1
  }
];

// Текущий индекс вопроса
let currentQuestionIndex = 0;
// Счётчик правильных ответов
let score = 0;

// Элементы DOM
const startTestBtn = document.getElementById('startTest');
const testPage = document.querySelector('.test-page');
const testContent = document.querySelector('.test-content');

// Функция для отображения вопроса
function showQuestion(index) {
  const question = questions[index];
  
  testContent.innerHTML = `
    <div class="question-progress">Вопрос ${index + 1} из ${questions.length}</div>
    <h2 class="question-text">${question.question}</h2>
    <div class="answers-container">
      ${question.answers.map((answer, i) => `
        <button class="answer-btn" data-index="${i}">${answer}</button>
      `).join('')}
    </div>
    <button class="next-btn" id="nextBtn" style="display: none;">Далее</button>
  `;
  
  // Добавляем обработчики событий для ответов
  const answerBtns = document.querySelectorAll('.answer-btn');
  let selectedAnswer = null;
  
  answerBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Убираем выделение с предыдущего ответа
      answerBtns.forEach(b => b.classList.remove('selected'));
      // Добавляем выделение выбранному ответу
      btn.classList.add('selected');
      selectedAnswer = parseInt(btn.dataset.index);
      // Показываем кнопку "Далее"
      document.getElementById('nextBtn').style.display = 'block';
    });
  });
  
  // Обработчик кнопки "Далее"
  document.getElementById('nextBtn').addEventListener('click', () => {
    // Проверяем правильность ответа
    if (selectedAnswer === question.correct) {
      score++;
    }
    
    currentQuestionIndex++;
    
    if (currentQuestionIndex < questions.length) {
      showQuestion(currentQuestionIndex);
    } else {
      showResults();
    }
  });
}

// Функция для отображения результатов
function showResults() {
  const percentage = Math.round((score / questions.length) * 100);
  
  testContent.innerHTML = `
    <h2 class="results-title">Тест завершён!</h2>
    <p class="results-score">Ты ответил правильно на ${score} из ${questions.length} вопросов</p>
    <p class="results-percentage">${percentage}%</p>
    <div class="results-message">${getResultsMessage(percentage)}</div>
    <button class="restart-btn" id="restartBtn">Пройти заново</button>
  `;
  
  // Обработчик кнопки "Пройти заново"
  document.getElementById('restartBtn').addEventListener('click', () => {
    currentQuestionIndex = 0;
    score = 0;
    showQuestion(currentQuestionIndex);
  });
}

// Функция для получения сообщения в зависимости от результата
function getResultsMessage(percentage) {
  if (percentage >= 80) {
    return 'Отличный результат! Ты хорошо усвоил материал! 🎉';
  } else if (percentage >= 60) {
    return 'Хорошо, но есть куда стремиться! 👍';
  } else if (percentage >= 40) {
    return 'Неплохо, но стоит повторить материал 📚';
  } else {
    return 'Рекомендуем пройти материал ещё раз 💪';
  }
}

// Обработчик кнопки "Начать тест"
if (startTestBtn) {
  startTestBtn.addEventListener('click', (e) => {
    e.preventDefault();
    showQuestion(currentQuestionIndex);
  });
}
