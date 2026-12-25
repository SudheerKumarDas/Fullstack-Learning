function BankAccount(accountHolder,balance){
    this.accountHolder = accountHolder;
    this.balance = balance;
}

BankAccount.prototype.deposit = function deposit(amount){
        this.balance += amount;
    }

BankAccount.prototype.withdraw = function withdraw(amount){
        this.balance -= amount;
    }

BankAccount.prototype.getBalance = function getBalance(){
        console.log(this.balance);
    }

const sudheerAcc = new BankAccount("Sudheer",2000);
const samratAcc = new BankAccount("Samrat",10000);

sudheerAcc.getBalance();
sudheerAcc.deposit(1000);
sudheerAcc.getBalance();
sudheerAcc.withdraw(3000);
sudheerAcc.getBalance();

samratAcc.getBalance();
samratAcc.deposit(5000);
samratAcc.getBalance();
samratAcc.withdraw(7000);
samratAcc.getBalance();