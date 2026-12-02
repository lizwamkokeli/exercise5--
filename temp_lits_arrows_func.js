// TODO: Create a multiline string using template literals
let message = `Hello, this is a multiline string
We are learning about template lietrals. That allow us to write multiline strings easily.`;
console.log(message);

// TODO: Create a function that uses template literals for HTML generation
function createHTML(name,course){
    return `<h1>Welcome, ${name}</h1> <p> You are studying ${course}.</p>`;
}
console.log(createHTML("Lizwa", "JavaScript"));
// TODO: Convert regular functions to arrow functions
function add(a, b) {
    return a + b;
}

const subtract = (a, b) => {
    return a - b;
};
console.log("Addition:", add(10, 5));
console.log("Subtraction:", subtract(10, 5));
// TODO: Use arrow functions with array methods
let numbers = [1, 2, 3, 4, 5];

let doubledNumbers = numbers.map(num => num * 2);
console.log("Doubled Numbers:", doubledNumbers);

let evenNumbers = numbers.filter(num => num % 2 === 0);
console.log("Even Numbers:", evenNumbers);

numbers.forEach(numbers => console.log("Number:", numbers));