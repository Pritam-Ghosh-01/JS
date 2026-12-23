let name = "Pritam ghosh";
let anotherName = name;
anotherName = "newName"
 console.log(name);
 console.log(anotherName);
 
let userOne ={
email : "user@gmail.com",
upi : "user@ybl"
}

let userTwo = userOne

userTwo.email = "user@google.com"

console.log(userOne.email);
console.log(userTwo.email);

//stack -> primitive data type -> copy -> change the copied value
//heap -> non primitive data type -> referance -> change the original value