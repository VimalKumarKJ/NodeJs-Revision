import path from 'path';
import url, { fileURLToPath } from 'url';

const filePath = './dir1/dir2/test.txt'

//basename - last value from the path as in filename
console.log(path.basename(filePath));

//Directory name
console.log(path.dirname(filePath));

//ext name
console.log(path.extname(filePath));

//parse
console.log(path.parse(filePath))

const __filename = url.fileURLToPath(import.meta.url); //import.meta gives us file://...
const __dirname = path.dirname(__filename);

//join() - used for different delimiters in different OS
const filePathJoined = path.join(__dirname, 'dir1', 'dir2', 'test.txt');
console.log(filePathJoined);

//resolve - absolute path
const filePathResolve = path.resolve(__dirname, 'dir1', 'dir2', 'test.txt');
console.log(filePathResolve);
