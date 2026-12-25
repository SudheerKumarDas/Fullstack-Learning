// class Car{
//     constructor(name,color,mileage){
//         this.name = name;
//         this.color = color;
//         this.mileage = mileage;
//     }
//     start(){
//         console.log(`${this.name} is starting...`);
//     }
//     stop(){
//         console.log(`${this.name} is stopping...`);
//     }
// }

// let bmw = new Car("BMW","Dark Blue",45);
// let toyota = new Car("Toyota","Silver Blue",28);
// let buggati = new Car("Buggati","Brown",5)

// bmw.start();
// toyota.start();
// buggati.start();
// bmw.stop();

// Abstraction
class Car{
    #fuel=100;          // to make anything private, use # 
    #burnFuel(){
        this.#fuel -= 1;
    }
    start(){
        this.#burnFuel();
        console.log(`Car is starting...`)
    }
}
const car = new Car();
console.log(car);
car.start();

class BankAccount{
    #balance = 100;
    constructor(accountHolder,balance){
        this.accountHolder = accountHolder;
        this.#balance = balance;
    }
    deposit(amount){
        this.#balance += amount;
    }
    withdraw(amount){
        this.#balance -= amount;
    }

    set balanceSetter(balance){
        if(isNaN(balance)){
            console.error("Invalid balance");
        }
        console.log(`Balance set successfully`);
        this.#balance = balance;
    }

    get balanceGetter(){
        return this.#balance;
    }
}

let sudheerAcc = new BankAccount("Sudheer",500);
sudheerAcc.balanceSetter = 5000;
console.log(sudheerAcc.balanceGetter);