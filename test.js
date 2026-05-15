// ========== TEST PAGE FUNCTIONALITY ==========
document.addEventListener('DOMContentLoaded', function() {
  const startButton = document.getElementById('startTest');
  
  if (startButton) {
    startButton.addEventListener('click', function(e) {
      e.preventDefault();
      
      // Здесь будет логика запуска теста
      // Например, переход к первому вопросу или открытие модального окна
      alert('Начинаем тест!');
      
      // Пример перехода на страницу с вопросами:
      // window.location.href = 'test-questions.html';
    });
  }
});