// import fs from 'fs';
import fs from 'fs/promises'

// readFile() - callback (Default method)
// fs.readFile('./test.txt', 'utf-8', (err, data) => {
//     if(err) throw err;
//     console.log(data);
// });

//readFileSync - Sync version
// const data = fs.readFileSync('./test.txt', 'utf-8');
// console.log(data);

//Two methods are available for promise method 1)promise.then 2) async await
// fs.readFile('./test.txt', 'utf-8')
//     .then((data) => console.log(data))
//     .catch((err) => console.log(err))

const readFile = async () => {
    try {
        const data = await fs.readFile('./test.txt', 'utf-8');
        console.log(data)
    } catch (error) {
        console.log(error)
    }    
}


const writeFile = async () => {
    try {
        await fs.writeFile('./test.txt', 'Hello, File writtern')
        console.log('File Overwritten')
    } catch (error) {
        console.log(error);
    }
}

const appendFile = async () => {
    try {
        await fs.appendFile('./test.txt', ' Appended');
        console.log("Appended file");
    } catch (error) {
        console.log(error)
    }
}

// writeFile();
appendFile();
readFile();