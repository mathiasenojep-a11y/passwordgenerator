const passwordEl = document.getElementById('password');
const lengthEl = document.getElementById('length');
const lengthVal = document.getElementById('length-val');
const uppercaseEl = document.getElementById('uppercase');
const lowercaseEl = document.getElementById('lowercase');
const numbersEl = document.getElementById('numbers');
const symbolsEl = document.getElementById('symbols');
const generateBtn = document.getElementById('generate');
const copyBtn = document.getElementById('copy-btn');

// Character sets
const upperChars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const lowerChars = 'abcdefghijklmnopqrstuvwxyz';
const numberChars = '0123456789';
const symbolChars = '!@#$%^&*()_+~`|}{[]:;?><,./-=';

// Update range slider text dynamically
lengthEl.addEventListener('input', () => {
    lengthVal.innerText = lengthEl.value;
});

// Generate password logic
function generatePassword() {
    let allowedChars = '';
    let password = '';

    if (uppercaseEl.checked) allowedChars += upperChars;
    if (lowercaseEl.checked) allowedChars += lowerChars;
    if (numbersEl.checked) allowedChars += numberChars;
    if (symbolsEl.checked) allowedChars += symbolChars;

    // Safety fallback if no option is selected
    if (allowedChars.length === 0) {
        passwordEl.innerText = 'Select at least one option!';
        return;
    }

    // Use crypto.getRandomValues for cryptographically secure randomness
    const array = new Uint32Array(lengthEl.value);
    window.crypto.getRandomValues(array);

    for (let i = 0; i < lengthEl.value; i++) {
        const randomIndex = array[i] % allowedChars.length;
        password += allowedChars[randomIndex];
    }

    passwordEl.innerText = password;
}

// Copy to clipboard
copyBtn.addEventListener('click', () => {
    const password = passwordEl.innerText;
    if (!password || password.includes('Select')) return;

    navigator.clipboard.writeText(password).then(() => {
        copyBtn.innerText = '✅';
        setTimeout(() => (copyBtn.innerText = '📋'), 1500);
    });
});

// Event listeners
generateBtn.addEventListener('click', generatePassword);

// Generate initial password on load
generatePassword();