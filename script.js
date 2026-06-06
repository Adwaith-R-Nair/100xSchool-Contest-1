const totalItems = document.querySelector('.totalItems');
let count = 0;

document.querySelectorAll('.button').forEach(button => {
    button.addEventListener('click', () => {
        button.closest('.child').remove();
        count++;
        totalItems.textContent = `Total Items : ${count}`;
    });
});
