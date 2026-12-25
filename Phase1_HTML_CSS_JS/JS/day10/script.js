// const user1 = {
//     name: "Sam",
//     age: 25
// };

// const user2 = user1;

// user2.name = "Alex";

// console.log(user1.name);
// console.log(user2.name);

// const user1 = {
//     name: "Sam",
//     age: 25
// };

// const user2 = { ...user1 };

// user2.name = "Alex";

// console.log(user1.name);
// console.log(user2.name);

// console.log(user1 === user2);

// const user1 = {
//     name: "Sam",
//     address: {
//         city: "Kathmandu",
//         country: "Nepal"
//     }
// };

const user2 = { ...user1 };

user2.name = "Alex";
user2.address.city = "Pokhara";

console.log(user1.name); // "Sam"
console.log(user1.address.city); // "Pokhara"


const user1 = {
    name: "Sam",
    address: {
        city: "Kathmandu"
    }
};

const user2 = { ...user1 };

user2.address = {
    city: "Pokhara"
};

console.log(user1.address.city);
console.log(user2.address.city);