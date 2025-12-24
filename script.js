document.addEventListener('DOMContentLoaded', function () {
    const startOrderBtn = document.getElementById('startOrderBtn');
    const menuPage = 'menu.html';

    startOrderBtn.addEventListener('click', function () {
        window.location.href = menuPage;
    });
});
