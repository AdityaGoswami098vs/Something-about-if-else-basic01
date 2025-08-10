const myText = document.getElementById("myText");
const mySubmit = document.getElementById("mySubmit");
const resultElement = document.getElementById("resultElement");

let age;

mySubmit.onclick = function () {

    age = myText.value;
    age = Number(age);

    if (age >= 18) {
        resultElement.textContent = `Yes you can drive!`;
    } else if (age < 18) {
        resultElement.textContent = `Watch Doreamon, you can't drive!`;
    } else if (age > 65) {
        resultElement.textContent = `You are too old to drive!`;
        // if you type more than 65 than it will display the first one, cause the first one is also fullfiling the requirment, that means the code display what run first. and than dont give a F to whatever come after...
    }
};