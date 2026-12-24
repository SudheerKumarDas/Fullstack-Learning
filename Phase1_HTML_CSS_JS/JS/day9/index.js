// object
const car = {
    brand: "BMW",
    color: "Black",
    speed: 120,
    fuel: 50,

    start(){
        console.log("Car started");
    },

    accelerate(){
        this.speed += 10;
    },

    brake(){
        this.speed -= 10;
    }
};

car.start();
car.accelerate();
console.log(car.speed);


// why do we need OOP
// let us take an example of banking application

// let account1Balance = 1000;
// let account2Balance = 2000;

// function deposit1(amount){
//     account1Balance += amount;
// }

// function deposit2(amount){
//     account2Balance += amount;
// }

// notice above code , we have to repeat the logic for each account , need to create separate variable and separate fns for every account

// we can improve this by using objects

// const account1 = {
//     balance : 1000,
//     deposit(amount){
//         this.balance += amount;
//     }
// }

// const account2 = {
//     balance : 1000,
//     deposit(amount){
//         this.balance += amount;
//     }
// }

// it is improved but we have to repeat the same structure again and again 
// this is where oop becomes useful
// we can create a blueprint called a class

class BankAccount{
    constructor(owner,balance){
        this.owner = owner;
        this.balance = balance;
    }
    deposit(amount){
        this.balance += amount;
    }

    withdraw(amount){
        this.balance -= amount;
    }
} 

const account1 = new BankAccount("Sudheer",1000);
const account2 = new BankAccount("Sam",2000);

account1.deposit(2000);
account2.deposit(3000);

// now this becomes easier , we have now blueprint for account and we can create multiple objects from class BankAccount
