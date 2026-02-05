//Create a function makeAdder(x) that returns another function. The returned function should add x to any number passed to it.

function makeAdder(x) {
  return function (y) {
    return x + y;
  };
}

let add30 = makeAdder(30);
console.log(add30(50)); // 80


//2. Make a function createCounter() that returns a function. Every time the returned function is called, the counter should increase.

function createCounter() {
  let count = 0;
  return function () {
    count++;
    return count;
  };
}

let counter = createCounter();
console.log(counter()); // 1
console.log(counter()); // 2
console.log(counter()); // 3



//3. Make a function that stores a private balance variable. Provide methods deposit(amount) and getBalance().

function bankAccount() {
  let balance = 0;
  return {
    deposit(amount) {
      balance += amount;
    },
    getBalance() {
      return balance;
    }
  };
}

let account = bankAccount();
account.deposit(1000);
account.deposit(500);
console.log(account.getBalance()); // 1500


//4. Task: Print numbers with delay

function printNumbers() {
  for (var i = 1; i <= 5; i++) {
    (function (num) {
      setTimeout(() => console.log(num), num * 1000);
    })(i);
  }
}

printNumbers();
                       // Output: 1 (1s), 2 (2s), 3 (3s), 4 (4s), 5 (5s)


//5. Task: Function that remembers user’s name

function greet(name) {
  return function () {
    console.log("Hello, " + name);
  };
}

let g = greet("Manish");
g(); // Hello, Manish

6//. Task: Create a multiplier

function makeMultiplier(num) {
  return function (value) {
    return num * value;
  };
}

let double = makeMultiplier(2);
console.log(double(10)); // 20


//7. Task: Button click counter

function clickCounter() {
  let count = 0;
  return function () {
    count++;
    console.log("Clicked:", count);
  };
}

let click = clickCounter();
click(); // Clicked: 1
click(); // Clicked: 2


//8. Task: Track previous value

function trackPrevious() {
  let previous = null;
  return function (current) {
    console.log("Previous:", previous, "Current:", current);
    previous = current;
  };
}

let track = trackPrevious();
track(10); // Previous: null Current: 10
track(20); // Previous: 10 Current: 20


//9. Task: Secret password using closure

function secretPassword(password) {
  return function () {
    return "The password is: " + password;
  };
}

let secret = secretPassword("12345");
console.log(secret()); // The password is: 12345


//10. Task: Execute function only once

function runOnce(fn) {
  let executed = false;
  return function () {
    if (!executed) {
      executed = true;
      return fn();
    } else {
      return "Function already executed!";
    }
  };
}

let sayHi = runOnce(() => "Hello");
console.log(sayHi()); // Hello
console.log(sayHi()); // Function already executed!

