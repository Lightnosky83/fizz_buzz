let answer = parseInt(prompt("Please enter a number for Fizz Buzz: "))

// saves 1 to the variable i. Checks that i is less than or equal to the answer.
// increments i by one after every input from the prompt.
for (let i = 1 ; i <= answer; i++) {
    if (i % 3 === 0 && i % 5 === 0) {
        console.log("FizzBuzz")
    } else if (i % 3 === 0) {
        console.log("Fizz")
    } else if (i % 5 === 0) {
        console.log("Buzz")
    } else {
        console.log(i)
    }
}