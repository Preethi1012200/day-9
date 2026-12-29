const monthlyBtn = document.querySelector('#monthlyBtn');
const yearlyBtn = document.querySelector('#yearlyBtn');
const prices = document.querySelectorAll('.price');
const promoCode = document.querySelector('#promoCode');
const applyPromo = document.querySelector('#applyPromo');
const message = document.querySelector('#message');
let isYearly = false;
let discountApplied = false;
const plans = [
    { name: 'Starter', monthly: 299, yearly: 2990 },
    { name: 'Business', monthly: 499, yearly: 4990 },
    { name: 'Pro', monthly: 899, yearly: 8990 }
];
function updatePrices() {
    prices.forEach((price, index) => {
        let amount;
        if (isYearly === true) {
            amount = plans[index].yearly;
        } else {
            amount = plans[index].monthly;
        }
        if (discountApplied === true &&
            isYearly === true &&
            (index === 1 || index === 2)) {
            amount = amount * 0.9;
        }
        price.textContent = `₹${amount} / ${isYearly ? 'year' : 'month'}`;
    });
}
monthlyBtn.addEventListener('click', () => {
    isYearly = false;
    discountApplied = false;
    monthlyBtn.classList.add('active');
    yearlyBtn.classList.remove('active');
    message.textContent = '';
    updatePrices();
});
yearlyBtn.addEventListener('click', () => {
    isYearly = true;
    discountApplied = false;
    yearlyBtn.classList.add('active');
    monthlyBtn.classList.remove('active');
    message.textContent = '';
    updatePrices();
});
applyPromo.addEventListener('click', () => {
    const code = promoCode.value.trim().toUpperCase();
    if (code !== 'WSPL10') {
        discountApplied = false;
        message.textContent = 'Invalid promo code!';
    }
    else if (isYearly === false) {
        discountApplied = false;
        message.textContent =
            'Promo code is valid only for yearly billing.';
    }
    else {
        discountApplied = true;
        message.textContent =
            'Success! 10% discount applied to Business and Pro plans.';
    }
    updatePrices();
});
updatePrices();