function greet(name = 'Hassan') {
    return "Hello " + name;
}
console.log(greet("Joe")); //logs Joe to console. If empty, defaults to Hassan.


function addNumbers(num1, num2) {
    return (num1 + num2); //add num1 and num2
}
let result = addNumbers(5, 7);
console.log(result); // 12


let x = 10; //global
function changeValue() {
    let x = 20; //local
    return x;
}
console.log(x); //outputs 10
console.log(changeValue()); //outputs 20


function countFunction() {
    let count = 0;
    return function () {
        count++; //increment by 1
        return count;
    };
}
let counting = countFunction(); //closure
console.log(counting()); // 1
console.log(counting()); // 2
console.log(counting()); // 3