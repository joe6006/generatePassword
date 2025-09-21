let display = document.getElementById("displayPassword");
let generate = document.getElementById("button");
let inputNum = document.getElementById("inputNum");
let copy = document.getElementById("copy");
//wanted to try using char
const lowercaseAlphabet = Array.from({ length: 26 }, (_, i) => String.fromCharCode(i + 97));
const upperCase = Array.from({ length: 26 }, (_, i) => String.fromCharCode(i + 65));
const numbers = Array.from({ length: 10 }, (_, i) => i.toString()); // Convert numbers to strings
const specialChars = "!@#$%^&*()_+:;'<>?/".split('');

// Combine all arrays
const all = [...specialChars, ...lowercaseAlphabet, ...upperCase, ...numbers];

//yates shuffle method, this is for later
function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}


//generate password
function generatePassword() {
    const passLength = parseInt(inputNum.value, 10);
    const passwordChars = [];

//validate
    if (passLength < 7 || passLength > 20) {
        display.textContent = 'Password length must be between 7 and 20 characters.';
        return;
    }

    // Ensure at least one of each character type is included this is put into the passwordschars arrray
    passwordChars.push(specialChars[Math.floor(Math.random() * specialChars.length)]);
    passwordChars.push(lowercaseAlphabet[Math.floor(Math.random() * lowercaseAlphabet.length)]);
    passwordChars.push(upperCase[Math.floor(Math.random() * upperCase.length)]);
    passwordChars.push(numbers[Math.floor(Math.random() * numbers.length)]);

    // Fill the rest of the password length with random characters
    for (let i = passwordChars.length; i < passLength; i++) {
        const random = Math.floor(Math.random() * all.length);
        //this pushes the rest of the characters into passwordchar
        passwordChars.push(all[random]);
    }

    // yates method shuffle the array to randomize the position of the mandatory characters
    shuffleArray(passwordChars);

    // Join the array into a string and display
    display.textContent = passwordChars.join('');

    //allows user to copy the password onto their clipboard
    copy.addEventListener('click', ()=>{
        navigator.clipboard.writeText(display.innerText);
    })
    
}

generate.addEventListener('click', generatePassword);


 

   

    







