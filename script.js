// Script sederhana untuk interaktivitas

document.addEventListener('DOMContentLoaded', function() {
    const button = document.getElementById('myButton');
    const message = document.getElementById('message');

    button.addEventListener('click', function() {
        message.textContent = 'Tombol diklik! Selamat datang di website sederhana ini.';
        message.style.color = '#4CAF50';
    });
});
