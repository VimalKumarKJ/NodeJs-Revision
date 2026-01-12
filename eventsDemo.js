import {EventEmitter} from 'events';

const myEmitter = new EventEmitter();

function greetHandler(name) {
    console.log(`Hey there, ${name}!`);
}

function seeyaHandler(name) {
    console.log(`See ya! ${name}`);
}

//register Event Listeners
myEmitter.on("greet", greetHandler);
myEmitter.on("see you", seeyaHandler);

//Emit events
myEmitter.emit("greet", "Vimal");
myEmitter.emit("see you", "Vimal");

//Error handling
myEmitter.on("error", (err) => {
    console.log(`An Error occured! ~ ${err}`);
})

//Simulation of error
myEmitter.emit("error", new Error("Something Went wrong!"));