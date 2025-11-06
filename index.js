// CALCULATOR FUNCTIONALITY
const display = document.getElementById('result');

function appendToDisplay(input){
        display.value += input;
}

function clearDisplay(){
    display.value = ''; 
}
function deleteLast(){
let newValue= display.value.slice(0, -1);
console.log(newValue);
display.value = newValue;
}
function calculate(){
    try {
        display.value = eval(display.value);
    } catch (error) {
        display.value = error;
    }
}

