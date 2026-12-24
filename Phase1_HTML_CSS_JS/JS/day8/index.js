// this is the object which refers to the currently executing method or functions depending upon how it is called

// const user = {
//     name:"Sudheer",
//     greet(){
//         console.log(this.name);
//     }
// }

// user.greet();


// const student = {
//     name: "Alex",
//     age: 25,

//     introduce(){
//         console.log(`My name is ${this.name}`);
//         console.log(`My age is ${this.age}`);
//     }
// }

// student.introduce();

// // another example 
// // an object of bank which contains accountHolder and its available balance and two methods to deposit and withdraw amount

// const bank = {
//     accountHolder: "Samar",
//     balance: 2000,

//     deposit(amount){
//         this.balance += amount;
//         console.log("After depositing ",amount);
//         console.log(this.balance);
//     },

//     withdraw(amount){
//         this.balance -= amount;
//         console.log("After withdrawing ",amount);
//         console.log(this.balance);
//     }
// }

// bank.deposit(4000);
// bank.withdraw(1000);

// // this keyword in regular function
// // in strict mode

// function showThis(){
//     "use strict"; // use strict is used in the begining of the script or can do inside function like this to enable strict mode
//     console.log(this);
// }
// showThis();


// this keyword in arrow function
// arrow fn does not have their own this , it inherits from it's nearest lexical scope
// regular fn owns this while arrow fn inherits this


// you expect Sudheer but it gives undefined because arrow fn does not have this 
// const userWithArrowFn = {
//     name: "Sudheer",

//     greet : () => {
//         console.log(this.name);
//     }
// }

// userWithArrowFn.greet();

// // if we need this , so we need normal fn like

// const userWithNormalFn = {
//     name: "Sudheer",
//     greet(){
//         console.log(this.name);
//     }
// }

// userWithNormalFn.greet();

// // let us take another example we can use arrow fn inside regular fn to inherit this 
// // here greet owns this and arrow fn inside greet inherits this 
// const userWithArrowFnInsideRegFn = {
//     name: "Sudheer",
//     greet(){
//         const insideGreet=()=>{
//             console.log(this.name);
//         }
//         insideGreet();
//     }
// }

// userWithArrowFnInsideRegFn.greet();

// this inside constructor
// function User (name, age){
//     this.name = name;
//     this.age = age;
// }

// const user1 = new User("Sudheer",25);
// const user2 = new User("Alex",26);

// console.log(user1.name);
// console.log(user2.name);


// // this inside class
// class Person {
//     constructor(name,age){
//         this.name = name;
//         this.age = age;
//     }
//     introduce(){
//         console.log(`Hi, I am ${this.name}.`);
//         console.log(`I am ${this.age} years old.`)
//     }
// }
// const person1 = new Person("Sudheer",25);
// person1.introduce();

// // let us take another example 
// class BankAccount {
//     constructor(owner,balance){
//         this.owner = owner;
//         this.balance = balance;
//     }

//     deposit(amount){
//         this.balance += amount;
//         console.log(`After deposit of ${amount}, new balance is ${this.balance}`);
//     }

//     withdraw(amount){
//         if(this.balance<amount){
//             return console.log("Insufficient balance");
//         }
//         this.balance -= amount;
//         console.log(`After withdrawing ${amount}, new balance is ${this.balance}`);
//     }

//     getBalance(){
//         console.log(`Your current balance is ${this.balance}`);
//     }
// }

// const account1 = new BankAccount("Samrat",20000);

// account1.deposit(10000);
// account1.withdraw(50000);
// account1.getBalance();


// The call() method invokes a function immediately and lets you specify its this value.
// const sudheer = {
//     name: "Sudheer"
// }
// const alex = {
//     name: "Alex"
// }

// function introduce(){
//     console.log(`I am ${this.name}.`);
// }

// introduce.call(sudheer);
// introduce.call(alex);

// const user = {
//     name: "Sudheer"
// }

// function introduce(city,country){
//     console.log(`${this.name} is from ${city}, ${country}.`);
// }

// introduce.call(user,"Kathmandu","Nepal");

// apply() is same as call() but apply sends arguments as array

// introduce.apply(user,["Siraha","Nepal"]);

// bind() - It returns a new function with this permanently bound to the provided object.

// const user = {
//     name: "Sudheer"
// }

// function greet(){
//     console.log(this.name);
// }

// // const greetUser = user.greet(); this returns user.greet() is not a
// const greetUser = greet.bind(user);
// greetUser();


// const user = {
//     name: "Sudheer",

//     greet(){
//         console.log(this.name);
//     }
// }

// // const getUser = user.greet; gives undefined, we have to bind user.greet to user or wrap to the arrow fn

// // const getUser = user.greet.bind(user);

// const getUser = () => user.greet();

// getUser();


// const user = {
//     name: "Sudheeer",

//     greet(){
//         // inside timeout there is normal fn , so cannot inherit this from greet, use arrow fn for this
//         // setTimeout(function(){
//         //     console.log(this.name);
//         // },1000)

//         setTimeout(()=>{
//             console.log(this.name);
//         },1000)
//     }
// }

// user.greet();

// Challenge 1: Create a User class

// Requirements:
// - Create a User class.
// - Constructor accepts name and email.
// - Add a login() method.
// - Use this to access the user's name and email.
// Expected output:
// Sudheer has logged in.
// Email: sudheer@example.com

class User {
    constructor(name,email){
        this.name = name;
        this.email = email;
    }

    login(){
        console.log(`${this.name} has logged in.`);
        console.log(`Email: ${this.email}`);
    }
}

const user1 = new User("Sudheer","sudheer@gmail.com");

user1.login();


// Challenge 2: Create a BankAccount class

// Requirements:
// - Constructor accepts accountHolder and balance.
// - Create a deposit() method.
// - Create a withdraw() method.
// - Create a checkBalance() method.
// - Use this to access and update properties.

class BankAccount{
    constructor(accountHolder,balance){
        this.accountHolder = accountHolder;
        this.balance = balance;
    }
    deposit(amount){
        this.balance += amount;
    }

    withdraw(amount){
        if(this.balance<amount){
            return console.log(`Insufficient balance`);
        }
        this.balance -= amount;
    }

    checkBalance(){
        console.log(this.balance);
    }
}

const account1 = new BankAccount("Sudheer",2000);
account1.deposit(5000);
account1.withdraw(1000);
account1.checkBalance();


// Challenge 3: Fix the following code
// const person = {
//     name: "Sudheer",

//     greet: function () {
//         setTimeout(function () {
//             console.log(this.name);
//         }, 1000);
//     }
// };

// person.greet();


// Make it print:
// Sudheer


// using arrow functions
// const person = {
//     name: "Sudheer",

//     greet: function(){
//         setTimeout(()=>{
//             console.log(this.name);
//         },1000);
//     }
// };
// person.greet();

// using bind()
const person = {
    name: "Sudheer"
};

function greet() {
        setTimeout(function () {
            console.log(this.name);
        }.bind(this), 1000);
    }

const person1 = greet.bind(person);
person1();