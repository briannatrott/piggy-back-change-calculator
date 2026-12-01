const money = [
    [2000, 'twenties-output'],
    [1000, 'tens-output'],
    [500, 'fives-output'],
    [200, 'twos-output'],
    [100, 'ones-output'],
    [25, 'quarters-output'],
    [10, 'dimes-output'],
    [5, 'nickels-output'],
    [1, 'pennies-output']
];

function countUp(element, target, ms) {
    clearInterval(element.timer);
    let current = 0;
    element.textContent = 0;
    if (target === 0) {
        return;
    }
    current = 1;
    element.textContent = current;
    if (current >= target) {
        return;
    }
    element.timer = setInterval(function() {
        current = current + 1;
        element.textContent = current;
        if (current >= target) {
            clearInterval(element.timer);
        }
    }, ms);
}
function handleClickEvent(){
    let amountDue = Number(document.getElementById('amount-due').value);
    let amountReceived = Number(document.getElementById('amount-received').value);
    if (amountReceived < amountDue || amountDue < 0) {
        document.getElementById('error-message').textContent = 'Please enter valid amounts';
        return;
    }
    document.getElementById('error-message').textContent = '';
    const pig = document.getElementById('piggy');
    pig.classList.remove('shake');
    void pig.offsetWidth;
    pig.classList.add('shake');
    let change = Math.round((amountReceived - amountDue) * 100);
    document.getElementById('total-output').textContent = (change / 100).toFixed(2);
    document.getElementById('dollars-output').textContent = Math.floor(change / 100);

    money.forEach(function(item) {
        let count = Math.floor(change / item[0]);
        change = change % item[0];
        let output = document.getElementById(item[1]);
        let picture = output.previousElementSibling;
        output.textContent = count;
        countUp(output.nextElementSibling, count, item[0] >= 100 ? 600 : 800);
        picture.classList.remove('bounce', 'spin');
        void picture.offsetWidth;
        if (count > 0) {
            picture.style.animationIterationCount = count;
            picture.classList.add(item[0] >= 100 ? 'bounce' : 'spin');
        }
    });
}
function clearSale(){
    document.getElementById('amount-due').value = '';
    document.getElementById('amount-received').value = '';
    document.getElementById('total-output').textContent = '';
    document.getElementById('error-message').textContent = '';
    money.forEach(function(item) {
        let output = document.getElementById(item[1]);
        let picture = output.previousElementSibling;
        let display = output.nextElementSibling;
        clearInterval(display.timer);
        output.textContent = '';
        display.textContent = '';
        picture.classList.remove('bounce', 'spin');
    });
}

document.getElementById('calculate-change').onclick = handleClickEvent;
document.getElementById('clear-button').onclick = clearSale;
