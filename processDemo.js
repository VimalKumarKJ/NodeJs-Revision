console.log(process)

//argv - An array which store the arguments say node and the current file. You can also pass in values
// Can be used if building CLI's
console.log(process.argv);

//process.env - system variable and env's
console.log(process.env);

//pid - get the node js process id
console.log(process.pid);

//cwd - current working dir
console.log(process.cwd());

//title - path of the current process
console.log(process.title);

//memoryUsage()
console.log(process.memoryUsage());

//uptime() - shows uptime of the process (Time from when you run the cmd to the script executing)
console.log(process.uptime());

//exit() - It will exit the process where you can pass in specific code where 0 - success, 1 - error
process.on('exit', (code) => {
    console.log(`Process exited with code: ${code}`);
})
console.log(process.exit(0));
console.log('AFTER EXIT'); //It won't get logged if the process has exited with success(0)