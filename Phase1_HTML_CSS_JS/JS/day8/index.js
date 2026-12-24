// this is the object which refers to the currently executing method or functions depending upon how it is called

const user = {
    name:"Sudheer",
    greet(){
        console.log(this.name);
    }
}

user.greet();


const student = {
    name: "Alex",
    age: 25,

    introduce(){
        console.log(`My name is ${this.name}`);
        console.log(`My age is ${this.age}`);
    }
}

student.introduce();

// another example 
// an object of bank which contains accountHolder and its available balance and two methods to deposit and withdraw amount

const bank = {
    accountHolder: "Samar",
    balance: 2000,

    deposit(amount){
        this.balance += amount;
        console.log("After depositing ",amount);
        console.log(this.balance);
    },

    withdraw(amount){
        this.balance -= amount;
        console.log("After withdrawing ",amount);
        console.log(this.balance);
    }
}

bank.deposit(4000);
bank.withdraw(1000);