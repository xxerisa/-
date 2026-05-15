document.addEventListener('DOMContentLoaded', () => {
  const burgerMenu = document.querySelector('.burger-menu');
  const navMenu = document.querySelector('.nav-menu');
  const navLinks = document.querySelectorAll('.nav-menu a');
  const ctaButton = document.querySelector('.cta-button');
  const cards = document.querySelectorAll('.team-card');
  
  // Открытие/закрытие меню
  burgerMenu.addEventListener('click', () => {
    burgerMenu.classList.toggle('active');
    navMenu.classList.toggle('active');
    document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
  });
  
  // Закрытие меню при клике на ссылку
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      burgerMenu.classList.remove('active');
      navMenu.classList.remove('active');
      document.body.style.overflow = '';
    });
  });

  // Закрытие меню при клике вне его
  document.addEventListener('click', (e) => {
    if (!navMenu.contains(e.target) && !burgerMenu.contains(e.target) && navMenu.classList.contains('active')) {
      burgerMenu.classList.remove('active');
      navMenu.classList.remove('active');
      document.body.style.overflow = '';
    }
  });

  ctaButton?.addEventListener('click', () => {
    console.log('Кнопка действия нажата');
  });

  cards.forEach(card => {
    card.addEventListener('mouseenter', () => {
      card.style.transform = 'translateY(-5px)';
    });
    
    card.addEventListener('mouseleave', () => {
      card.style.transform = 'translateY(0)';
    });
  });
});


// Интерактивные папки
const folderItems = document.querySelectorAll('.sb-folder-item');

folderItems.forEach(item => {
  item.addEventListener('click', () => {
    // Закрываем все остальные папки
    folderItems.forEach(otherItem => {
      if (otherItem !== item) {
        otherItem.classList.remove('active');
      }
    });
    
    // Переключаем текущую папку
    item.classList.toggle('active');
  });
});

// Закрыть папку при клике вне её
document.addEventListener('click', (e) => {
  if (!e.target.closest('.sb-folder-item')) {
    folderItems.forEach(item => {
      item.classList.remove('active');
    });
  }
});

// ... существующий код ...


document.addEventListener('DOMContentLoaded', function() {
  const passwordInput = document.querySelector('.password-input');
  const passwordToggle = document.getElementById('passwordToggle');
  const eyeOpen = document.getElementById('eyeOpen');
  const eyeClosed = document.getElementById('eyeClosed');
  const strengthBars = document.querySelectorAll('.strength-bar');
  const strengthText = document.querySelector('.strength-text'); // добавить в HTML

  // Переключение видимости пароля с иконками
  if (passwordToggle && passwordInput) {
    passwordToggle.addEventListener('click', function(e) {
      e.preventDefault();
      e.stopPropagation();
      
      const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
      passwordInput.setAttribute('type', type);
      
      if (eyeOpen && eyeClosed) {
        if (type === 'password') {
          eyeOpen.style.display = 'block';
          eyeClosed.style.display = 'none';
        } else {
          eyeOpen.style.display = 'none';
          eyeClosed.style.display = 'block';
        }
      }
      
      passwordInput.focus();
    });
  }

  // Проверка сложности пароля
  if (passwordInput) {
    passwordInput.addEventListener('input', function() {
      const password = this.value;
      const strength = checkPasswordStrength(password);
      updateStrengthBars(strength);
      updateStrengthText(strength);
    });
  }

  // 🔥 Исправленная функция проверки (по твоим критериям для отличного пароля)
  function checkPasswordStrength(password) {
    if (!password) return 0;
    
    let score = 0;
    
    // Длина (макс 3 балла)
    if (password.length >= 8) score++;
    if (password.length >= 12) score++;
    if (password.length >= 16) score++;
    
    // Наличие разных типов символов
    if (/[a-z]/.test(password)) score++;      // строчные
    if (/[A-Z]/.test(password)) score++;      // заглавные
    if (/[0-9]/.test(password)) score++;      // цифры
    if (/[^a-zA-Z0-9]/.test(password)) score++; // спецсимволы
    
    // Максимум 4 уровня сложности (0-3 для слабого, 4+ для сильного)
    // Нормализуем score в диапазон 0-4
    let normalizedScore = Math.min(4, Math.floor(score / 2));
    
    // Бонус за комбинацию всех 4 типов символов
    const hasLower = /[a-z]/.test(password);
    const hasUpper = /[A-Z]/.test(password);
    const hasDigit = /[0-9]/.test(password);
    const hasSpecial = /[^a-zA-Z0-9]/.test(password);
    const allFour = hasLower && hasUpper && hasDigit && hasSpecial;
    
    if (allFour && password.length >= 12) {
      normalizedScore = Math.max(normalizedScore, 4);
    } else if (allFour && password.length >= 8) {
      normalizedScore = Math.max(normalizedScore, 3);
    }
    
    return Math.min(4, normalizedScore);
  }

  // 🔥 Исправленная функция обновления полосок
  function updateStrengthBars(strength) {
    if (!strengthBars.length) return;
    
    // Сначала очищаем все классы у всех баров
    strengthBars.forEach(bar => {
      bar.classList.remove('weak', 'medium', 'good', 'strong', 'active');
    });
    
    // Активируем бары в зависимости от strength (от 0 до 4)
    for (let i = 0; i < strengthBars.length; i++) {
      if (i < strength) {
        strengthBars[i].classList.add('active');
        // Добавляем цветовой класс на каждый активный бар
        if (strength === 1) strengthBars[i].classList.add('weak');
        else if (strength === 2) strengthBars[i].classList.add('medium');
        else if (strength === 3) strengthBars[i].classList.add('good');
        else if (strength >= 4) strengthBars[i].classList.add('strong');
      }
    }
  }

  // Дополнительно — текстовый индикатор
  function updateStrengthText(strength) {
    if (!strengthText) return;
    
    const texts = ['', 'Слабый', 'Средний', 'Хороший', 'Отличный'];
    strengthText.textContent = texts[strength] || '';
    
    // Обновляем цвет текста
    strengthText.classList.remove('weak', 'medium', 'good', 'strong');
    if (strength === 1) strengthText.classList.add('weak');
    else if (strength === 2) strengthText.classList.add('medium');
    else if (strength === 3) strengthText.classList.add('good');
    else if (strength >= 4) strengthText.classList.add('strong');
  }
});