// factory function
// a fn that returns an object
// it is a good way of creating multiple similar object without using class
function person(name,age){
    return {
        name,
        age,
        greet(){
            console.log(`This is ${name}. I am ${age} years old.`);
        }
    }
}

const person1 = person("Sudheer",25);
const person2 = person("Sam",26);

person1.greet();
person2.greet();

// constructor function to create multiple objects
function User(name,email){
    this.name = name;
    this.email = email;

    this.userInfo = function(){
        console.log(`Name: ${this.name}`);
        console.log(`Email: ${this.email}`);
    }
}

const newUser = new User("Samrat","samratsudheerdas@gmail.com");
newUser.userInfo();

// class syntax
class People{
    constructor(name,age,passion){
        this.name = name;
        this.age = age;
        this.passion = passion;
    }
    introduceSelf(){
        console.log(`This is ${this.name}. I am ${this.age} years old. My passion is ${this.passion}.`);
    }
}

const people1 = new People("Sudheer",25,"Cooking");
const people2 = new People("Shishir",24,"Fighting");

people1.introduceSelf();
people2.introduceSelf();