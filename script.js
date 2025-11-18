console.log("Проект GitLab успешно работает!");

function showWelcomeMessage() {
    alert("Добро пожаловать в тестовый проект!");
}

// Вызываем функцию при загрузке страницы
document.addEventListener('DOMContentLoaded', function() {
    console.log("Страница загружена");
    showWelcomeMessage();
});
