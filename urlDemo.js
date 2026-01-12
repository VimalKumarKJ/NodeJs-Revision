import url from 'url';

const urlString = "https://www.google.com/search?q=hello+world";

//construct url obj
const urlObj = new URL(urlString);
console.log(urlObj)

//format()
console.log(url.format(urlObj));

//import.meta.url()
console.log(import.meta.url);

//fileURLToPath() negates file://
console.log(url.fileURLToPath(import.meta.url));

//URLSearchParams()
const params = new URLSearchParams(urlObj.search);
params.append('limit', '5');
params.delete('limit');
console.log(params);

