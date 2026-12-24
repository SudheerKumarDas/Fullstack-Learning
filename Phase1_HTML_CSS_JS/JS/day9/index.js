// object
const car = {
  brand: "BMW",
  color: "Black",
  speed: 120,
  fuel: 50,

  start() {
    console.log("Car started");
  },

  accelerate() {
    this.speed += 10;
  },

  brake() {
    this.speed -= 10;
  },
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

class BankAccount {
  constructor(owner, balance) {
    this.owner = owner;
    this.balance = balance;
  }
  deposit(amount) {
    this.balance += amount;
  }

  withdraw(amount) {
    this.balance -= amount;
  }
}

const account1 = new BankAccount("Sudheer", 1000);
const account2 = new BankAccount("Sam", 2000);

account1.deposit(2000);
account2.deposit(3000);

// now this becomes easier , we have now blueprint for account and we can create multiple objects from class BankAccount

// Exercise 1: Create a Person object
// Create a person object with:
// - name
// - age
// - city
// - a greet() method
// The method should print:

// "Hi, my name is Sam. I am 25 years old and I live in Kathmandu."

// Use this to access the properties.

const person = {
  name: "Sam",
  age: 25,
  city: "Kathmandu",
  greet() {
    console.log(
      `Hi, my name is ${this.name}. I am ${this.age} years old and I live in ${this.city}.`,
    );
  },
};
person.greet();

// Exercise 2: Create a Rectangle
// Easy

// Create a rectangle object with:
// - width
// - height
// - calculateArea()
// - calculatePerimeter()
// Formula:
// \[
// Area = width \times height
// \]

// \[
// Perimeter = 2(width + height)
// \]

const rectangle = {
  width: 5,
  height: 4,
  calculateArea() {
    const area = this.width * this.height;
    console.log(area);
  },
  calculatePerimeter() {
    const perimeter = 2 * (this.width + this.height);
    console.log(perimeter);
  },
};

rectangle.calculateArea();
rectangle.calculatePerimeter();

// Exercise 3: Bank account
// Medium

// Create a bank account object with:
// - accountHolder
// - balance
// - deposit(amount)
// - withdraw(amount)
// - checkBalance()
// Requirements:
// 1. Deposit should increase the balance.
// 2. Withdrawal should decrease the balance.
// 3. Don't allow withdrawals greater than the available balance.
// 4. Don't allow negative or zero deposit/withdrawal amounts.

const bankAccount = {
  accountHolder: "Sudheer",
  balance: 5000,
  deposit(amount) {
    if (!Number.isFinite(amount) || amount <= 0) {
      return console.log("Operation not possible");
    }
    this.balance += amount;
  },
  withdraw(amount) {
    if (!Number.isFinite(amount) || amount <= 0) {
      return console.log("Operation not possible");
    }
    if (this.balance < amount) {
      return console.log("Insufficient balance");
    }
    this.balance -= amount;
  },
  checkBalance() {
    console.log(this.balance);
  },
};

bankAccount.deposit(2000);
bankAccount.withdraw(1000);
bankAccount.checkBalance();

// Exercise 4: Multiple students
// Medium
// Create three student objects.
// Each student should have:
// - name
// - marks
// - getGrade() method
// Grade rules:
// - 90–100: A
// - 80–89: B
// - 70–79: C
// - 60–69: D
// - Below 60: F
// Print each student's name and grade.

// const student1 = {
//   name: "sam",
//   marks: 50,
//   getGrade() {
//     if (this.marks < 0 || this.marks > 100) {
//       console.log(`Invalid Marks`);
//     }
//     if(this.marks >= 90) return "A";
//     if(this.marks >= 80) return "B";
//     if(this.marks >= 70) return "C";
//     if(this.marks >= 60) return "D";
//     return "F"
//   },
// };

// const student2 = {
//   name: "sid",
//   marks: 90,
//   getGrade() {
//     if (this.marks < 0 || this.marks > 100) {
//       console.log(`Invalid Marks`);
//     }
//     if(this.marks >= 90) return "A";
//     if(this.marks >= 80) return "B";
//     if(this.marks >= 70) return "C";
//     if(this.marks >= 60) return "D";
//     return "F"
//   },
// };

// const student3 = {
//   name: "sudheer",
//   marks: 10,
//   getGrade() {
//     if (this.marks < 0 || this.marks > 100) {
//       console.log(`Invalid Marks`);
//     }
//     if(this.marks >= 90) return "A";
//     if(this.marks >= 80) return "B";
//     if(this.marks >= 70) return "C";
//     if(this.marks >= 60) return "D";
//     return "F"
//   },
// };

// console.log(`${student1.name}: ${student1.getGrade()}`);
// console.log(`${student2.name}: ${student2.getGrade()}`);
// console.log(`${student3.name}: ${student3.getGrade()}`);

// Name: Sam
// Marks: 95
// Grade: A
// Status: Passed
const student1 = {
  name: "Sam",
  marks: 95,
  getGrade() {
    if (!Number.isFinite(this.marks) || this.marks < 0 || this.marks > 100) {
      console.log(`Invalid Marks`);
    }
    if (this.marks >= 90) return "A";
    if (this.marks >= 80) return "B";
    if (this.marks >= 70) return "C";
    if (this.marks >= 60) return "D";
    return "F";
  },
  hasPassed() {
    if (this.marks >= 60) return true;
    return false;
  },
  getDetails() {
    console.log(`Name: ${this.name}`);
    console.log(`Marks: ${this.marks}`);
    console.log(`Grade: ${this.getGrade()}`);
    console.log(`status: ${this.hasPassed() ? "Passed" : "Failed"}`);
  },
};

student1.getDetails();

const student2 = {
  name: "Alex",
  marks: 72,
  getGrade() {
    if (!Number.isFinite(this.marks) || this.marks < 0 || this.marks > 100) {
      console.log(`Invalid Marks`);
    }
    if (this.marks >= 90) return "A";
    if (this.marks >= 80) return "B";
    if (this.marks >= 70) return "C";
    if (this.marks >= 60) return "D";
    return "F";
  },
  hasPassed() {
    if (this.marks >= 60) return true;
    return false;
  },
  getDetails() {
    console.log(`Name: ${this.name}`);
    console.log(`Marks: ${this.marks}`);
    console.log(`Grade: ${this.getGrade()}`);
    console.log(`status: ${this.hasPassed() ? "Passed" : "Failed"}`);
  },
};

student2.getDetails();

const student3 = {
  name: "John",
  marks: 45,
  getGrade() {
    if (!Number.isFinite(this.marks) || this.marks < 0 || this.marks > 100) {
      console.log(`Invalid Marks`);
    }
    if (this.marks >= 90) return "A";
    if (this.marks >= 80) return "B";
    if (this.marks >= 70) return "C";
    if (this.marks >= 60) return "D";
    return "F";
  },
  hasPassed() {
    if (this.marks >= 60) return true;
    return false;
  },
  getDetails() {
    console.log(`Name: ${this.name}`);
    console.log(`Marks: ${this.marks}`);
    console.log(`Grade: ${this.getGrade()}`);
    console.log(`status: ${this.hasPassed() ? "Passed" : "Failed"}`);
  },
};

student3.getDetails();