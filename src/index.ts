import config from './config';

const  username : string = "Adela";

function greetUser(name: string): void {
    console.log(`${username} is saying Hello to ${name}!`);
}

console.log(`The secret is: ${config.secret}`);
greetUser("Adel");